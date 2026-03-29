import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { openSnackbar } from '../redux/reducers/snackbarSlice';
import Button from '../components/Button';
import CollageBg from '../utils/Images/collage-bg.jpg';
import { usePoseDetection } from '../hooks/usePoseDetection';
import {
  generateDesign,
  virtualTryOn,
  predictAll,
  checkMLHealth,
  checkPoseHealth,
  detectPose,
  listPoseCheckpoints,
  selectPoseCheckpoint,
} from '../api';

const Container = styled.div`
  padding: 20px 30px;
  padding-bottom: 200px;
  height: 100%;
  overflow-y: scroll;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 30px;
  @media (max-width: 768px) {
    padding: 20px 12px;
  }
  background: url(${CollageBg});
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
`;

const HeroSection = styled.div`
  width: 100%;
  max-width: 1400px;
  text-align: center;
  padding: 40px 16px 20px;
`;

const MainTitle = styled.h1`
  font-size: 48px;
  font-weight: 800;
  color: #111111;
  margin-bottom: 16px;
  text-shadow: none;
  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

const Subtitle = styled.p`
  font-size: 18px;
  color: #141414;
  font-weight: 700;
  max-width: 700px;
  margin: 0 auto;
  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const TabNav = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 32px;
  @media (max-width: 768px) {
    flex-direction: row;
    gap: 12px;
  }
`;

const Tab = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  border-radius: 50px;
  border: none;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${({ active }) => (active ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.75)')};
  color: #111;
  box-shadow: ${({ active }) =>
    active ? '0 4px 20px rgba(0, 0, 0, 0.15)' : 'none'};
  backdrop-filter: blur(10px);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  }

  @media (max-width: 768px) {
    padding: 10px 20px;
    font-size: 14px;
  }
`;

const TabIcon = styled.span`
  font-size: 20px;
`;

const ContentGrid = styled.div`
  width: 100%;
  max-width: 1400px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.div`
  background: rgba(255, 255, 255, 0.76);
  border: 1px solid rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(6px);
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const PanelTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Icon = styled.span`
  font-size: 24px;
`;

const FormGroup = styled.div`
  margin-bottom: 24px;
`;

// eslint-disable-next-line no-unused-vars
const Label = styled.label`
  display: block;
  font-size: 16px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 12px;
`;

// eslint-disable-next-line no-unused-vars
const GarmentTypeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

// eslint-disable-next-line no-unused-vars
// eslint-disable-next-line no-unused-vars
const GarmentTypeButton = styled.button`
  padding: 12px;
  border-radius: 12px;
  border: 2px solid
    ${({ theme, selected }) =>
      selected ? theme.primary : theme.text_secondary + '40'};
  background: ${({ theme, selected }) =>
    selected ? theme.primary : 'transparent'};
  color: ${({ theme, selected }) => (selected ? 'white' : theme.text_primary)};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: capitalize;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    transform: translateY(-2px);
  }
`;

// eslint-disable-next-line no-unused-vars
// eslint-disable-next-line no-unused-vars
const TextArea = styled.textarea`
  width: 100%;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.text_secondary + '40'};
  background: ${({ theme }) => theme.bgLight};
  color: ${({ theme }) => theme.text_primary};
  font-size: 15px;
  font-family: 'Poppins', sans-serif;
  resize: none;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.primary + '20'};
  }

  &::placeholder {
    color: ${({ theme }) => theme.text_secondary};
  }
`;

// eslint-disable-next-line no-unused-vars
// eslint-disable-next-line no-unused-vars
const ExamplePrompts = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

// eslint-disable-next-line no-unused-vars
const ExamplePrompt = styled.button`
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.text_secondary + '30'};
  background: ${({ theme }) => theme.bgLight};
  color: ${({ theme }) => theme.text_secondary};
  font-size: 14px;
  text-align: left;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.primary + '10'};
    color: ${({ theme }) => theme.text_primary};
    border-color: ${({ theme }) => theme.primary};
  }
`;

const UploadArea = styled.div`
  border: 2px dashed ${({ theme }) => theme.primary};
  border-radius: 12px;
  padding: 48px 24px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${({ theme }) => theme.bgLight};

  &:hover {
    background: ${({ theme }) => theme.primary + '10'};
    border-color: ${({ theme }) => theme.primary};
  }
`;

const UploadIcon = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
  color: ${({ theme }) => theme.primary};
`;

const UploadText = styled.p`
  font-size: 16px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 8px;
`;

const UploadSubtext = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
`;

const UploadActions = styled.div`
  margin-top: 12px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
`;

const CameraFrame = styled.div`
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.text_secondary + '40'};
  margin-top: 12px;
`;

const CameraFeed = styled.video`
  width: 100%;
  max-height: 380px;
  object-fit: cover;
  display: block;
`;

const PoseDetectionContainer = styled.div`
  position: relative;
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.text_secondary + '40'};
  margin-top: 12px;
  background: #000;
`;

const PoseCanvas = styled.canvas`
  width: 100%;
  display: block;
  background: #000;
`;

const PoseOverlay = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(0, 255, 204, 0.9);
  color: #000;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  z-index: 10;
`;

const PoseStats = styled.div`
  margin-top: 12px;
  padding: 12px;
  background: ${({ theme }) => theme.bgLight};
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.text_secondary + '20'};
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondary};
`;

const PreviewImage = styled.img`
  max-width: 100%;
  max-height: 400px;
  border-radius: 12px;
  object-fit: contain;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
`;

const ResultContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  color: ${({ theme }) => theme.text_secondary};
`;

const EmptyIcon = styled.div`
  font-size: 64px;
  margin-bottom: 16px;
  opacity: 0.5;
`;

const MetadataCard = styled.div`
  width: 100%;
  background: ${({ theme }) => theme.bgLight};
  border-radius: 12px;
  padding: 20px;
  border: 1px solid ${({ theme }) => theme.text_secondary + '20'};
`;

const MetadataTitle = styled.h4`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 12px;
`;

const MetadataItem = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  margin-bottom: 8px;

  strong {
    color: ${({ theme }) => theme.text_primary};
    font-weight: 500;
  }
`;

const StatusBadge = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  background: #10b981;
  color: white;
  padding: 8px 16px;
  border-radius: 50px;
  font-size: 14px;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(16, 185, 129, 0.4);
`;

const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
  width: 100%;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const PipelineInfo = styled.div`
  width: 100%;
  max-width: 1400px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
`;

const PipelineTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const PipelineGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
`;

const PipelineStep = styled.div`
  background: ${({ theme }) => theme.bgLight};
  border-radius: 12px;
  padding: 20px;
  border: 1px solid ${({ theme }) => theme.text_secondary + '20'};
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  }
`;

const StepTitle = styled.h4`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 8px;
`;

const StepDescription = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.6;
`;

const MLPredictionCard = styled.div`
  background: ${({ theme }) => theme.bgLight};
  border-radius: 12px;
  padding: 16px;
  margin-top: 16px;
  border: 1px solid ${({ theme }) => theme.text_secondary + '20'};
`;

const MLPredictionTitle = styled.h5`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const MLModelResult = styled.div`
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid ${({ theme }) => theme.text_secondary + '20'};

  &:last-child {
    border-bottom: none;
    margin-bottom: 0;
    padding-bottom: 0;
  }
`;

const MLModelName = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  text-transform: uppercase;
  letter-spacing: 0.3px;
  margin-bottom: 6px;
`;

const MLConfidence = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondary};
  margin-bottom: 4px;

  strong {
    color: ${({ theme }) => theme.primary};
    font-weight: 600;
  }
`;

const MLGarmentType = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
`;

const PoseCard = styled(MLPredictionCard)`
  margin-top: 12px;
`;

const AppearanceCard = styled(MLPredictionCard)`
  margin-top: 12px;
`;

const PosePoint = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondary};
  margin-top: 4px;
`;

const FittingPreviewFrame = styled.div`
  position: relative;
  display: inline-block;
  width: 100%;
  max-width: 340px;
`;

const FittingImage = styled.img`
  width: 100%;
  border-radius: 12px;
  object-fit: contain;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
