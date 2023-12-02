import axios from "../api";
import { authToken } from "../utils/getToken";

const setDeadline = async <T, D>(data: D, params?: T) => {
  const response = await axios.patch<Deadline>("/deadline", data, {
    headers: authToken(),
    params: params || {},
  });

  return response.data;
};

export default setDeadline;
