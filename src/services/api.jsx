import axios from "axios";

const API_BASE_URL = "http://localhost:8000";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/** Request options for the signed-in user. */
export const auth = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

/** The message the server sent back, or a plain sentence when there is none. */
export const reason = (error, fallback) => {
  const data = error.response?.data;
  if (!data || typeof data !== "object") return fallback;
  return [Object.values(data)[0]].flat().join(" ") || fallback;
};

export const requestOTP = async (email) => {
  const response = await api.post("/account/request-otp/", { email });
  return response.data;
};