`;

const GarmentOverlay = styled.img`
  position: absolute;
  pointer-events: none;
  left: ${({ $left }) => `${$left}%`};
  top: ${({ $top }) => `${$top}%`};
  width: ${({ $width }) => `${$width}%`};
  height: ${({ $height }) => `${$height}%`};
  transform: rotate(${({ $angle }) => `${$angle || 0}deg`});
  transform-origin: center center;
  opacity: 0.95;
  object-fit: contain;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.16));
`;

const PoseTraceSvg = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;

const TraceInfo = styled.div`
  margin-top: 8px;
  font-size: 12px;
  color: ${({ theme }) => theme.text_secondary};
  text-align: center;
`;

const SliderGrid = styled.div`
  width: 100%;
  margin-top: 10px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
`;

const SliderRow = styled.div`
  display: grid;
  grid-template-columns: 90px 1fr 40px;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: ${({ theme }) => theme.text_secondary};
`;

const SmallRange = styled.input`
  width: 100%;
`;

const ActionsRow = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
`;

const StyleSync = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('fitting');
  const [designPrompt, setDesignPrompt] = useState('');
  const [garmentType, setGarmentType] = useState('dress');
  const [userImage, setUserImage] = useState(null);
  const [garmentImage, setGarmentImage] = useState(null);
  const [generatedDesign, setGeneratedDesign] = useState(null);
  const [finalTryOn, setFinalTryOn] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [isGenerating, setIsGenerating] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [isTryingOn, setIsTryingOn] = useState(false);
  const [mlPrediction, setMlPrediction] = useState(null);
  const [poseResult, setPoseResult] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [isClassifying, setIsClassifying] = useState(false);
  const [isDetectingPose, setIsDetectingPose] = useState(false);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [appearanceReport, setAppearanceReport] = useState(null);
  const [garmentAdjust, setGarmentAdjust] = useState({
    scale: 100,
    offsetX: 0,
    offsetY: 0,
  });
  const fileInputRef = useRef(null);
  const garmentInputRef = useRef(null);
  const videoRef = useRef(null);
  const cameraStreamRef = useRef(null);
  const poseVideoRef = useRef(null);
  const poseCanvasRef = useRef(null);
  const [enableRealtimePose, setEnableRealtimePose] = useState(false);

  // Initialize pose detection hook for real-time detection
  // ✅ Fixed: Proper destructuring with pose, poseError
  const {
    pose,
    poseError,
    isModelLoaded,
    stopPoseDetection
  } = usePoseDetection(poseVideoRef, poseCanvasRef);

  useEffect(() => {
    // Check Flask ML API health on mount
    Promise.allSettled([checkMLHealth(), checkPoseHealth()]).then((results) => {
      const mlOk = results[0].status === 'fulfilled';
      const poseOk = results[1].status === 'fulfilled';

      if (mlOk || poseOk) {
        dispatch(
          openSnackbar({
            message: `ML services connected (${mlOk ? 'classification' : ''}${
              mlOk && poseOk ? ' + ' : ''
            }${poseOk ? 'pose' : ''})`,
            severity: 'success',
          })
        );
      } else {
        dispatch(
          openSnackbar({
            message: 'ML API unavailable. Make sure Flask is running on port 5000.',
            severity: 'warning',
          })
        );
      }
    });

    listPoseCheckpoints()
      .then(async (response) => {
        const checkpoints = Array.isArray(response?.data?.checkpoints)
          ? response.data.checkpoints
          : [];
        const preferredHrnet = checkpoints.find((item) =>
          item.toLowerCase().includes('pose_hrnet_w32_256x192.pth')
        );
        if (!preferredHrnet) return;

        await selectPoseCheckpoint(preferredHrnet);
        dispatch(
          openSnackbar({
            message: 'HRNet checkpoint selected via Flask API',
            severity: 'success',
          })
        );
      })
      .catch(() => {
        dispatch(
          openSnackbar({
            message: 'Unable to auto-select HRNet checkpoint',
            severity: 'warning',
          })
        );
      });
  }, [dispatch]);

  useEffect(() => {
    if (!location?.state?.sourceProduct) return;

    const fromProduct = location.state.sourceProduct;
    setActiveTab('fitting');
    if (fromProduct?.image) {
      setGarmentImage(fromProduct.image);
    }

    const inferredType = Array.isArray(fromProduct?.category)
      ? fromProduct.category.find((x) =>
          ['dress', 'top', 'jacket', 'skirt'].includes(String(x).toLowerCase())
        )
      : null;
    if (inferredType) {
      setGarmentType(String(inferredType).toLowerCase());
    }

    if (location?.state?.autoCamera) {
      startCamera();
    }

    dispatch(
      openSnackbar({
        message: `SS-VTO ready for ${fromProduct?.title || 'selected product'}`,
        severity: 'success',
      })
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location?.state]);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const stopCamera = () => {
    if (cameraStreamRef.current) {
      cameraStreamRef.current.getTracks().forEach((track) => track.stop());
      cameraStreamRef.current = null;
    }
    setCameraEnabled(false);
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      });
      cameraStreamRef.current = stream;
      setCameraEnabled(true);

      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
      }, 0);

      dispatch(
        openSnackbar({
          message: 'Camera access granted for SS-VTO',
          severity: 'success',
        })
      );
    } catch (error) {
      dispatch(
        openSnackbar({
          message: 'Unable to access camera. Please allow permission.',
          severity: 'error',
        })
      );
    }
  };

  // 🔥 Real-time Pose Detection Handlers
  const startRealtimePoseDetection = async () => {
    // ✅ Updated: Works with corrected hook
    setEnableRealtimePose(true);
    
    // Wait for model to load
    if (!isModelLoaded) {
      dispatch(
        openSnackbar({
          message: 'Loading pose detection model... Please wait',
          severity: 'info',
        })
      );
    } else {
      dispatch(
        openSnackbar({
          message: 'Real-time pose detection started! 🔥',
          severity: 'success',
        })
      );
    }
  };

  const stopRealtimePoseDetection = () => {
    stopPoseDetection();
    setEnableRealtimePose(false);
    dispatch(
      openSnackbar({
        message: 'Real-time pose detection stopped',
        severity: 'info',
      })
    );
  };

  // Enhanced image analysis helper functions

  const getFaceRegion = (landmarks, imgWidth, imgHeight) => {
    const nose = findLandmark(landmarks, ['nose'], [0]);
    const leftEye = findLandmark(landmarks, ['left_eye'], [1]);
    const rightEye = findLandmark(landmarks, ['right_eye'], [2]);

    if (!nose || !leftEye || !rightEye) return null;

    const eyeCenterX = (leftEye.x + rightEye.x) / 2;
    const eyeCenterY = (leftEye.y + rightEye.y) / 2;
    const eyeDistance = Math.abs(rightEye.x - leftEye.x);

    // Face region: around eyes and nose
    const faceWidth = eyeDistance * 2.5;
    const faceHeight = eyeDistance * 2.0;

    return {
      x: Math.max(0, eyeCenterX - faceWidth / 2),
      y: Math.max(0, eyeCenterY - faceHeight / 2),
      width: Math.min(imgWidth, faceWidth),
      height: Math.min(imgHeight, faceHeight)
    };
  };

  const getHairRegion = (landmarks, imgWidth, imgHeight) => {
    const nose = findLandmark(landmarks, ['nose'], [0]);
    const leftEye = findLandmark(landmarks, ['left_eye'], [1]);
    const rightEye = findLandmark(landmarks, ['right_eye'], [2]);

    if (!nose || !leftEye || !rightEye) return null;

    const eyeCenterY = (leftEye.y + rightEye.y) / 2;
    const eyeDistance = Math.abs(rightEye.x - leftEye.x);

    // Hair region: above eyes
    return {
      x: Math.max(0, nose.x - eyeDistance * 1.5),
      y: Math.max(0, eyeCenterY - eyeDistance * 2.5),
      width: Math.min(imgWidth, eyeDistance * 3),
      height: Math.min(imgHeight, eyeDistance * 2.5)
    };
  };

  const getSkinRegions = (landmarks, imgWidth, imgHeight) => {
    const regions = [];
    const faceRegion = getFaceRegion(landmarks, imgWidth, imgHeight);
    if (faceRegion) regions.push(faceRegion);

    // Add neck/shoulder regions if shoulders are detected
    const leftShoulder = findLandmark(landmarks, ['left_shoulder'], [5]);
    const rightShoulder = findLandmark(landmarks, ['right_shoulder'], [6]);

    if (leftShoulder && rightShoulder) {
      const shoulderCenterY = (leftShoulder.y + rightShoulder.y) / 2;
      const neckRegion = {
        x: leftShoulder.x,
        y: shoulderCenterY - 30,
        width: rightShoulder.x - leftShoulder.x,
        height: 40
      };
      regions.push(neckRegion);
    }

    return regions;
  };

  const isInRegion = (x, y, region) => {
    return x >= region.x && x <= region.x + region.width &&
           y >= region.y && y <= region.y + region.height;
  };

  const getLightingCondition = (avgLum, avgR, avgG, avgB) => {
    const colorTemp = avgB > avgR ? 'cool' : 'warm';
    const intensity = avgLum < 80 ? 'low' : avgLum < 160 ? 'balanced' : 'bright';

    if (intensity === 'low') return `Low light (${colorTemp})`;
    if (intensity === 'bright') return `Bright light (${colorTemp})`;
    return `Balanced light (${colorTemp})`;
  };

  const analyzeSkinTone = (skinPixels) => {
    let totalLum = 0, totalR = 0, totalG = 0, totalB = 0;

    skinPixels.forEach(([r, g, b]) => {
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      totalLum += lum;
      totalR += r;
      totalG += g;
      totalB += b;
    });

    const count = skinPixels.length;
    const avgLum = totalLum / count;
    const avgR = totalR / count;
    const avgG = totalG / count;
    // eslint-disable-next-line no-unused-vars
    const avgB = totalB / count;

    // Fitzpatrick skin type classification
    let tone, confidence;
    if (avgLum < 95) {
      tone = 'Deep';
      confidence = 0.9;
    } else if (avgLum < 125) {
      tone = 'Medium-Dark';
      confidence = 0.85;
    } else if (avgLum < 155) {
      tone = 'Medium';
      confidence = 0.8;
    } else if (avgLum < 185) {
      tone = 'Light-Medium';
      confidence = 0.75;
    } else {
      tone = 'Light';
      confidence = 0.7;
    }

    // Adjust based on color balance
    const rgDiff = Math.abs(avgR - avgG);
    if (rgDiff > 20 && avgR > avgG) tone += ' (Warm undertone)';
    else if (rgDiff > 20 && avgG > avgR) tone += ' (Cool undertone)';

    return { tone, confidence };
  };

  const analyzeHairColor = (hairPixels) => {
    let totalR = 0, totalG = 0, totalB = 0;
    let darkCount = 0, lightCount = 0;

    hairPixels.forEach(([r, g, b]) => {
      totalR += r;
      totalG += g;
      totalB += b;

      const brightness = (r + g + b) / 3;
      if (brightness < 100) darkCount++;
      else lightCount++;
    });

    const count = hairPixels.length;
    const avgR = totalR / count;
    const avgG = totalG / count;
    const avgB = totalB / count;

    let color, confidence = 0.6;
    const beardRatio = darkCount / (darkCount + lightCount);

    // Hair color classification
    if (avgB > avgR + 20 && avgB > avgG + 20) {
      color = 'Black';
      confidence = 0.9;
    } else if (avgR > avgG + 30 && avgR > avgB + 20) {
      color = 'Red/Auburn';
      confidence = 0.85;
    } else if (avgG > avgR + 15 && avgG > avgB + 15) {
      color = 'Blonde';
      confidence = 0.8;
    } else if (Math.abs(avgR - avgG) < 20 && Math.abs(avgG - avgB) < 20) {
      if (avgR > 150) color = 'Light Brown';
      else if (avgR > 100) color = 'Medium Brown';
      else color = 'Dark Brown';
      confidence = 0.75;
    } else {
      color = 'Mixed/Graying';
      confidence = 0.6;
    }

    return {
      color,
      hasBeard: beardRatio > 0.6,
      confidence
    };
  };

  const estimateFaceShape = (landmarks, imgWidth, imgHeight) => {
    const leftEye = findLandmark(landmarks, ['left_eye'], [1]);
    const rightEye = findLandmark(landmarks, ['right_eye'], [2]);
    const nose = findLandmark(landmarks, ['nose'], [0]);
    const leftEar = findLandmark(landmarks, ['left_ear'], [3]);
    const rightEar = findLandmark(landmarks, ['right_ear'], [4]);

    if (!leftEye || !rightEye || !nose) return 'Unknown';

    const eyeDistance = Math.abs(rightEye.x - leftEye.x);
    const faceWidth = leftEar && rightEar ? Math.abs(rightEar.x - leftEar.x) : eyeDistance * 1.8;
    const faceHeight = nose.y - (leftEye.y + rightEye.y) / 2;

    if (!faceWidth || !faceHeight) return 'Unknown';

    const ratio = faceHeight / faceWidth;

    if (ratio > 1.3) return 'Oval/Long';
    if (ratio < 1.1) return 'Round';
    return 'Square/Oblong';
  };

  const analyzeEyeColor = (data, width, height, faceRegion) => {
    const eyePixels = [];
    const startX = Math.floor(faceRegion.x);
    const endX = Math.floor(faceRegion.x + faceRegion.width);
    const startY = Math.floor(faceRegion.y + faceRegion.height * 0.3);
    const endY = Math.floor(faceRegion.y + faceRegion.height * 0.6);

    for (let y = startY; y < endY; y++) {
      for (let x = startX; x < endX; x++) {
        if (x >= 0 && x < width && y >= 0 && y < height) {
          const idx = (y * width + x) * 4;
          const r = data[idx], g = data[idx + 1], b = data[idx + 2];
          eyePixels.push([r, g, b]);
        }
      }
    }

    if (eyePixels.length < 10) return { color: 'Unknown' };

    let totalR = 0, totalG = 0, totalB = 0;
    eyePixels.forEach(([r, g, b]) => {
      totalR += r;
      totalG += g;
      totalB += b;
    });

    const avgR = totalR / eyePixels.length;
    const avgG = totalG / eyePixels.length;
    const avgB = totalB / eyePixels.length;

    // Simple eye color classification
    if (avgB > avgR + 30 && avgB > avgG + 30) return { color: 'Blue' };
    if (avgG > avgR + 20 && avgG > avgB + 10) return { color: 'Green' };
    if (avgR > avgG + 15 && avgR > avgB + 15) return { color: 'Brown' };
    if (Math.abs(avgR - avgG) < 15 && Math.abs(avgG - avgB) < 15) return { color: 'Hazel' };

    return { color: 'Mixed' };
  };

  const analyzeAppearance = async (imageB64, detectedPose) => {
    const report = {
      faceDetected: false,
      shoulderTrace: false,
      skinTone: 'Unknown',
      lighting: 'Unknown',
      brightness: 0,
      hairColor: 'Unknown',
      beardDetected: false,
      faceShape: 'Unknown',
      eyeColor: 'Unknown',
      confidence: 0,
    };

    const landmarks = Array.isArray(detectedPose?.landmarks) ? detectedPose.landmarks : [];

    // Enhanced face detection using multiple landmark points
    const faceLandmarks = ['nose', 'left_eye', 'right_eye', 'left_ear', 'right_ear',
                          'mouth_left', 'mouth_right', 'kp_0', 'kp_1', 'kp_2', 'kp_3', 'kp_4'];
    report.faceDetected = faceLandmarks.some(name =>
      landmarks.some(p => p?.name === name || p?.name === `kp_${faceLandmarks.indexOf(name)}`)
    );

    // Enhanced shoulder detection
    const shoulderPoints = ['left_shoulder', 'right_shoulder', 'kp_5', 'kp_6'];
    report.shoulderTrace = shoulderPoints.every(name =>
      landmarks.some(p => p?.name === name || p?.name === `kp_${shoulderPoints.indexOf(name)}`)
    );

    try {
      const img = await loadImage(imageB64);
      const c = document.createElement('canvas');
      c.width = Math.min(320, img.naturalWidth || img.width);
      c.height = Math.min(400, img.naturalHeight || img.height);
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, c.width, c.height);
      const imageData = ctx.getImageData(0, 0, c.width, c.height);
      const data = imageData.data;

      // Enhanced lighting and brightness analysis
      let lumTotal = 0, lumCount = 0;
      let rTotal = 0, gTotal = 0, bTotal = 0;
      let skinPixels = [], hairPixels = [], facePixels = [];

      // Define regions based on pose landmarks
      const faceRegion = getFaceRegion(landmarks, c.width, c.height);
      const hairRegion = getHairRegion(landmarks, c.width, c.height);
      const skinRegions = getSkinRegions(landmarks, c.width, c.height);

      for (let y = 0; y < c.height; y++) {
        for (let x = 0; x < c.width; x++) {
          const idx = (y * c.width + x) * 4;
          const r = data[idx], g = data[idx + 1], b = data[idx + 2];

          // Overall brightness
          const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
          lumTotal += luminance;
          lumCount++;
          rTotal += r;
          gTotal += g;
          bTotal += b;

          // Categorize pixels by region
          if (faceRegion && isInRegion(x, y, faceRegion)) {
            facePixels.push([r, g, b]);
          }
          if (hairRegion && isInRegion(x, y, hairRegion)) {
            hairPixels.push([r, g, b]);
          }
          if (skinRegions.some(region => isInRegion(x, y, region))) {
            skinPixels.push([r, g, b]);
          }
        }
      }

      // Calculate overall metrics
      const avgLum = lumCount ? lumTotal / lumCount : 0;
      const avgR = rTotal / lumCount, avgG = gTotal / lumCount, avgB = bTotal / lumCount;

      report.brightness = Number(avgLum.toFixed(1));
      report.lighting = getLightingCondition(avgLum, avgR, avgG, avgB);

      // Enhanced skin tone analysis
      if (skinPixels.length > 50) {
        const skinTone = analyzeSkinTone(skinPixels);
        report.skinTone = skinTone.tone;
        report.confidence = Math.max(report.confidence, skinTone.confidence);
      }

      // Hair color analysis
      if (hairPixels.length > 30) {
        const hairAnalysis = analyzeHairColor(hairPixels);
        report.hairColor = hairAnalysis.color;
        report.beardDetected = hairAnalysis.hasBeard;
        report.confidence = Math.max(report.confidence, hairAnalysis.confidence);
      }

      // Face shape estimation
      if (facePixels.length > 20 && landmarks.length > 0) {
        report.faceShape = estimateFaceShape(landmarks, c.width, c.height);
      }

      // Eye color estimation (basic)
      if (faceRegion) {
        const eyeAnalysis = analyzeEyeColor(data, c.width, c.height, faceRegion);
        report.eyeColor = eyeAnalysis.color;
      }

    } catch (error) {
      console.warn('Appearance analysis failed:', error);
    }

    setAppearanceReport(report);
  };

  const captureFromCamera = async () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const c = document.createElement('canvas');
    c.width = video.videoWidth || 720;
    c.height = video.videoHeight || 960;
    const ctx = c.getContext('2d');
    ctx.drawImage(video, 0, 0, c.width, c.height);
    const imageB64 = c.toDataURL('image/jpeg', 0.92);

    setUserImage(imageB64);
    classifyGarment(imageB64);
    await detectPoseOnImage(imageB64);
    stopCamera();

    dispatch(
      openSnackbar({
        message: 'Photo captured for SS-VTO',
        severity: 'success',
      })
    );
  };

  // eslint-disable-next-line no-unused-vars
  const examplePrompts = [
    "Gothic lace, high collar, 18th century velvet",
    "Minimalist silk, Japanese-inspired, flowing sleeves",
    "Victorian corset, burgundy brocade, gold embroidery",
    "Art Deco geometric patterns, 1920s flapper style"
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5000000) {
        dispatch(
          openSnackbar({
            message: 'Image size should be less than 5MB',
            severity: 'error',
          })
        );
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setUserImage(e.target.result);
        setAppearanceReport(null);
        // Auto-classify the uploaded image with ML models
        classifyGarment(e.target.result);
        detectPoseOnImage(e.target.result);
      };
      reader.readAsDataURL(file);

      dispatch(
        openSnackbar({
          message: 'Image uploaded successfully',
          severity: 'success',
        })
      );
    }
  };

  const handleGarmentUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5000000) {
      dispatch(
        openSnackbar({
          message: 'Garment image size should be less than 5MB',
          severity: 'error',
        })
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setGarmentImage(event.target.result);
      dispatch(
        openSnackbar({
          message: 'Garment image uploaded',
          severity: 'success',
        })
      );
    };
    reader.readAsDataURL(file);
  };

  const findLandmark = (landmarks, names = [], indexCandidates = []) => {
    for (const name of names) {
      const found = landmarks.find((point) => point?.name === name);
      if (found) return found;
    }

    for (const idx of indexCandidates) {
      const found = landmarks.find((point) => point?.name === `kp_${idx}`);
      if (found) return found;
    }

    return null;
  };

  const getOverlayBox = () => {
    const landmarks = Array.isArray(poseResult?.landmarks) ? poseResult.landmarks : [];
    const srcW = poseResult?.meta?.width || 1;
    const srcH = poseResult?.meta?.height || 1;

    const leftShoulder = findLandmark(landmarks, ['left_shoulder'], [5]);
    const rightShoulder = findLandmark(landmarks, ['right_shoulder'], [6]);
    const leftHip = findLandmark(landmarks, ['left_hip'], [11]);
    const rightHip = findLandmark(landmarks, ['right_hip'], [12]);

    if (!leftShoulder || !rightShoulder || !leftHip || !rightHip) {
      return {
        left: 30,
        top: 22,
        width: 40,
        height: 54,
        angle: 0,
        anchors: null,
      };
    }

    const shoulderCx = (leftShoulder.x + rightShoulder.x) / 2;
    const shoulderCy = (leftShoulder.y + rightShoulder.y) / 2;
    const hipCy = (leftHip.y + rightHip.y) / 2;

    const shoulderWidth = Math.max(20, Math.abs(rightShoulder.x - leftShoulder.x));
    const torsoHeight = Math.max(40, Math.abs(hipCy - shoulderCy));

    const scaledWidth = shoulderWidth * 1.25 * (garmentAdjust.scale / 100);
    const scaledHeight = torsoHeight * 1.95 * (garmentAdjust.scale / 100);

    const angle =
      (Math.atan2(rightShoulder.y - leftShoulder.y, rightShoulder.x - leftShoulder.x) * 180) /
      Math.PI;

    const leftPx = shoulderCx - scaledWidth / 2 + (garmentAdjust.offsetX / 100) * srcW;
    const topPx = shoulderCy - scaledHeight * 0.16 + (garmentAdjust.offsetY / 100) * srcH;

    const toPct = (value, total) => (value / total) * 100;

    return {
      left: Math.max(0, Math.min(100, toPct(leftPx, srcW))),
      top: Math.max(0, Math.min(100, toPct(topPx, srcH))),
      width: Math.max(10, Math.min(100, toPct(scaledWidth, srcW))),
      height: Math.max(10, Math.min(120, toPct(scaledHeight, srcH))),
      angle,
      anchors: {
        leftShoulder,
        rightShoulder,
        leftHip,
        rightHip,
        srcW,
        srcH,
      },
    };
  };

  const traceSegments = (anchors) => {
    if (!anchors) return [];
    const { leftShoulder, rightShoulder, leftHip, rightHip, srcW, srcH } = anchors;
    const toPct = (point) => ({
      x: (point.x / srcW) * 100,
      y: (point.y / srcH) * 100,
    });
    const ls = toPct(leftShoulder);
    const rs = toPct(rightShoulder);
    const lh = toPct(leftHip);
    const rh = toPct(rightHip);

    return [
      [ls, rs],
      [ls, lh],
      [rs, rh],
      [lh, rh],
    ];
  };

  const renderPoseOverlayPreview = () => {
    if (!userImage) return null;
    const box = getOverlayBox();

    return (
      <FittingPreviewFrame>
        <FittingImage src={userImage} alt="User preview" />
        {garmentImage && (
          <GarmentOverlay
            src={garmentImage}
            alt="Garment overlay"
            $left={box.left}
            $top={box.top}
            $width={box.width}
            $height={box.height}
            $angle={box.angle}
          />
        )}
        {box.anchors && (
          <PoseTraceSvg viewBox="0 0 100 100" preserveAspectRatio="none">
            {traceSegments(box.anchors).map((segment, idx) => (
              <line
                key={`trace-${idx}`}
                x1={segment[0].x}
                y1={segment[0].y}
                x2={segment[1].x}
                y2={segment[1].y}
                stroke="rgba(23, 80, 192, 0.7)"
                strokeWidth="0.8"
              />
            ))}
            {traceSegments(box.anchors)
              .flat()
              .map((point, idx) => (
                <circle
                  key={`pt-${idx}`}
                  cx={point.x}
                  cy={point.y}
                  r="0.9"
                  fill="rgba(234, 88, 12, 0.9)"
                />
              ))}
          </PoseTraceSvg>
        )}
      </FittingPreviewFrame>
    );
  };

  const loadImage = (src) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });

  const preprocessGarmentImage = (sourceImg) => {
    const c = document.createElement('canvas');
    c.width = sourceImg.naturalWidth || sourceImg.width;
    c.height = sourceImg.naturalHeight || sourceImg.height;
    const cctx = c.getContext('2d');
    cctx.drawImage(sourceImg, 0, 0, c.width, c.height);

    const frame = cctx.getImageData(0, 0, c.width, c.height);
    const px = frame.data;

    for (let i = 0; i < px.length; i += 4) {
      const r = px[i];
      const g = px[i + 1];
      const b = px[i + 2];
      const nearWhite = r > 235 && g > 235 && b > 235;
      const nearGray = Math.abs(r - g) < 8 && Math.abs(g - b) < 8 && r > 215;
      if (nearWhite || nearGray) {
        px[i + 3] = 0;
      }
    }

    cctx.putImageData(frame, 0, 0);
    return c;
  };

  const createPosePreview = async () => {
    if (!userImage || !garmentImage) {
      dispatch(
        openSnackbar({
          message: 'Upload both user and garment images first',
          severity: 'error',
        })
      );
      return;
    }

    setIsTryingOn(true);
    try {
      const base = await loadImage(userImage);
      const cloth = await loadImage(garmentImage);
      const clothCutout = preprocessGarmentImage(cloth);
      const canvas = document.createElement('canvas');
      canvas.width = base.naturalWidth || base.width;
      canvas.height = base.naturalHeight || base.height;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(base, 0, 0, canvas.width, canvas.height);

      const box = getOverlayBox();
      const x = (box.left / 100) * canvas.width;
      const y = (box.top / 100) * canvas.height;
      const w = (box.width / 100) * canvas.width;
      const h = (box.height / 100) * canvas.height;
      const angleRad = ((box.angle || 0) * Math.PI) / 180;

      const anchors = box.anchors;
      if (anchors) {
        const polygon = [
          [anchors.leftShoulder.x, anchors.leftShoulder.y],
          [anchors.rightShoulder.x, anchors.rightShoulder.y],
          [anchors.rightHip.x, anchors.rightHip.y],
          [anchors.leftHip.x, anchors.leftHip.y],
        ];

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(polygon[0][0], polygon[0][1]);
        for (let i = 1; i < polygon.length; i += 1) {
          ctx.lineTo(polygon[i][0], polygon[i][1]);
        }
        ctx.closePath();
        ctx.clip();
      }

      ctx.save();
      const cx = x + w / 2;
      const cy = y + h / 2;
      ctx.translate(cx, cy);
      ctx.rotate(angleRad);
      ctx.globalAlpha = 0.94;
      ctx.drawImage(clothCutout, -w / 2, -h / 2, w, h);
      ctx.restore();

      ctx.globalAlpha = 1;
      if (anchors) {
        ctx.restore();
      }

      setFinalTryOn(canvas.toDataURL('image/png'));
      dispatch(
        openSnackbar({
          message: 'Pose-fitted preview generated',
          severity: 'success',
        })
      );
    } catch (error) {
      dispatch(
        openSnackbar({
          message: 'Failed to generate pose preview',
          severity: 'error',
        })
      );
    } finally {
      setIsTryingOn(false);
    }
  };

  const classifyGarment = async (imageB64) => {
    setIsClassifying(true);
    try {
      const response = await predictAll(imageB64);
      setMlPrediction(response.data);
      dispatch(
        openSnackbar({
          message: 'Garment classified with ML models!',
          severity: 'success',
        })
      );
    } catch (err) {
      dispatch(
        openSnackbar({
          message:
            err?.response?.data?.error ||
            err?.message ||
            'Garment classification failed',
          severity: 'error',
        })
      );
    } finally {
      setIsClassifying(false);
    }
  };

  const detectPoseOnImage = async (imageB64) => {
    setIsDetectingPose(true);
    try {
      const response = await detectPose(imageB64);
      setPoseResult(response.data);
      await analyzeAppearance(imageB64, response.data);
      dispatch(
        openSnackbar({
          message: 'Pose landmarks detected successfully!',
          severity: 'success',
        })
      );
    } catch (err) {
      setPoseResult(null);
      dispatch(
        openSnackbar({
          message:
            err?.response?.data?.error ||
            err?.message ||
            'Pose detection failed',
          severity: 'error',
        })
      );
    } finally {
      setIsDetectingPose(false);
    }
  };

  // eslint-disable-next-line no-unused-vars
  const simulateGeneration = async () => {
    if (!designPrompt.trim()) {
      dispatch(
        openSnackbar({
          message: 'Please enter a design description',
          severity: 'error',
        })
      );
      return;
    }

    setIsGenerating(true);




    const token = localStorage.getItem('krist-app-token');

    try {
      const response = await generateDesign(token, {
        designPrompt,
        garmentType,
      });

      setGeneratedDesign(response.data.design);
      setFinalTryOn(null);

      dispatch(
        openSnackbar({
          message: 'Design generated successfully!',
          severity: 'success',
        })
      );
    } catch (err) {
      dispatch(
        openSnackbar({
          message:
            err?.response?.data?.message ||
            err?.message ||
            'Design generation failed',
          severity: 'error',
        })
      );
    } finally {
      setIsGenerating(false);
    }
  };

  // eslint-disable-next-line no-unused-vars
  const simulateTryOn = async () => {
    if (!userImage) {
      dispatch(
        openSnackbar({
          message: 'Please upload your photo first',
          severity: 'error',
        })
      );
      return;
    }

    if (garmentImage) {
      await createPosePreview();
      return;
    }

    if (!generatedDesign) {
      dispatch(
        openSnackbar({
          message: 'Please generate a design or upload a garment image first',
          severity: 'error',
        })
      );
      return;
    }

    setIsTryingOn(true);

    // TODO: Replace with actual API call to your VTO Engine
    // Example:
    // const token = localStorage.getItem("krist-app-token");
    // await virtualTryOn(token, { userImage, designId: generatedDesign.id })
    const token = localStorage.getItem('krist-app-token');

    try {
      const response = await virtualTryOn(token, {
        userImage,
        designId: generatedDesign.id,
      });

      setFinalTryOn(response.data.vto_image_url);

      dispatch(
        openSnackbar({
          message: 'Virtual try-on complete!',
          severity: 'success',
        })
      );
    } catch (err) {
      dispatch(
        openSnackbar({
          message:
            err?.response?.data?.message ||
            err?.message ||
            'Virtual try-on failed',
          severity: 'error',
        })
      );
    } finally {
      setIsTryingOn(false);
    }
  };

  const handleDownload = () => {
    dispatch(
      openSnackbar({
        message: 'Download started!',
        severity: 'success',
      })
    );
    // TODO: Implement actual download logic
    // Example: Create a temporary link and trigger download
  };

  const resetAll = () => {
    setDesignPrompt('');
    setUserImage(null);
    setGarmentImage(null);
    setGeneratedDesign(null);
    setFinalTryOn(null);
    setPoseResult(null);
    setAppearanceReport(null);
    stopCamera();
    setGarmentAdjust({ scale: 100, offsetX: 0, offsetY: 0 });
    setActiveTab('fitting');
  };

  return (
    <Container>
      <HeroSection>
        <MainTitle>✨ StyleSync AI Co-Creation</MainTitle>
        <Subtitle>
          Transform historical fashion inspiration into personalized, try-on ready garments using AI
        </Subtitle>
      </HeroSection>

      <TabNav>
        <Tab active={activeTab === 'fitting'} onClick={() => setActiveTab('fitting')}>
          <TabIcon>👤</TabIcon>
          User Fitting
        </Tab>
        <Tab active={activeTab === 'realtimePose'} onClick={() => setActiveTab('realtimePose')}>
          <TabIcon>🔥</TabIcon>
          Realtime Pose
        </Tab>
      </TabNav>

      <ContentGrid>
        {activeTab === 'fitting' && (
          <>
            {/* Input Panel */}
            <Panel>
              <PanelTitle>
                <Icon>📸</Icon>
                User Fitting
          </PanelTitle>

          <FormGroup>
            {!userImage ? (
              <>
                <UploadArea onClick={() => fileInputRef.current?.click()}>
                  <UploadIcon>📤</UploadIcon>
                  <UploadText>Upload Your Photo</UploadText>
                  <UploadSubtext>
                    Frontal view recommended for best results
                  </UploadSubtext>
                </UploadArea>
                <UploadActions>
                  <Button text="Enable Camera" outlined onClick={startCamera} />
                </UploadActions>
                {cameraEnabled && (
                  <CameraFrame>
                    <CameraFeed ref={videoRef} autoPlay playsInline muted />
                    <UploadActions>
                      <Button text="Capture for SS-VTO" onClick={captureFromCamera} />
                      <Button text="Stop Camera" outlined onClick={stopCamera} />
                    </UploadActions>
                  </CameraFrame>
                )}
              </>
            ) : (
              <ResultContainer>
                {renderPoseOverlayPreview()}
                <ActionsRow>
                  <Button
                    text="Change Photo"
                    onClick={() => {
                      setUserImage(null);
                      setAppearanceReport(null);
                    }}
                    outlined
                  />
                  <Button
                    text={garmentImage ? 'Change Garment' : 'Upload Garment'}
                    onClick={() => garmentInputRef.current?.click()}
                    outlined
                  />
                </ActionsRow>

                {garmentImage && (
                  <SliderGrid>
                    <SliderRow>
                      <span>Scale</span>
                      <SmallRange
                        type="range"
                        min="70"
                        max="150"
                        value={garmentAdjust.scale}
                        onChange={(e) =>
                          setGarmentAdjust((prev) => ({
                            ...prev,
                            scale: Number(e.target.value),
                          }))
                        }
                      />
                      <span>{garmentAdjust.scale}%</span>
                    </SliderRow>
                    <SliderRow>
                      <span>X Shift</span>
                      <SmallRange
                        type="range"
                        min="-20"
                        max="20"
                        value={garmentAdjust.offsetX}
                        onChange={(e) =>
                          setGarmentAdjust((prev) => ({
                            ...prev,
                            offsetX: Number(e.target.value),
                          }))
                        }
                      />
                      <span>{garmentAdjust.offsetX}</span>
                    </SliderRow>
                    <SliderRow>
                      <span>Y Shift</span>
                      <SmallRange
                        type="range"
                        min="-20"
                        max="20"
                        value={garmentAdjust.offsetY}
                        onChange={(e) =>
                          setGarmentAdjust((prev) => ({
                            ...prev,
                            offsetY: Number(e.target.value),
                          }))
                        }
                      />
                      <span>{garmentAdjust.offsetY}</span>
                    </SliderRow>
                  </SliderGrid>
                )}
                {poseResult?.landmarks?.length > 0 && (
                  <TraceInfo>
                    Pose traced with {poseResult.landmarks.length} landmarks for fitting guidance.
                  </TraceInfo>
                )}
              </ResultContainer>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: 'none' }}
            />
            <input
              ref={garmentInputRef}
              type="file"
              accept="image/*"
              onChange={handleGarmentUpload}
              style={{ display: 'none' }}
            />
          </FormGroup>

          {userImage && (
            <Button
              text="🔍 Enhanced Analysis"
              onClick={() => detectPoseOnImage(userImage)}
              outlined
              style={{ marginTop: '12px' }}
            />
          )}

          {userImage && mlPrediction && (
            <MLPredictionCard>
              <MLPredictionTitle>📊 ML Garment Classification</MLPredictionTitle>
              {mlPrediction.simple && !mlPrediction.simple.error && (
                <MLModelResult>
                  <MLModelName>Simple Model (Logistic Regression)</MLModelName>
                  <MLGarmentType>
                    {mlPrediction.simple.result.class_name}
                  </MLGarmentType>
                  <MLConfidence>
                    Confidence: <strong>{(mlPrediction.simple.result.confidence * 100).toFixed(1)}%</strong>
                  </MLConfidence>
                </MLModelResult>
              )}
              {mlPrediction.fnn && !mlPrediction.fnn.error && (
                <MLModelResult>
                  <MLModelName>FNN Model (Feed-Forward Network)</MLModelName>
                  <MLGarmentType>
                    {mlPrediction.fnn.result.class_name}
                  </MLGarmentType>
                  <MLConfidence>
                    Confidence: <strong>{(mlPrediction.fnn.result.confidence * 100).toFixed(1)}%</strong>
                  </MLConfidence>
                </MLModelResult>
              )}
              {mlPrediction.cnn && !mlPrediction.cnn.error && (
                <MLModelResult>
                  <MLModelName>CNN Model (Convolutional Network)</MLModelName>
                  <MLGarmentType>
                    {mlPrediction.cnn.result.class_name}
                  </MLGarmentType>
                  <MLConfidence>
                    Confidence: <strong>{(mlPrediction.cnn.result.confidence * 100).toFixed(1)}%</strong>
                  </MLConfidence>
                </MLModelResult>
              )}
            </MLPredictionCard>
          )}

          {userImage && (
            <PoseCard>
              <MLPredictionTitle>🧍 Pose Detection (PyTorch Framework)</MLPredictionTitle>
              {isDetectingPose ? (
                <MLConfidence>Detecting pose landmarks...</MLConfidence>
              ) : poseResult ? (
                <>
                  <MLConfidence>
                    Backend: <strong>{poseResult.backend}</strong>
                  </MLConfidence>
                  <MLConfidence>
                    Landmarks: <strong>{poseResult.landmarks?.length || 0}</strong>
                  </MLConfidence>
                      {(poseResult.landmarks || []).slice(0, 5).map((point) => (
                        <PosePoint key={`${point.name}-${point.x}-${point.y}`}>
                          {point.name}: ({point.x}, {point.y}) conf {point.confidence}
                        </PosePoint>
                      ))}
                    </>
                  ) : (
                    <MLConfidence>Pose detection output will appear here after upload.</MLConfidence>
                  )}
                </PoseCard>
              )}

              {userImage && appearanceReport && (
                <AppearanceCard>
                  <MLPredictionTitle>🧠 Enhanced SS-VTO Analysis</MLPredictionTitle>
                  <MLConfidence>
                    Face detected: <strong>{appearanceReport.faceDetected ? 'Yes' : 'No'}</strong>
                  </MLConfidence>
                  <MLConfidence>
                    Shoulder trace: <strong>{appearanceReport.shoulderTrace ? 'Yes' : 'No'}</strong>
                  </MLConfidence>
                  <MLConfidence>
                    Skin tone: <strong>{appearanceReport.skinTone}</strong>
                  </MLConfidence>
                  <MLConfidence>
                    Hair color: <strong>{appearanceReport.hairColor}</strong>
                  </MLConfidence>
                  <MLConfidence>
                    Beard detected: <strong>{appearanceReport.beardDetected ? 'Yes' : 'No'}</strong>
                  </MLConfidence>
                  <MLConfidence>
                    Face shape: <strong>{appearanceReport.faceShape}</strong>
                  </MLConfidence>
                  <MLConfidence>
                    Eye color: <strong>{appearanceReport.eyeColor}</strong>
                  </MLConfidence>
                  <MLConfidence>
                    Lighting: <strong>{appearanceReport.lighting}</strong> (brightness: {appearanceReport.brightness})
                  </MLConfidence>
                  <MLConfidence>
                    Analysis confidence: <strong>{(appearanceReport.confidence * 100).toFixed(1)}%</strong>
                  </MLConfidence>
                </AppearanceCard>
              )}
        </Panel>

        {/* Output Panel */}
        <Panel>
          <PanelTitle>
            <Icon>✨</Icon>
            Results
          </PanelTitle>

          {finalTryOn ? (
            <ResultContainer>
              <ImageWrapper>
                <PreviewImage src={finalTryOn} alt="Try-On Result" />
                <StatusBadge>✓ Try-On Complete</StatusBadge>
              </ImageWrapper>
              <ButtonGroup>
                <Button text="Download" onClick={handleDownload} />
                <Button text="Share" outlined />
              </ButtonGroup>
              <Button
                text="Start New Design"
                onClick={resetAll}
                outlined
              />
            </ResultContainer>
          ) : generatedDesign ? (
            <ResultContainer>
              <PreviewImage src={generatedDesign.url} alt="Generated Design" />
              <MetadataCard>
                <MetadataTitle>Design Metadata</MetadataTitle>
                <MetadataItem>
                  <strong>Style:</strong> {generatedDesign.metadata.style}
                </MetadataItem>
                <MetadataItem>
                  <strong>Colors:</strong>{' '}
                  {generatedDesign.metadata.colors.join(', ')}
                </MetadataItem>
                <MetadataItem>
                  <strong>Pattern:</strong> {generatedDesign.metadata.pattern}
                </MetadataItem>
                <MetadataItem>
                  <strong>Type:</strong> {generatedDesign.metadata.garmentType}
                </MetadataItem>
              </MetadataCard>
              <UploadSubtext style={{ textAlign: 'center' }}>
                → Upload your photo in the "User Fitting" tab to try it on
              </UploadSubtext>
            </ResultContainer>
          ) : (
            <EmptyState>
              <EmptyIcon>✨</EmptyIcon>
              <UploadText>Your generated design will appear here</UploadText>
              <UploadSubtext>Start by entering a style description</UploadSubtext>
            </EmptyState>
          )}
        </Panel>
          </>
        )}

        {activeTab === 'realtimePose' && (
          <>
            {/* Real-time Pose Detection Panel */}
            <Panel>
              <PanelTitle>
                <Icon>🔥</Icon>
                MoveNet Real-time Pose Detection
              </PanelTitle>

              <FormGroup>
                {!enableRealtimePose ? (
                  <>
                    <UploadText style={{ marginBottom: '16px', textAlign: 'center' }}>
                      ✨ Live pose tracking with MoveNet Thunder
                    </UploadText>
                    <UploadSubtext style={{ marginBottom: '16px', textAlign: 'center' }}>
                      Detects 17 keypoints in real-time with anti-jitter smoothing
                    </UploadSubtext>
                    <Button
                      text={isModelLoaded ? 'Start Pose Detection 🔥' : 'Loading Model...'}
                      onClick={startRealtimePoseDetection}
                      disabled={!isModelLoaded}
                      style={{ width: '100%', marginBottom: '12px' }}
                    />
                    {poseError && (
                      <PoseStats style={{ color: '#ef4444', borderColor: '#fca5a5' }}>
                        ⚠️ {poseError?.message || String(poseError)}
                      </PoseStats>
                    )}
                  </>
                ) : (
                  <>
                    <PoseDetectionContainer>
                      <video
                        ref={poseVideoRef}
                        style={{ display: 'none' }}
                        autoPlay
                        playsInline
                        muted
                      />
                      <PoseCanvas ref={poseCanvasRef} />
                      <PoseOverlay>
                        {pose && pose.length > 0 ? '🔴 LIVE' : '⏸ PAUSED'}
                      </PoseOverlay>
                    </PoseDetectionContainer>

                    <PoseStats>
                      <strong>Detected Keypoints:</strong> {pose?.length || 0}/17<br />
                      <strong>Status:</strong> {pose && pose.length > 0 ? '🟢 Detecting' : '⏳ Waiting'}<br />
                      <strong>Model:</strong> PoseNet ResNet50 (ml5.js)
                    </PoseStats>

                    <Button
                      text="Stop Pose Detection"
                      onClick={stopRealtimePoseDetection}
                      outlined
                      style={{ width: '100%' }}
                    />
                  </>
                )}
              </FormGroup>
            </Panel>

            {/* Keypoints Info Panel */}
            <Panel>
              <PanelTitle>
                <Icon>📊</Icon>
                Keypoint Data
              </PanelTitle>

              {pose && pose.length > 0 ? (
                <ResultContainer>
                  <PoseStats>
                    <strong>Detected Keypoints ({pose?.length || 0}):</strong>
                    <div style={{ marginTop: '12px', fontSize: '12px' }}>
                      {pose?.map((kp, idx) => (
                        <div key={idx} style={{ marginBottom: '6px', paddingBottom: '6px', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
                          <strong>KP {idx}:</strong> x={kp.x?.toFixed(1)}, y={kp.y?.toFixed(1)}, score={kp.score?.toFixed(3)}
                        </div>
                      ))}
                    </div>
                  </PoseStats>
                  <MetadataCard>
                    <MetadataTitle>🎯 Keypoint Names</MetadataTitle>
                    <MetadataItem>
                      0: Nose | 1: L Eye | 2: R Eye | 3: L Ear | 4: R Ear<br />
                      5: L Shoulder | 6: R Shoulder | 7: L Elbow | 8: R Elbow<br />
                      9: L Wrist | 10: R Wrist | 11: L Hip | 12: R Hip<br />
                      13: L Knee | 14: R Knee | 15: L Ankle | 16: R Ankle
                    </MetadataItem>
                  </MetadataCard>
                </ResultContainer>
              ) : (
                <EmptyState>
                  <EmptyIcon>📍</EmptyIcon>
                  <UploadText>No keypoints detected yet</UploadText>
                  <UploadSubtext>Start pose detection to see keypoint data</UploadSubtext>
                </EmptyState>
              )}
            </Panel>
          </>
        )}
      </ContentGrid>

      {/* Pipeline Info */}
      <PipelineInfo>
        <PipelineTitle>
          <Icon>→</Icon>
          Integrated Pipeline: Idea → Design → Fit → Production-Ready
        </PipelineTitle>
        <PipelineGrid>
          <PipelineStep>
            <StepTitle>1. Advanced Human Detection</StepTitle>
            <StepDescription>
              Multi-feature analysis: face detection, shoulder tracing, skin tone classification,
              hair color detection, lighting assessment, and pose estimation with 17+ keypoints.
            </StepDescription>
          </PipelineStep>
          <PipelineStep>
            <StepTitle>2. Intelligent Garment Fitting</StepTitle>
            <StepDescription>
              Pose-aware warping using shoulder and hip landmarks for realistic garment placement
              with adjustable scaling and positioning controls.
            </StepDescription>
          </PipelineStep>
          <PipelineStep>
            <StepTitle>3. Enhanced VTO Output</StepTitle>
            <StepDescription>
              Production-ready virtual try-on with seamless blending, arm preservation,
              and detailed appearance metadata for manufacturing.
            </StepDescription>
          </PipelineStep>
        </PipelineGrid>
      </PipelineInfo>
    </Container>
  );
};

export default StyleSync;





























// import React, { useState, useRef, useEffect } from 'react';
// import { Camera, Upload, RefreshCw, Palette, Shirt, Glasses, Sparkles, User, Zap } from 'lucide-react';

// const VirtualTryOn = () => {
//   const [currentMode, setCurrentMode] = useState('clothing');
//   const [cameraActive, setCameraActive] = useState(false);
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [userAnalysis, setUserAnalysis] = useState(null);
//   const [isAnalyzing, setIsAnalyzing] = useState(false);
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);

