import axios from "../api";
import { authToken } from "../utils/getToken";

const getDeadline = async <T>(params?: T) => {
  const response = await axios.get<Deadline>("/deadline", {
    headers: authToken(),
    params: params || {},
  });

  return response.data;
};

export default getDeadline;
