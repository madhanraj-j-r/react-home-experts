import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error);
    return Promise.reject(error);
  }
);

export const fetchProducts = async () => {
  try {
    const res = await api.get("/photos?_limit=7");
    return res.data;
  } catch (err) {
    console.error("Fetch products failed", err);
  }
};
