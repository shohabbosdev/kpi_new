import auth from "../api/auth";
import { authToken } from "../utils/getToken";

const getUsers = async <T>(params?: T) => {
  const response = await auth.get<{ total: number; users: User[] }>("/users", {
    headers: authToken(),
    params: params || {},
  });

  return response.data;
};

export default getUsers;
