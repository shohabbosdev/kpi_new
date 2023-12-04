import api from "axios";
// const BASE_URL = `${import.meta.env.VITE_REACT_APP_BASE_URL}/auth`;
const BASE_URL = `https://tsc.jbnuu.uz/auth`;

const auth = api.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${window.localStorage.getItem("token")}`,
  },
});

export default auth;