//   const modes = {
//     clothing: { icon: Shirt, label: 'Clothing', color: 'blue' },
//     accessories: { icon: Sparkles, label: 'Accessories', color: 'purple' },
//     eyewear: { icon: Glasses, label: 'Eyewear', color: 'green' },
//     makeup: { icon: Palette, label: 'Makeup', color: 'pink' }
//   };

//   const sampleItems = {
//     clothing: [
//       { id: 1, name: 'Summer Dress', color: '#FF6B6B', type: 'dress', price: '$89' },
//       { id: 2, name: 'Casual Blazer', color: '#4ECDC4', type: 'blazer', price: '$129' },
//       { id: 3, name: 'Denim Jacket', color: '#45B7D1', type: 'jacket', price: '$79' }
//     ],
//     accessories: [
//       { id: 4, name: 'Gold Necklace', color: '#FFD93D', type: 'necklace', price: '$199' },
//       { id: 5, name: 'Leather Handbag', color: '#8B4513', type: 'bag', price: '$249' },
//       { id: 6, name: 'Silver Watch', color: '#C0C0C0', type: 'watch', price: '$159' }
//     ],
//     eyewear: [
//       { id: 7, name: 'Classic Aviators', color: '#000000', type: 'sunglasses', price: '$149' },
//       { id: 8, name: 'Round Glasses', color: '#8B4513', type: 'prescription', price: '$89' },
//       { id: 9, name: 'Cat Eye Frames', color: '#FF1493', type: 'fashion', price: '$119' }
//     ],
//     makeup: [
//       { id: 10, name: 'Red Lipstick', color: '#DC143C', type: 'lips', price: '$29' },
//       { id: 11, name: 'Smokey Eyeshadow', color: '#696969', type: 'eyes', price: '$39' },
//       { id: 12, name: 'Natural Blush', color: '#FFB6C1', type: 'cheeks', price: '$24' }
//     ]
//   };

