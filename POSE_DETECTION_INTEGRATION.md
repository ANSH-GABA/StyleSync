# 🔥 MoveNet Pose Detection Integration for StyleSync

## Overview

Your StyleSync application now includes **real-time pose detection** powered by **MoveNet Thunder** from TensorFlow.js. This integration enables:

- ✨ **Live pose tracking** with 17 keypoints (head, shoulders, elbows, wrists, hips, knees, ankles)
- 🎯 **Anti-jitter smoothing** for stable detections across frames
- 📊 **Real-time keypoint visualization** on canvas overlay
- 🔌 **WebGL backend** for optimized performance

---

## What Was Added

### 1. **Client-Side Dependencies**
Added to `client/package.json`:
```json
{
  "@tensorflow/tfjs": "^4.11.0",
  "@tensorflow/tfjs-backend-webgl": "^4.11.0",
  "@tensorflow-models/pose-detection": "^2.2.0"
}
```

### 2. **Custom React Hook**
Created `client/src/hooks/usePoseDetection.js`:
- Handles model loading and initialization
- Manages real-time pose detection loop
- Provides keypoint smoothing to reduce jitter
- Draws skeleton and keypoints on canvas
- Includes cleanup and error handling

### 3. **StyleSync.jsx Integration**
Updated `client/src/pages/StyleSync.jsx`:
- Added **"Realtime Pose"** tab alongside existing "User Fitting" tab
- Integrated `usePoseDetection` hook
- Created UI for starting/stopping pose detection
- Display live keypoint data with confidence scores
- Shows real-time detection status and statistics

### 4. **Styled Components**
Added new styled components for:
- `PoseDetectionContainer` - Canvas wrapper with border and overflow handling
- `PoseCanvas` - Full-width pose detection canvas
- `PoseOverlay` - Live status indicator
- `PoseStats` - Statistics display card

---

## How to Use

### Installation

1. Install dependencies:
```bash
cd client
npm install
```

2. Start the React development server:
```bash
npm start
```

3. Start Flask ML server (if using image-based pose detection):
```bash
cd ..
python app.py
```

### Real-Time Pose Detection

1. **Navigate to StyleSync page**
   - Open your browser to the StyleSync page

2. **Click the "Realtime Pose" tab** 🔥
   - Tab shows MoveNet Thunder real-time detection panel

3. **Start Pose Detection**
   - Click "Start Pose Detection 🔥" button
   - Grant camera permissions when prompted
   - Model will load automatically (may take 5-30 seconds)

4. **View Live Keypoints**
   - Canvas displays real-time skeleton overlay
   - Green circles = detected keypoints
   - Light blue lines = skeleton connections
   - Green badge shows "🔴 LIVE" when detecting

5. **Monitor Keypoint Data**
   - Right panel shows all 17 detected keypoints
   - X, Y coordinates and confidence scores displayed
   - Updated in real-time as you move

6. **Stop Detection**
   - Click "Stop Pose Detection" button
   - Camera stream stops, canvas clears

---

## Technical Details

### MoveNet Thunder Model

**Specifications:**
- **Input**: 256×192 RGB video frame (or 384×288 for higher quality)
- **Output**: 17 keypoints with (x, y, score) per keypoint
- **Speed**: ~30+ FPS on modern GPUs (WebGL backend)
- **Accuracy**: High for fitness, dance, sports tracking

### Keypoint Mapping (0-16)

```
0  = Nose
1  = Left Eye
2  = Right Eye
3  = Left Ear
4  = Right Ear
5  = Left Shoulder
6  = Right Shoulder
7  = Left Elbow
8  = Right Elbow
9  = Left Wrist
10 = Right Wrist
11 = Left Hip
12 = Right Hip
13 = Left Knee
14 = Right Knee
15 = Left Ankle
16 = Right Ankle
```

### Smoothing Algorithm

The hook implements exponential smoothing to reduce jitter:

```javascript
smoothed_x = alpha * current_x + (1 - alpha) * previous_x
smoothed_y = alpha * current_y + (1 - alpha) * previous_y
```

Default `alpha = 0.7` (70% weight on current detection, 30% on previous)

---

## Backend Integration

### Existing Endpoints

The Flask backend already provides pose detection API endpoints:

**GET /pose/health**
- Check pose service availability
- Returns status and configuration

**POST /pose/detect**
- Detect pose from base64 image
- Input: `{ "image": "base64_string" }`
- Output: Landmarks with confidence scores

**GET /pose/checkpoints**
- List available pose model checkpoints
- Used for HRNet support

**POST /pose/select-checkpoint**
- Load specific checkpoint
- Input: `{ "path": "/path/to/checkpoint" }`

### API Calls (Frontend)

Pre-configured in `client/src/api/index.js`:

