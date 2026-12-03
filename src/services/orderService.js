import api from "./api";

export const placeOrder = (data) =>
  api.post("/orders", data).then((r) => r.data);

export const getMyOrders = (queryString) =>
  api
    .get("/orders/my", { params: new URLSearchParams(queryString) })
    .then((r) => r.data);

export const getOrder = (id) => api.get(`/orders/${id}`).then((r) => r.data);

export const cancelOrder = (id) =>
  api.patch(`/orders/${id}/cancel`).then((r) => r.data);

export const getAllOrders = (queryString) =>
  api
    .get("/orders", { params: new URLSearchParams(queryString) })
    .then((r) => r.data);

export const updateOrderStatus = (id, status) =>
  api.patch(`/orders/${id}/status`, { status }).then((r) => r.data);
