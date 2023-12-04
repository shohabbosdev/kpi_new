import api from "axios";
const BASE_URL = `${import.meta.env.VITE_REACT_APP_BASE_URL}/auth`;

const auth = api.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Authorization: BASE_URL + `Bearer ${window.localStorage.getItem("token")}`,
  },
});

export default auth;
