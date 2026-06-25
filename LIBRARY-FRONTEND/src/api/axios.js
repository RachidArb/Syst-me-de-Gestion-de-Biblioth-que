import axios from "axios";

// Configuration Axios : toutes les requêtes pointent vers le backend Laravel avec cookies de session
const api = axios.create({
  baseURL: "http://localhost:8000/",
  withCredentials: true,
  withXSRFToken: true
});

export default api;
