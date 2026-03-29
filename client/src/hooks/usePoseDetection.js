import { useEffect, useState, useRef } from 'react';

/**
 * Custom React Hook for Pose Detection using ml5.js
 * Handles camera setup, model loading, and real-time pose estimation
 */
export const usePoseDetection = (videoRef, canvasRef) => {
  const [pose, setPose] = useState(null);
  const [poseError, setPoseError] = useState(null); // ✅ Proper error state
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const detectorRef = useRef(null);
  const prevKeypointsRef = useRef([]);
  const animationFrameRef = useRef(null);

  // 🔥 Smoothing Function (anti-jitter)
  const smoothKeypoints = (prev, curr, alpha = 0.7) => {
    if (!prev.length) return curr;

    return curr.map((kp, i) => {
      if (!prev[i]) return kp;

      return {
        ...kp,
        x: alpha * kp.x + (1 - alpha) * prev[i].x,
        y: alpha * kp.y + (1 - alpha) * prev[i].y
      };
    });
  };

  // 🔥 Draw Keypoints on Canvas
  const drawKeypoints = (ctx, keypointsList) => {
    keypointsList.forEach((kp) => {
      if (kp.score > 0.2) {
        ctx.beginPath();
        ctx.arc(kp.position?.x || kp.x, kp.position?.y || kp.y, 5, 0, 2 * Math.PI);
        ctx.fillStyle = '#00ffcc';
        ctx.fill();
        ctx.strokeStyle = '#00aa99';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    });
  };

  // 🔥 Draw Skeleton Connections
  const drawSkeleton = (ctx, keypointsList) => {
    const adjacentKeyPoints = [
      ['nose', 'left_eye'],
      ['left_eye', 'left_ear'],
      ['nose', 'right_eye'],
      ['right_eye', 'right_ear'],
      ['nose', 'left_shoulder'],
      ['left_shoulder', 'left_elbow'],
      ['left_elbow', 'left_wrist'],
      ['left_shoulder', 'left_hip'],
      ['left_hip', 'left_knee'],
      ['left_knee', 'left_ankle'],
      ['nose', 'right_shoulder'],
      ['right_shoulder', 'right_elbow'],
      ['right_elbow', 'right_wrist'],
      ['right_shoulder', 'right_hip'],
      ['right_hip', 'right_knee'],
      ['right_knee', 'right_ankle']
    ];

    const keyPointsObj = {};
    keypointsList.forEach((kp) => {
      keyPointsObj[kp.name] = kp;
    });

    adjacentKeyPoints.forEach(([start, end]) => {
      const kp1 = keyPointsObj[start];
      const kp2 = keyPointsObj[end];

      if (kp1 && kp2 && kp1.score > 0.2 && kp2.score > 0.2) {
        const x1 = kp1.position?.x || kp1.x;
        const y1 = kp1.position?.y || kp1.y;
        const x2 = kp2.position?.x || kp2.x;
        const y2 = kp2.position?.y || kp2.y;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = '#00ffcc';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    });
  };

  useEffect(() => {
    let isMounted = true;
    const currentVideoRef = videoRef.current; // Capture ref for cleanup

    async function loadML5() {
      try {
        // Load ml5.js library dynamically
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/ml5@latest/dist/ml5.min.js';
        script.async = true;

        script.onload = async () => {
          try {
            if (!window.ml5) {
              throw new Error('ml5.js failed to load');
            }

            // Initialize PoseNet model
            if (!videoRef.current) {
              throw new Error('Video ref not available');
            }

            const poseNet = await window.ml5.poseNet(videoRef.current, {
              architecture: 'ResNet50'
            });

            detectorRef.current = poseNet;

            if (isMounted) {
              setIsModelLoaded(true);
              console.log('🔥 PoseNet Model Loaded Successfully');
            }

            // Start detection
            detect();
          } catch (err) {
            console.error('Model init error:', err);
            if (isMounted) {
              setPoseError(err); // ✅ SET ERROR
            }
          }
        };

        script.onerror = () => {
          const err = new Error('Failed to load ml5.js library');
          if (isMounted) {
            setPoseError(err); // ✅ HANDLE LOAD ERROR
          }
        };

        document.body.appendChild(script);
      } catch (err) {
        console.error('Script loading error:', err);
        if (isMounted) {
          setPoseError(err);
        }
      }
    }

    async function detect() {
      if (!videoRef.current || !detectorRef.current || !isMounted) return;

      try {
        const poses = await detectorRef.current.estimatePoses(videoRef.current);

        if (poses.length > 0 && isMounted) {
          let keypoints = poses[0].pose.keypoints;

          // 🔥 Apply smoothing
          keypoints = smoothKeypoints(prevKeypointsRef.current, keypoints);
          prevKeypointsRef.current = keypoints;

          // Draw on canvas if available
          if (canvasRef?.current) {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            const video = videoRef.current;

            canvas.width = video.videoWidth || 1280;
            canvas.height = video.videoHeight || 720;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw video mirrored
            ctx.save();
            ctx.scale(-1, 1);
            ctx.drawImage(video, -canvas.width, 0, canvas.width, canvas.height);
            ctx.restore();

            // Draw skeleton and keypoints
            drawSkeleton(ctx, keypoints);
            drawKeypoints(ctx, keypoints);
          }

          setPose(keypoints);
        }
      } catch (err) {
        console.error('Pose detection error:', err);
        if (isMounted) {
          setPoseError(err); // ✅ HANDLE RUNTIME ERROR
        }
      }

      if (isMounted) {
        animationFrameRef.current = requestAnimationFrame(detect);
      }
    }

    loadML5();

    return () => {
      isMounted = false;
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (currentVideoRef?.srcObject) {
        currentVideoRef.srcObject.getTracks().forEach((track) => track.stop());
      }
    };
  }, [videoRef, canvasRef]);

  const stopPoseDetection = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (videoRef.current?.srcObject) {
      videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
    }
  };

  return {
    pose,
    poseError, // ✅ NOW VALID - properly destructured
    isModelLoaded,
    stopPoseDetection,
    drawKeypoints,
    drawSkeleton
  };
};

