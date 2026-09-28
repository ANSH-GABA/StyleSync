# ✨ StyleSync — AI-Powered Virtual Fitting Room & Smart Fashion Platform

<div align="center">

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TensorFlow.js](https://img.shields.io/badge/TensorFlow.js-MoveNet%20Thunder-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)](https://www.tensorflow.org/js)
[![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Python](https://img.shields.io/badge/Python-Flask%20%2B%20PyTorch-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%208-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-ISC-blue?style=for-the-badge)](LICENSE)

<br/>

**Experience fashion before you buy.** StyleSync bridges cutting-edge Computer Vision, real-time pose tracking, and full-stack e-commerce into an intuitive virtual try-on fitting studio.

[Explore Features](#-core-features) • [Recruiter Quick Glance](#-recruiter-quick-glance-30-second-summary) • [System Architecture](#-system-architecture) • [Quick Start](#-getting-started) • [API Documentation](#-api-endpoints-reference)

</div>

---

## ⚡Quick Glance (30-Second Summary)

> **What is StyleSync?**  
> A production-grade, AI-powered e-commerce ecosystem that lets shoppers virtually try on apparel via live camera feed or static photo uploads using in-browser real-time skeletal pose estimation (MoveNet Thunder) and Python/Flask machine learning microservices.

### 🌟 Key Engineering & Architectural Highlights

| Highlight | Engineering Implementation | Business / User Value |
| :--- | :--- | :--- |
| **Edge AI / Real-Time CV** | MoveNet Thunder running on client via **TensorFlow.js & WebGL acceleration** | **30+ FPS** real-time tracking with zero server GPU cost and 100% client privacy. |
| **Anti-Jitter Filtering** | Exponential moving average smoothing algorithm ($\alpha = 0.7$) | Rock-steady 17-point skeletal landmark rendering without flickering or latency. |
| **Dual-Backend Microservices** | Node.js/Express for core business logic + Python/Flask for PyTorch & ML inference | Clear separation of concerns, high throughput, and independent scalability. |
| **Full E-Commerce Lifecycle** | Auth (JWT + bcrypt), product search/filtering, cart, wishlist, orders | Production-ready full-stack shopping platform with end-to-end user state persistence. |
| **Interactive Try-On Studio** | Dynamic garment overlay with scale, offset, rotation, and opacity controls | Personalized fitting experience reducing e-commerce product return rates. |

---

## 📸 Demo & UI Showcase

```
+-----------------------------------------------------------------------------------+
|  [ STYLESYNC AI VIRTUAL TRY-ON STUDIO ]                                          |
|                                                                                   |
|  +-----------------------------------+   +-------------------------------------+  |
|  |       LIVE POSE TRACKING (30 FPS) |   |    GARMENT FITTING & ML PREDICTIONS |  |
|  |                                   |   |                                     |  |
|  |      (o) Nose                     |   |   Detected Garment: Classic Blazer  |  |
|  |     / | \                         |   |   Confidence: 94.8% (CNN Model)     |  |
|  |   (o)-(o)-(o) Shoulders/Elbows    |   |                                     |  |
|  |      / \                          |   |   [ Sliders ]                           |  |
|  |    (o) (o) Hips                   |   |   Scale:   [====|======] 100%           |  |
|  |    |     |                        |   |   Offset-X: [===|=======] 0px            |  |
|  |   (o)   (o) Knees/Ankles          |   |   Offset-Y: [=====|=====] +12px         |  |
|  |                                   |   |                                     |  |
|  |   [🔴 LIVE] GPU WebGL Active      |   |   [ Add to Cart ] [ Save Favorite ] |  |
|  +-----------------------------------+   +-------------------------------------+  |
+-----------------------------------------------------------------------------------+
```

---

## 🚀 Core Features

### 👗 1. AI Virtual Try-On Studio (SS-VTO)
* **Real-Time Camera Fitting:** Shoppers can turn on their webcams and see apparel digitally projected onto their body contour.
* **Photo Upload Mode:** Upload any 2D portrait photo to preview outfits before checkout.
* **Granular Placement Controls:** Micro-adjust scale, horizontal/vertical translation, and rotation for perfect garment drape.
* **Instant Bridge from Catalog:** One-click *"Try in StyleSync"* directly from any product card or details page.

### 🎯 2. Client-Side Edge Pose Estimation (MoveNet Thunder)
* **17 Skeletal Landmarks:** Identifies facial keypoints, shoulders, elbows, wrists, hips, knees, and ankles.
* **WebGL Acceleration:** Offloads deep learning inference to the user's GPU using TensorFlow.js WebGL backend.
* **Zero Latency:** No streaming video to external servers — low latency and complete user privacy.
* **Anti-Jitter Algorithm:** Smooths coordinate trajectories across frames for stable garment pinning.

### 🧠 3. Python ML & PyTorch Microservice
* **Garment Classification Pipeline:** Classifies clothing items across multiple model architectures (Simple Baseline, FNN, and Deep CNN).
* **PyTorch & HRNet Checkpoint Loader:** Capable of loading and inspecting High-Resolution Network (HRNet) weights and TorchScript models for body keypoint extraction.
* **REST Inference Endpoints:** Provides synchronous single-model and multi-model consensus prediction APIs.

### 🛍️ 4. Full E-Commerce Platform
* **Rich Product Catalog:** Browse collections with multi-criteria filtering (Category, Price Range, Sizes, and Keyword Search).
* **State Management:** Powered by **Redux Toolkit** and **Redux Persist** for cart, favorite wishlist, and auth state.
* **Secure Authentication:** JWT token authentication with bcrypt password hashing and MongoDB session management.
* **Order Management & History:** Complete order placement, history tracking, and itemized receipts.
* **Modern Aesthetic:** Styled-Components design system with glassmorphism, responsive grids, and subtle micro-animations.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    subgraph Client["🖥️ React 18 Frontend (Port 3000)"]
        UI["StyleSync Web UI<br/>(Styled-Components / MUI)"]
        Redux["Redux Toolkit Store<br/>(Cart, Wishlist, User)"]
        TF["TensorFlow.js MoveNet Engine<br/>(WebGL In-Browser Pose)"]
        Cam["Webcam / Image Capture"]
        
        Cam --> TF
        TF --> UI
        UI <--> Redux
    end

    subgraph NodeServer["⚡ Node.js / Express API (Port 5001)"]
        AuthRoute["/api/auth (JWT, Bcrypt)"]
        UserRoute["/api/user (Cart, Favorites, Orders)"]
        ProdRoute["/api/products (Catalog, Filtering, Search)"]
    end

    subgraph DB["🍃 MongoDB Database"]
        UserCol[("Users Collection")]
        ProdCol[("Products Collection")]
        OrderCol[("Orders Collection")]
    end

    subgraph FlaskServer["🐍 Python / Flask ML Microservice (Port 5000)"]
        CNN["CNN / Keras Classifier"]
        PosePy["PyTorch / HRNet Engine"]
        Health["/health & /pose/detect"]
    end

    UI -- REST / JSON --> NodeServer
    UI -- Base64 Images --> FlaskServer
    
    AuthRoute --> UserCol
    UserRoute --> UserCol & OrderCol
    ProdRoute --> ProdCol
    
    FlaskServer --> CNN & PosePy
```

---

## 🛠️ Tech Stack & Technologies

### Frontend
* **Core:** React 18, React Router DOM v6
* **State Management:** Redux Toolkit, Redux Persist
* **Computer Vision / AI:** TensorFlow.js (`@tensorflow/tfjs`, `@tensorflow/tfjs-backend-webgl`), `@tensorflow-models/pose-detection` (MoveNet Thunder)
* **Styling & UI:** Styled-Components, Material UI (`@mui/material`, `@mui/icons-material`), Emotion, TailwindCSS
* **Networking:** Axios, RESTful client bindings

### Backend (Node.js & Express)
* **Runtime:** Node.js (ES Modules)
* **Framework:** Express 5 / Express 4
* **Database & ODM:** MongoDB, Mongoose 8
* **Security & Auth:** JSON Web Tokens (JWT), Bcrypt password encryption, CORS

### Machine Learning Microservice (Python)
* **Framework:** Flask, Flask-CORS
* **Deep Learning Frameworks:** PyTorch (`torch`, `torchscript`), TensorFlow / Keras
* **Data Processing & Utilities:** NumPy, Pillow (PIL), Joblib, Scikit-Learn

---

## 📂 Project Structure

```
StyleSync/
├── app.py                          # 🐍 Flask ML Microservice (Pose & Classification API)
├── package.json                    # Root package configuration
├── client/                         # ⚛️ React Frontend Application
│   ├── src/
│   │   ├── api/                    # Axios API client bindings (Express + Flask)
│   │   ├── components/             # Reusable UI components (Navbar, Buttons, Cards)
│   │   ├── hooks/
│   │   │   └── usePoseDetection.js # 🔥 MoveNet WebGL real-time pose tracking hook
│   │   ├── pages/
│   │   │   ├── StyleSync.jsx       # 👗 Core AI Virtual Fitting & Try-On Studio
│   │   │   ├── Home.jsx            # Modern landing page & showcase
│   │   │   ├── ShopListing.jsx     # Filterable product catalog
│   │   │   ├── ProductDetails.jsx  # Item view with one-click Try-On trigger
│   │   │   ├── Cart.jsx            # Shopping bag & checkout
│   │   │   ├── Favourite.jsx       # User wishlist
│   │   │   ├── Orders.jsx          # Order history
│   │   │   └── Authentication.jsx  # Login / Signup modal
│   │   ├── redux/                  # Redux Toolkit store and slices (User, Snackbar)
│   │   └── utils/                  # Theme tokens, sample data, static assets
│   └── package.json
├── server/                         # ⚡ Node.js / Express Backend
│   ├── controllers/                # Business logic (User, Products, Auth)
│   ├── routes/                     # Express route definitions
│   ├── scripts/
│   │   └── seedProducts.js         # MongoDB product catalog seeder
│   ├── index.js                    # Server bootstrap & MongoDB connection
│   └── package.json
└── INDEX.md                        # Comprehensive ML roadmap & architecture docs
```

---

## 🚦 Getting Started

Follow these steps to run the complete StyleSync ecosystem on your local machine.

### Prerequisites
* **Node.js** (v18+ recommended)
* **Python** (v3.9+ recommended)
* **MongoDB** (Local instance or MongoDB Atlas connection URI)
* **Git**

---

### Step 1: Clone the Repository

```bash
git clone https://github.com/ANSH-GABA/StyleSync.git
cd StyleSync
```

---

### Step 2: Configure Environment Variables

1. **Server Environment:** Create a `.env` file in `server/.env`:
   ```env
   PORT=5001
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/stylesync?retryWrites=true&w=majority
   JWT=your_jwt_secret_key_here
   CLIENT_URL=http://localhost:3000
   ```

2. **Client Environment (Optional):** Create a `.env` file in `client/.env`:
   ```env
   REACT_APP_API_BASE_URL=http://localhost:5001/api
   REACT_APP_ML_API_BASE_URL=http://localhost:5000
   ```

---

### Step 3: Launch Node.js Backend Server

```bash
cd server
npm install

# Seed the database with fashion products (optional but recommended)
npm run seed:products

# Start Express server (runs on port 5001)
npm start
```

---

### Step 4: Launch Python ML Microservice

```bash
# From project root
python -m venv .venv
# On Windows:
.venv\Scripts\activate
# On macOS/Linux:
source .venv/bin/activate

# Install Python ML requirements
pip install flask flask-cors torch torchvision numpy pillow joblib tensorflow

# Start Flask ML server (runs on port 5000)
python app.py
```

---

### Step 5: Launch React Frontend

```bash
# Open a new terminal
cd client
npm install
npm start
```

Visit **`http://localhost:3000`** in your browser. Navigate to the **StyleSync** tab or click **"Try On"** on any apparel item to start the AI virtual fitting room!

---

## 📡 API Endpoints Reference

### ⚡ Express API Server (`http://localhost:5001`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/auth/signup` | Register a new user | ❌ |
| `POST` | `/api/auth/signin` | Authenticate user & issue JWT | ❌ |
| `GET` | `/api/products` | Fetch products with category, price, size, search filters | ❌ |
| `GET` | `/api/products/:id` | Fetch single product details | ❌ |
| `GET` | `/api/user/cart` | Get current user's shopping cart | ✅ |
| `POST` | `/api/user/cart` | Add product to cart | ✅ |
| `PATCH` | `/api/user/cart` | Remove/decrement item from cart | ✅ |
| `GET` | `/api/user/favorite` | Get user favorite / wishlist items | ✅ |
| `POST` | `/api/user/order` | Place an order from cart items | ✅ |
| `GET` | `/api/user/order` | Fetch order history | ✅ |

### 🐍 Flask ML Microservice (`http://localhost:5000`)

| Method | Endpoint | Description | Payload / Response |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | ML service health check & model registry status | Status JSON |
| `GET` | `/pose/health` | Status of PyTorch/HRNet pose inference runtime | Pose runtime metadata |
| `GET` | `/pose/checkpoints` | Discover available PyTorch checkpoint files | Array of checkpoint paths |
| `POST` | `/pose/select-checkpoint`| Dynamically activate a specific PyTorch checkpoint | `{ "path": "..." }` |
| `POST` | `/pose/detect` | Extract 2D body landmark coordinates from image | `{ "image": "base64..." }` |
| `POST` | `/predict/<model_name>` | Classify garment using Simple, FNN, or CNN model | `{ "image": "base64..." }` |
| `POST` | `/predict-all` | Run consensus classification across all active models | Multi-model confidence JSON |

---

## 🎯 Technical Deep Dive & Design Decisions

### 1. Why MoveNet Thunder In-Browser instead of Server-Side Video Streaming?
* **Zero GPU Server Bill:** Video stream processing on servers requires expensive GPU instances. Client-side WebGL offloading allows millions of concurrent sessions with zero server computing cost.
* **Sub-33ms Latency:** 30+ FPS tracking is achieved directly inside the browser canvas without round-trip network hops.
* **Privacy by Design:** User webcam frames never leave the user's browser, satisfying strict biometric data privacy compliance.

### 2. Anti-Jitter Smoothing Algorithm
Raw keypoint coordinates from neural networks exhibit micro-tremors between frames. StyleSync applies an exponential moving filter:
$$\text{Smoothed}_t = \alpha \cdot \text{Current}_t + (1 - \alpha) \cdot \text{Previous}_{t-1}$$
With $\alpha = 0.7$, the system achieves crisp responsiveness to fast movements while eliminating visual jitter when standing still.

---

## 🗺️ Roadmap & Future Enhancements

- [x] **Phase 1 (Complete):** Core e-commerce suite, FashionMNIST ML classification, and in-browser MoveNet Thunder real-time pose tracking.
- [ ] **Phase 2 (In Progress):** DeepFashion & VITON dataset integration for high-resolution human body parsing and semantic garment segmentation.
- [ ] **Phase 3 (Planned):** Generative GAN virtual try-on (VITON-HD / CP-VTON) for realistic fabric deformation and texture wrapping over 3D body contours.
- [ ] **Phase 4 (Planned):** WebXR / Three.js 3D avatar generation from single 2D selfie.

---

## 👥 Author & Contact

* **Developer:** Ansh Gaba
* **GitHub:** [@ANSH-GABA](https://github.com/ANSH-GABA)
* **Project Repository:** [StyleSync on GitHub](https://github.com/ANSH-GABA/StyleSync)

---

<div align="center">
  <sub>Built with ❤️ using React, Node.js, TensorFlow.js, Flask, and PyTorch. If you found this project inspiring, please consider giving it a ⭐!</sub>
</div>
