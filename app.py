from pathlib import Path
import base64
import io
import importlib
import os

import joblib
import numpy as np
from flask import Flask, jsonify, request
from flask_cors import CORS
from PIL import Image

LOAD_TF_MODELS = os.getenv("LOAD_TF_MODELS", "0") == "1"

if LOAD_TF_MODELS:
	try:
		tf = importlib.import_module("tensorflow")
		TENSORFLOW_AVAILABLE = True
	except Exception:
		tf = None
		TENSORFLOW_AVAILABLE = False
else:
	tf = None
	TENSORFLOW_AVAILABLE = False

try:
	_model_utils = importlib.import_module("ml.model_utils")
	CLASS_NAMES = _model_utils.CLASS_NAMES
	format_prediction = _model_utils.format_prediction
	preprocess_image_for_models = _model_utils.preprocess_image_for_models
	ML_CLASSIFICATION_AVAILABLE = True
except Exception:
	CLASS_NAMES = []
	ML_CLASSIFICATION_AVAILABLE = False

	def preprocess_image_for_models(_image_b64: str):
		raise RuntimeError("ml.model_utils not available in workspace")

	def format_prediction(_probabilities):
		raise RuntimeError("ml.model_utils not available in workspace")


ROOT = Path(__file__).resolve().parent
MODEL_DIR = ROOT / "models"
PYTORCH_WEIGHTS_ROOT = ROOT / "pytorch-20260322T175821Z-3-002" / "pytorch"

SIMPLE_MODEL_PATH = MODEL_DIR / "simple_model.joblib"
FNN_MODEL_PATH = MODEL_DIR / "fnn_model.keras"
CNN_MODEL_PATH = MODEL_DIR / "cnn_model.keras"
POSE_MODEL_PATH = MODEL_DIR / "pose_model.pt"


app = Flask(__name__)
CORS(app)


models = {
	"simple": None,
	"fnn": None,
	"cnn": None,
}

pose_model = None
pose_state_dict = None
pose_runtime = {
	"enabled": False,
	"backend": "mock",
	"device": "cpu",
	"model_path": str(POSE_MODEL_PATH),
	"model_loaded": False,
	"active_checkpoint": None,
	"available_checkpoints": [],
	"checkpoint_format": None,
}


def _is_path_allowed(path: Path) -> bool:
	resolved = path.resolve()
	allowed_roots = [ROOT.resolve()]
	return any(str(resolved).startswith(str(root)) for root in allowed_roots)


def select_pose_checkpoint(path: str) -> dict:
	global pose_model, pose_state_dict

	try:
		import torch
	except Exception as exc:
		return {
			"ok": False,
			"error": f"torch_not_available: {exc}",
		}

	checkpoint_path = Path(path).expanduser().resolve()
	if not checkpoint_path.exists():
		return {"ok": False, "error": "checkpoint_not_found"}

	if not _is_path_allowed(checkpoint_path):
		return {"ok": False, "error": "checkpoint_outside_workspace"}

	device = pose_runtime["device"]
	pose_model = None
	pose_state_dict = None

	if checkpoint_path.suffix == ".pt":
		try:
			pose_model = torch.jit.load(str(checkpoint_path), map_location=device)
			pose_model.eval()
			pose_runtime["backend"] = "pytorch"
			pose_runtime["checkpoint_format"] = "torchscript"
			pose_runtime["model_loaded"] = True
			pose_runtime["active_checkpoint"] = str(checkpoint_path)
			pose_runtime["model_path"] = str(checkpoint_path)
			return {"ok": True, "mode": "inference_ready", "path": str(checkpoint_path)}
		except Exception as exc:
			return {"ok": False, "error": f"torchscript_load_failed: {exc}"}

	try:
		obj = torch.load(str(checkpoint_path), map_location="cpu")
		if isinstance(obj, dict) and isinstance(obj.get("state_dict"), dict):
			pose_state_dict = obj["state_dict"]
		elif isinstance(obj, dict) and all(isinstance(v, torch.Tensor) for v in obj.values()):
			pose_state_dict = obj
		else:
			return {"ok": False, "error": "unsupported_checkpoint_format"}

		pose_runtime["backend"] = "hrnet_checkpoint"
		pose_runtime["checkpoint_format"] = "state_dict"
		pose_runtime["model_loaded"] = True
		pose_runtime["active_checkpoint"] = str(checkpoint_path)
		pose_runtime["model_path"] = str(checkpoint_path)
		return {
			"ok": True,
			"mode": "metadata_loaded",
			"path": str(checkpoint_path),
			"state_dict_keys": len(pose_state_dict.keys()),
		}
	except Exception as exc:
		return {"ok": False, "error": str(exc)}


