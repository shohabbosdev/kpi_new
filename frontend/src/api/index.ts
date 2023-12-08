import api from "axios";
// const BASE_URL = `${import.meta.env.VITE_REACT_APP_BASE_URL}/api`;

const axios = api.create({
  baseURL: "https://tsc.jbnuu.uz/api",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${window.localStorage.getItem("token")}`,
  },
});

export default axios;
