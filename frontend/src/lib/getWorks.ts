import axios from "../api";
import { authToken } from "../utils/getToken";

const getWorks = async <T,>(params?: T) => {
  const { data } = await axios.get<{
    total: number;
    works: Works[];
  }>("/work", {
    headers: authToken(),
    params: params || {},
  });
  return data;
};

export default getWorks;
