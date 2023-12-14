import api from "axios";
const BASE_URL = `https://tsc.jbnuu.uz/auth`;
// const LOCAL_URL = `http://localhost:3000/auth`;

const auth = api.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${window.localStorage.getItem("token")}`,
  },
});

export default auth;
