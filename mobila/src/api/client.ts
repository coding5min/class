import axios from "axios";

const BASE_URL = "http://188.244.115.135:8089";

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});
