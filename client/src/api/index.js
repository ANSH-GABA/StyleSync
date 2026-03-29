import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "/api";
const ML_API_BASE_URL = process.env.REACT_APP_ML_API_BASE_URL || "http://localhost:5000";

const API = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

export const UserSignUp = async (data) => await API.post("/user/signup", data);
export const UserSignIn = async (data) => await API.post("/user/signin", data);

//Products
export const getAllProducts = async (filter) =>
  await API.get(`/products${filter ? `?${filter}` : ""}`);

export const getProductDetails = async (id) => await API.get(`/products/${id}`);

//Cart

export const getCart = async (token) =>
  await API.get("/user/cart", {
    headers: { Authorization: `Bearer ${token}` },
  });

export const addToCart = async (token, data) =>
  await API.post(`/user/cart/`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const deleteFromCart = async (token, data) =>
  await API.patch(`/user/cart/`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

//Favourites

export const getFavourite = async (token) =>
  await API.get(`/user/favorite`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const addToFavourite = async (token, data) =>
  await API.post(`/user/favorite/`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const deleteFromFavourite = async (token, data) =>
  await API.patch(`/user/favorite/`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

//Orders

export const placeOrder = async (token, data) =>
  await API.post(`/user/order/`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getOrders = async (token) =>
  await API.get(`/user/order/`, {
    headers: { Authorization: `Bearer ${token}` },
  });

// StyleSyncAI Features
export const generateDesign = async (token, data) =>
  await API.post('/stylesync/generate', data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const virtualTryOn = async (token, data) =>
  await API.post('/stylesync/tryon', data, {
    headers: { Authorization: `Bearer ${token}` },
  });

// Flask ML API for garment classification
const ML_API = axios.create({
  baseURL: ML_API_BASE_URL,
  timeout: 20000,
});

export const predictSingle = async (modelName, imageB64) =>
  await ML_API.post(`/predict/${modelName}`, { image: imageB64 });

export const predictAll = async (imageB64) =>
  await ML_API.post('/predict-all', { image: imageB64 });

export const checkMLHealth = async () =>
  await ML_API.get('/health');

export const checkPoseHealth = async () =>
  await ML_API.get('/pose/health');

export const detectPose = async (imageB64) =>
  await ML_API.post('/pose/detect', { image: imageB64 });

export const listPoseCheckpoints = async () =>
  await ML_API.get('/pose/checkpoints');

export const getPoseCheckpointInfo = async (path) =>
  await ML_API.get('/pose/checkpoint-info', { params: { path } });

export const selectPoseCheckpoint = async (path) =>
  await ML_API.post('/pose/select-checkpoint', { path });

export const downloadDesign = async (token, designId) =>
  await API.get(`/stylesync/download/${designId}`, {
    headers: { Authorization: `Bearer ${token}` },
    responseType: 'blob',
  });