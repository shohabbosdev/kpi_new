import auth from "../api/auth";
import { authToken } from "../utils/getToken";

const login = async <D>(data: D) => {
  const response = await auth.post<
    User & { deadline: Deadline } & { token: string }
  >("/login", data, {
    headers: authToken(),
  });

  return response.data;
};

export default login;
