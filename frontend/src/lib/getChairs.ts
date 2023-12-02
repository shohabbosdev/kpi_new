import axios from "../api";
import { authToken } from "../utils/getToken";

const getChairs = async () => {
  const { data } = await axios.get<Chair[]>("/chair", {
    headers: authToken(),
  });
  return data;
};

export default getChairs;
