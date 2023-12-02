import axios from "../api";
import { authToken } from "../utils/getToken";

const addWork = async <T, D>(data: D, params?: T) => {
  const response = await axios.post<Works>("/work", data, {
    headers: authToken(),
    params: params || {},
  });

  return response.data;
};

export default addWork;
