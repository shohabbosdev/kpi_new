import api from "axios";
// const BASE_URL = "https://tsc.jbnuu.uz/api";
const LOCAL_URL = `${import.meta.env.VITE_REACT_APP_BASE_URL || 'http://localhost:3000'}/api`;

const axios = api.create({
  baseURL: LOCAL_URL,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${window.localStorage.getItem("token")}`,
  },
});

export default axios;