//   const startCamera = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ 
//         video: { facingMode: 'user', width: 640, height: 480 }
//       });
//       if (videoRef.current) {
//         videoRef.current.srcObject = stream;
//         setCameraActive(true);
//       }
//     } catch (error) {
//       console.error('Camera access denied:', error);
//       alert('Camera access is required for virtual try-on feature');
//     }
//   };

//   const stopCamera = () => {
//     if (videoRef.current && videoRef.current.srcObject) {
//       const tracks = videoRef.current.srcObject.getTracks();
//       tracks.forEach(track => track.stop());
//     }
//     setCameraActive(false);
//   };

//   const analyzeUser = async () => {
//     setIsAnalyzing(true);
//     // Simulate AI analysis
//     setTimeout(() => {
//       const mockAnalysis = {
//         skinTone: 'Medium-Warm',
//         faceShape: 'Oval',
//         bodyType: 'Hourglass',
//         colorPalette: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'],
//         recommendations: {
//           clothing: 'V-neck styles complement your face shape',
//           accessories: 'Gold tones match your warm skin undertones',
//           eyewear: 'Round or oval frames suit your face best',
//           makeup: 'Warm coral and peach tones enhance your natural glow'
//         }
//       };
//       setUserAnalysis(mockAnalysis);
//       setIsAnalyzing(false);
//     }, 2000);
//   };

