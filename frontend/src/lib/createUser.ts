import auth from "../api/auth";
import { authToken } from "../utils/getToken";

const createUser = async <T, D>(data: D, params?: T) => {
  const response = await auth.post("/register", data, {
    headers: authToken(),
    params: params || {},
  });

  return response.data;
};

export default createUser;
