import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "/api";

export const requestVirtualTryOn = async (productId, userImage) => {
  return axios.post(`${API_BASE_URL}/vto/try-on`, {
    productId,
    userImage,
  });
};