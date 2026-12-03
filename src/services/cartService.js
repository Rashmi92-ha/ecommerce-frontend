import api from "./api";

export const getCart = () => api.get("/cart").then((r) => r.data);

export const addItem = ({ productId, quantity }) =>
  api.post("/cart/items", { productId, quantity }).then((r) => r.data);

export const updateItem = ({ productId, quantity }) =>
  api.patch(`/cart/items/${productId}`, { quantity }).then((r) => r.data);

export const removeItem = (productId) =>
  api.delete(`/cart/items/${productId}`).then((r) => r.data);

export const clearCart = () => api.delete("/cart").then((r) => r.data);
