import axios from "../api";
import { authToken } from "../utils/getToken";

const getWork = async (id: string) => {
  const { data } = await axios.get(`/work/${id}`, {
    headers: authToken(),
  });
  return data;
};

export default getWork;
