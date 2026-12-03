import api from "./api";

export const getProducts = (queryString) =>
  api
    .get("/products", { params: new URLSearchParams(queryString) })
    .then((r) => r.data);

export const getProduct = (id) =>
  api.get(`/products/${id}`).then((r) => r.data);

export const getCategories = () =>
  api.get("/products/categories").then((r) => r.data);
