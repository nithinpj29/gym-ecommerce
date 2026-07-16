import {API} from "../services/axios";

export const addToCartApi = (cartData) => {
  return API.post("/cart", cartData);
};

export const getCartApi = () => {
  return API.get("/cart");
};

export const removeCartApi = (id) => {
  return API.delete(`/cart/${id}`);
};