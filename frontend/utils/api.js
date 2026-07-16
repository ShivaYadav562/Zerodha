import axios from "axios";

const API = axios.create({
  baseURL: "https://zerodha-k4q5.onrender.com",
});

export default API;