def discover_pose_checkpoints() -> list[str]:
	checkpoints = []

	if POSE_MODEL_PATH.exists():
		checkpoints.append(str(POSE_MODEL_PATH))

	if PYTORCH_WEIGHTS_ROOT.exists():
		for ckpt in PYTORCH_WEIGHTS_ROOT.glob("pose_*/*.pth"):
			checkpoints.append(str(ckpt))

	# Deduplicate while preserving order.
	seen = set()
	unique = []
	for ckpt in checkpoints:
		if ckpt not in seen:
			seen.add(ckpt)
			unique.append(ckpt)

	return unique


def inspect_pose_checkpoint(path: str) -> dict:
	try:
		import torch
	except Exception as exc:
		return {
			"path": path,
			"ok": False,
			"error": f"torch_not_available: {exc}",
		}

	ckpt_path = Path(path)
	if not ckpt_path.exists():
		return {
			"path": path,
			"ok": False,
			"error": "checkpoint_not_found",
		}

	try:
		obj = torch.load(str(ckpt_path), map_location="cpu")

		if isinstance(obj, dict):
			state_dict = obj.get("state_dict") if isinstance(obj.get("state_dict"), dict) else None
			if state_dict is None and all(isinstance(v, torch.Tensor) for v in obj.values()):
				state_dict = obj

			meta_keys = [k for k in ["epoch", "best_perf", "optimizer", "arch", "model"] if k in obj]
			key_count = len(state_dict.keys()) if state_dict is not None else len(obj.keys())
			sample_keys = list(state_dict.keys())[:5] if state_dict is not None else list(obj.keys())[:5]

			return {
				"path": str(ckpt_path),
				"ok": True,
				"format": "state_dict" if state_dict is not None else "dict",
				"top_level_type": type(obj).__name__,
				"top_level_keys": list(obj.keys())[:15],
				"tensor_key_count": key_count,
				"sample_tensor_keys": sample_keys,
				"meta_keys": meta_keys,
			}

		if isinstance(obj, torch.jit.ScriptModule):
			return {
				"path": str(ckpt_path),
				"ok": True,
				"format": "torchscript",
				"top_level_type": type(obj).__name__,
			}

		return {
			"path": str(ckpt_path),
			"ok": True,
			"format": "unknown",
			"top_level_type": type(obj).__name__,
		}
	except Exception as exc:
		return {
			"path": str(ckpt_path),
			"ok": False,
			"error": str(exc),
		}


def load_models() -> None:
	if SIMPLE_MODEL_PATH.exists():
		models["simple"] = joblib.load(SIMPLE_MODEL_PATH)

	if TENSORFLOW_AVAILABLE and FNN_MODEL_PATH.exists():
		models["fnn"] = tf.keras.models.load_model(FNN_MODEL_PATH)

	if TENSORFLOW_AVAILABLE and CNN_MODEL_PATH.exists():
		models["cnn"] = tf.keras.models.load_model(CNN_MODEL_PATH)