//   const selectItem = (item) => {
//     setSelectedItem(item);
//     // Here you would apply AR overlay logic
//   };

//   const getRecommendedItems = () => {
//     if (!userAnalysis) return sampleItems[currentMode];
    
//     // Filter items based on user analysis (simplified logic)
//     return sampleItems[currentMode].filter(item => {
//       return userAnalysis.colorPalette.some(color => 
//         Math.abs(parseInt(color.slice(1), 16) - parseInt(item.color.slice(1), 16)) < 1000000
//       );
//     });
//   };

//   return (
//     <div className="max-w-6xl mx-auto p-6 bg-gradient-to-br from-purple-50 to-pink-50 min-h-screen">
//       <div className="text-center mb-8">
//         <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
//           <Zap className="text-purple-600" />
//           Style Sync Virtual Try-On
//         </h1>
//         <p className="text-gray-600">AI-powered virtual styling tailored to you</p>
//       </div>

//       {/* Mode Selection */}
//       <div className="flex justify-center mb-8">
//         <div className="bg-white rounded-xl shadow-lg p-2 flex gap-2">
//           {Object.entries(modes).map(([key, mode]) => {
//             const Icon = mode.icon;
//             return (
//               <button
//                 key={key}
//                 onClick={() => setCurrentMode(key)}
//                 className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
//                   currentMode === key
//                     ? `bg-${mode.color}-500 text-white shadow-lg`
//                     : 'text-gray-600 hover:bg-gray-100'
//                 }`}
//               >
//                 <Icon size={20} />
//                 {mode.label}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
//         {/* Camera Feed */}
//         <div className="lg:col-span-2">
//           <div className="bg-white rounded-xl shadow-lg overflow-hidden">
//             <div className="p-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
//               <h3 className="text-xl font-semibold flex items-center gap-2">
//                 <Camera size={24} />
//                 Virtual Mirror
//               </h3>
//             </div>
            
