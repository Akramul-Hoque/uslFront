import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8081/api",
  headers: { "Content-Type": "application/json" }
});

export const getLoans = (page = 0, size = 10) =>
  api.get("/loans", { params: { page, size } }).then((res) => res.data.data);

export const getLoanSummary = (id) =>
  api.get(`/loans/${id}/summary`).then((res) => res.data.data);

export const createLoan = (payload) => api.post("/loans", payload).then((res) => res.data);

export const addPayment = (payload) => api.post("/payments", payload).then((res) => res.data);
