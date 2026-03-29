# Quick Start Guide: MoveNet Pose Detection

## ⚡ Get Running in 3 Steps

### Step 1: Install Dependencies
```bash
cd client
npm install
```

### Step 2: Start React App
```bash
npm start
```

### Step 3: Use Pose Detection

1. Open http://localhost:3000/stylesync
2. Click **"Realtime Pose 🔥"** tab
3. Click **"Start Pose Detection 🔥"** button
4. Grant camera permission
5. Watch live skeleton detection! 

---

## 📊 What You'll See

**Live Canvas:**
- Real-time skeleton overlay (17 keypoints)
- Green circles = detected joints
- Light blue lines = body connections
- Green "🔴 LIVE" badge = actively detecting

**Keypoint Data (Right Panel):**
- All 17 keypoints with coordinates
- Confidence scores (0-1.0)
- Real-time updates

---

## 🔥 Features

✅ **Real-time** - 30+ FPS skeleton detection
✅ **Smooth** - Anti-jitter filtering
✅ **Accurate** - MoveNet Thunder model
✅ **Local** - Runs in browser (no API calls)
✅ **Fast** - GPU acceleration via WebGL

---

## 📁 New Files

1. **`client/src/hooks/usePoseDetection.js`** - Core hook with pose detection logic
2. **`POSE_DETECTION_INTEGRATION.md`** - Complete documentation

---

## 📱 Browser Requirements

- ✅ Chrome/Edge 85+
- ✅ Firefox 78+
- ✅ Safari 14.1+
- ✅ Camera permission
- ✅ WebGL support

Check webgl support: https://get.webgl.org/

---

## 🎯 Next Steps

### Option 1: Use for Virtual Try-On
The pose keypoints automatically integrate with garment fitting in the "User Fitting" tab.

### Option 2: Export Keypoint Data
```javascript
// Add this to capture keypoints
const { keypoints } = usePoseDetection(...);
console.log(keypoints); // Array of 17 keypoints with scores
```

### Option 3: Gesture Recognition
Build custom pose classifiers using the keypoint data.

---

## ❓ Troubleshooting

**"Camera not working?"**
- Check permissions: Settings > Privacy > Camera
- Try HTTPS or localhost only

**"Model not loading?"**
- Wait 10-30 seconds (first load is slow)
- Check WebGL: https://get.webgl.org/
- Open DevTools (F12) to see errors

**"Detection is jittery?"**
- Improve lighting
- Use frontal camera view
- Increase smoothing alpha in hook

---

## 📚 Learn More

Full documentation: See `POSE_DETECTION_INTEGRATION.md`

Keypoint mapping (0-16):
```
Nose(0) | Eyes(1,2) | Ears(3,4)
Shoulders(5,6) | Elbows(7,8) | Wrists(9,10)
Hips(11,12) | Knees(13,14) | Ankles(15,16)
```

---

Enjoy! 🔥✨