//             <div className="relative">
//               {!cameraActive ? (
//                 <div className="aspect-video bg-gray-100 flex items-center justify-center">
//                   <div className="text-center">
//                     <Camera size={64} className="mx-auto mb-4 text-gray-400" />
//                     <button
//                       onClick={startCamera}
//                       className="bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-colors"
//                     >
//                       Start Virtual Try-On
//                     </button>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="relative">
//                   <video
//                     ref={videoRef}
//                     autoPlay
//                     playsInline
//                     className="w-full aspect-video object-cover"
//                   />
//                   <canvas
//                     ref={canvasRef}
//                     className="absolute inset-0 w-full h-full pointer-events-none"
//                   />
                  
//                   {/* AR Overlay for selected item */}
//                   {selectedItem && (
//                     <div className="absolute top-4 left-4 bg-black bg-opacity-75 text-white p-3 rounded-lg">
//                       <p className="font-medium">{selectedItem.name}</p>
//                       <p className="text-sm opacity-90">{selectedItem.price}</p>
//                     </div>
//                   )}
                  
//                   {/* Controls */}
//                   <div className="absolute bottom-4 left-4 flex gap-2">
//                     <button
//                       onClick={stopCamera}
//                       className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition-colors"
//                     >
//                       <Camera size={20} />
//                     </button>
//                     <button
//                       onClick={analyzeUser}
//                       disabled={isAnalyzing}
//                       className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50"
//                     >
//                       {isAnalyzing ? <RefreshCw size={20} className="animate-spin" /> : <User size={20} />}
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Sidebar */}
//         <div className="space-y-6">
          