```javascript
// Check if pose service is available
await checkPoseHealth();

// Detect pose from image
const result = await detectPose(base64ImageData);

// List available checkpoints
const checkpoints = await listPoseCheckpoints();

// Select a checkpoint
await selectPoseCheckpoint(checkpointPath);
```

---

## Advanced Usage

### Increasing Detection Accuracy

Modify alphasmoothing in `usePoseDetection.js`:

```javascript
// Line in smoothKeypoints function
const smoothed = smoothKeypoints(prev, curr, 0.8); // Increase from 0.7 to 0.8
```

- **Higher alpha**: Faster response, more jitter
- **Lower alpha**: Smoother, slight lag

### Custom Keypoint Processing

Access keypoints in parent component:

```javascript
const { keypoints } = usePoseDetection(videoRef, canvasRef);

// Filter high-confidence keypoints
const confident = keypoints.filter(kp => kp.score > 0.5);

// Use for gesture recognition, pose classification, etc.
```

### Multiple People Tracking

Current setup uses SINGLEPOSE_THUNDER. For multi-person, modify hook:

```javascript
const model = poseDetection.SupportedModels.MoveNet;
detector = await poseDetection.createDetector(model, {
  modelType: poseDetection.movenet.modelType.MULTIPOSE_LIGHTNING // Change this
});
```

---

## Performance Notes

### Optimal Conditions

- ✅ **Lighting**: Well-lit environment
- ✅ **Camera**: Frontal view recommended
- ✅ **Distance**: 1-3 meters from camera
- ✅ **Browser**: Chrome, Edge, Safari (WebGL support required)
- ✅ **GPU**: WebGL backend uses GPU acceleration

### Resource Usage

- **Memory**: ~60-100MB (model + buffers)
- **CPU**: 5-15% per frame processing
- **Network**: None (model runs locally)

---

## Troubleshooting

### "Unable to access camera"

**Solution**: Check browser permissions
```bash
1. Settings > Privacy > Camera > Allow this site
2. Reload page
3. Check HTTPS (if not localhost)
```

### "MoveNet Model not loading"

**Solution**: Check WebGL support
```javascript
// In browser console
tf.ENV.getBool('IS_BROWSER') // Should be true
tf.ENV.getBool('USE_WEBGL')  // Should be true
```

### Detection is laggy

**Solution**: Reduce smoothing alpha value
```javascript
// In usePoseDetection.js
const smoothed = smoothKeypoints(prev, curr, 0.5); // Lower from 0.7
```

### Low keypoint detection score

**Solution**: Improve lighting and camera angle
- Move closer to light source
- Use frontal view of body
- Avoid backlighting

---

## Integration with Garment Fitting

The pose keypoints can be used to improve garment placement:

```javascript
// In StyleSync.jsx
const getOverlayBox = () => {
  // Uses detected pose keypoints from poseResult
  const leftShoulder = findLandmark(landmarks, ['left_shoulder'], [5]);
  const rightShoulder = findLandmark(landmarks, ['right_shoulder'], [6]);
  const leftHip = findLandmark(landmarks, ['left_hip'], [11]);
  const rightHip = findLandmark(landmarks, ['right_hip'], [12]);
  
  // Calculate optimal garment positioning...
};
```

---

## Future Enhancements

Suggested improvements:

1. **Pose Classification**: Classify detected poses (standing, sitting, dancing)
2. **Gesture Recognition**: Detect hand gestures for UI control
3. **Fitness Tracking**: Rep counting, form analysis
4. **Virtual Try-On**: Improve garment fitting using pose data
5. **Multi-Person**: Use MULTIPOSE model for group detection
6. **Export Data**: Save keypoint sequences as CSV/JSON

---

## References

- 📚 [MoveNet Documentation](https://www.tensorflow.org/lite/examples/pose_estimation/overview)
- 📚 [TensorFlow.js Pose Detection](https://github.com/tensorflow/tfjs-models/tree/master/pose-detection)
- 📚 [WebGL Backend Guide](https://www.tensorflow.org/js/guide/backend)
- 📚 [COCO Keypoint Format](https://cocodataset.org/#format-data)

---

## File Structure

```
client/
├── src/
│   ├── hooks/
│   │   └── usePoseDetection.js          (NEW - Core pose detection hook)
│   ├── pages/
│   │   └── StyleSync.jsx                (UPDATED - Added realtime pose UI)
│   └── api/
│       └── index.js                     (Already has pose endpoints)
└── package.json                         (UPDATED - Added TF.js dependencies)

server/
└── app.py                               (Already has pose detection endpoints)
```

---

## Support

For issues or questions:
1. Check browser console for errors
2. Verify camera permissions
3. Check WebGL support: https://get.webgl.org/
4. See Troubleshooting section above

Enjoy real-time pose detection! 🔥✨
