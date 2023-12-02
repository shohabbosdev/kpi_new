import auth from "../api/auth";
import { authToken } from "../utils/getToken";

const registerUser = async <T>(data: T) => {
  const { data: res } = await auth.post<User>(`/register`, data, {
    headers: authToken(),
  });
  return res;
};

export default registerUser;