//           {/* User Analysis */}
//           {userAnalysis && (
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h3 className="text-lg font-semibold mb-4 text-gray-800">Your Style Profile</h3>
//               <div className="space-y-3">
//                 <div>
//                   <span className="font-medium text-gray-600">Skin Tone:</span>
//                   <span className="ml-2 text-gray-800">{userAnalysis.skinTone}</span>
//                 </div>
//                 <div>
//                   <span className="font-medium text-gray-600">Face Shape:</span>
//                   <span className="ml-2 text-gray-800">{userAnalysis.faceShape}</span>
//                 </div>
//                 <div>
//                   <span className="font-medium text-gray-600">Your Colors:</span>
//                   <div className="flex gap-2 mt-1">
//                     {userAnalysis.colorPalette.map((color, i) => (
//                       <div
//                         key={i}
//                         className="w-6 h-6 rounded-full border-2 border-gray-300"
//                         style={{ backgroundColor: color }}
//                       />
//                     ))}
//                   </div>
//                 </div>
//                 <div className="mt-4 p-3 bg-purple-50 rounded-lg">
//                   <p className="text-sm text-purple-800">
//                     <strong>Tip:</strong> {userAnalysis.recommendations[currentMode]}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Product Selection */}
//           <div className="bg-white rounded-xl shadow-lg p-6">
//             <h3 className="text-lg font-semibold mb-4 text-gray-800">
//               {userAnalysis ? 'Recommended for You' : `${modes[currentMode].label} Collection`}
//             </h3>
//             <div className="grid grid-cols-1 gap-3">
//               {(userAnalysis ? getRecommendedItems() : sampleItems[currentMode]).map(item => (
//                 <div
//                   key={item.id}
//                   onClick={() => selectItem(item)}
//                   className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
//                     selectedItem?.id === item.id
//                       ? 'border-purple-500 bg-purple-50'
//                       : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
//                   }`}
//                 >
//                   <div className="flex items-center gap-3">
//                     <div
//                       className="w-12 h-12 rounded-lg border"
//                       style={{ backgroundColor: item.color }}
//                     />
//                     <div className="flex-1">
//                       <h4 className="font-medium text-gray-800">{item.name}</h4>
//                       <p className="text-sm text-gray-600">{item.type}</p>
//                       <p className="text-purple-600 font-semibold">{item.price}</p>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VirtualTryOn;