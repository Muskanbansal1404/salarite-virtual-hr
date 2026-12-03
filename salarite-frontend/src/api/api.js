import axios from "axios";

const API = axios.create({
  baseURL:
    "https://salarite-virtual-hr-production-67d979c2.up.railway.app",
});

export default API;