def load_pose_model() -> None:
	global pose_model

	pose_runtime["available_checkpoints"] = discover_pose_checkpoints()

	try:
		import torch
	except Exception:
		pose_runtime["enabled"] = False
		pose_runtime["backend"] = "mock"
		pose_runtime["model_loaded"] = False
		return

	device = "cuda" if torch.cuda.is_available() else "cpu"
	pose_runtime["device"] = device

	if not POSE_MODEL_PATH.exists():
		pose_runtime["enabled"] = True
		pose_runtime["backend"] = "mock"
		pose_runtime["model_loaded"] = False
		pose_runtime["active_checkpoint"] = None
		return

	pose_model = torch.jit.load(str(POSE_MODEL_PATH), map_location=device)
	pose_model.eval()

	pose_runtime["enabled"] = True
	pose_runtime["backend"] = "pytorch"
	pose_runtime["model_loaded"] = True
	pose_runtime["active_checkpoint"] = str(POSE_MODEL_PATH)


def decode_base64_image(image_b64: str) -> Image.Image:
	if not image_b64:
		raise ValueError("Missing image in request body")

	encoded = image_b64.split(",", 1)[1] if "," in image_b64 else image_b64
	raw = base64.b64decode(encoded)
	return Image.open(io.BytesIO(raw)).convert("RGB")


def mock_pose_landmarks(width: int, height: int) -> list[dict]:
	# Fallback skeleton for integration testing when no PyTorch pose model is available.
	return [
		{"name": "nose", "x": round(width * 0.5, 2), "y": round(height * 0.2, 2), "confidence": 0.72},
		{"name": "left_shoulder", "x": round(width * 0.4, 2), "y": round(height * 0.35, 2), "confidence": 0.75},
		{"name": "right_shoulder", "x": round(width * 0.6, 2), "y": round(height * 0.35, 2), "confidence": 0.75},
		{"name": "left_hip", "x": round(width * 0.45, 2), "y": round(height * 0.58, 2), "confidence": 0.7},
		{"name": "right_hip", "x": round(width * 0.55, 2), "y": round(height * 0.58, 2), "confidence": 0.7},
		{"name": "left_knee", "x": round(width * 0.46, 2), "y": round(height * 0.75, 2), "confidence": 0.68},
		{"name": "right_knee", "x": round(width * 0.54, 2), "y": round(height * 0.75, 2), "confidence": 0.68},
	]


def _to_landmark_dicts(raw_keypoints, width: int, height: int) -> list[dict]:
	output = []
	for i, kp in enumerate(raw_keypoints):
		x = float(kp[0])
		y = float(kp[1])
		confidence = float(kp[2]) if len(kp) > 2 else 1.0

		if 0 <= x <= 1 and 0 <= y <= 1:
			x *= width
			y *= height

		output.append(
			{
				"name": f"kp_{i}",
				"x": round(x, 2),
				"y": round(y, 2),
				"confidence": round(confidence, 4),
			}
		)
	return output


def detect_pose(image_b64: str) -> dict:
	img = decode_base64_image(image_b64)
	width, height = img.size

	if pose_state_dict is not None and (pose_model is None):
		return {
			"backend": "hrnet_checkpoint",
			"landmarks": mock_pose_landmarks(width, height),
			"meta": {
				"width": width,
				"height": height,
				"checkpoint": pose_runtime.get("active_checkpoint"),
				"warning": "HRNet state_dict loaded via Flask API. Add architecture binding for true inference.",
			},
		}

	if not pose_runtime["model_loaded"] or pose_model is None:
		return {
			"backend": "mock",
			"landmarks": mock_pose_landmarks(width, height),
			"meta": {
				"width": width,
				"height": height,
				"warning": "No pose_model.pt found, using mock landmarks",
			},
		}

	import torch

	rgb = np.array(img).astype(np.float32) / 255.0
	tensor = torch.from_numpy(rgb).permute(2, 0, 1).unsqueeze(0)
	tensor = tensor.to(pose_runtime["device"])

	with torch.no_grad():
		prediction = pose_model(tensor)

	if hasattr(prediction, "detach"):
		raw_keypoints = prediction.detach().cpu().numpy().reshape(-1, prediction.shape[-1])
	elif isinstance(prediction, dict) and "keypoints" in prediction:
		raw_keypoints = np.array(prediction["keypoints"]).reshape(-1, 3)
	else:
		raw_keypoints = np.array(prediction).reshape(-1, 3)

	landmarks = _to_landmark_dicts(raw_keypoints, width, height)

	return {
		"backend": "pytorch",
		"landmarks": landmarks,
		"meta": {
			"width": width,
			"height": height,
			"device": pose_runtime["device"],
		},
	}


