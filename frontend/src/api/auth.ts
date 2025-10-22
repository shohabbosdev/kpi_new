import api from "axios";
// const BASE_URL = `https://tsc.jbnuu.uz/auth`;
const LOCAL_URL = `${import.meta.env.VITE_REACT_APP_BASE_URL || 'http://localhost:3000'}/auth`;

const auth = api.create({
  baseURL: LOCAL_URL,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${window.localStorage.getItem("token")}`,
  },
});

export default auth;