import axios from "axios";

const API = axios.create({
  baseURL: "https://candidate-shortlisting-backend-s6sl.onrender.com/api"
});

export default API;