def prediction_for_model(model_name: str, image_b64: str) -> dict:
	if not ML_CLASSIFICATION_AVAILABLE:
		raise FileNotFoundError("Classification pipeline unavailable: missing ml.model_utils")

	model = models.get(model_name)
	if model is None:
		raise FileNotFoundError(
			f"Model '{model_name}' not loaded. Train it with: python ml/train_models.py"
		)

	flat, cnn = preprocess_image_for_models(image_b64)

	if model_name == "simple":
		probabilities = model.predict_proba(flat)
	elif model_name == "fnn":
		probabilities = model.predict(cnn.reshape(1, 28, 28), verbose=0)
	elif model_name == "cnn":
		probabilities = model.predict(cnn, verbose=0)
	else:
		raise ValueError(f"Unsupported model_name: {model_name}")

	return format_prediction(probabilities)


@app.get("/health")
def health():
	return jsonify(
		{
			"status": "ok",
			"available_models": {
				"simple": models["simple"] is not None,
				"fnn": models["fnn"] is not None,
				"cnn": models["cnn"] is not None,
			},
			"classes": CLASS_NAMES,
			"pose": pose_runtime,
		}
	)


@app.get("/pose/health")
def pose_health():
	return jsonify(
		{
			"status": "ok",
			"pose": pose_runtime,
		}
	)


@app.get("/pose/checkpoints")
def pose_checkpoints():
	checkpoints = discover_pose_checkpoints()
	pose_runtime["available_checkpoints"] = checkpoints
	return jsonify({"status": "ok", "checkpoints": checkpoints})


@app.get("/pose/checkpoint-info")
def pose_checkpoint_info():
	checkpoint_path = request.args.get("path", "").strip()
	if not checkpoint_path:
		return jsonify({"error": "Missing query param: path"}), 400

	info = inspect_pose_checkpoint(checkpoint_path)
	status_code = 200 if info.get("ok") else 400
	return jsonify(info), status_code


@app.post("/pose/select-checkpoint")
def pose_select_checkpoint():
	payload = request.get_json(force=True)
	checkpoint_path = str(payload.get("path", "")).strip()
	if not checkpoint_path:
		return jsonify({"error": "Missing field: path"}), 400

	result = select_pose_checkpoint(checkpoint_path)
	status_code = 200 if result.get("ok") else 400
	return jsonify(result), status_code


@app.post("/pose/detect")
def pose_detect():
	try:
		payload = request.get_json(force=True)
		result = detect_pose(payload.get("image"))
		return jsonify(result)
	except Exception as e:
		return jsonify({"error": str(e)}), 400


@app.post("/predict/<model_name>")
def predict_single(model_name):
	try:
		payload = request.get_json(force=True)
		image_b64 = payload.get("image")
		result = prediction_for_model(model_name.lower(), image_b64)
		return jsonify({"model": model_name.lower(), "result": result})
	except FileNotFoundError as e:
		return jsonify({"error": str(e)}), 503
	except Exception as e:
		return jsonify({"error": str(e)}), 400


@app.post("/predict-all")
def predict_all():
	try:
		payload = request.get_json(force=True)
		image_b64 = payload.get("image")

		output = {}
		for model_name in ["simple", "fnn", "cnn"]:
			if models[model_name] is None:
				output[model_name] = {"error": "model_not_available"}
				continue
			output[model_name] = prediction_for_model(model_name, image_b64)

		return jsonify(output)
	except Exception as e:
		return jsonify({"error": str(e)}), 400


if __name__ == "__main__":
	load_models()
	load_pose_model()
	app.run(host="0.0.0.0", port=5000, debug=True)
