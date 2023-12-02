import auth from "../api/auth";
import { authToken } from "../utils/getToken";

const getUsersWithRate = async <T>(params?: T) => {
  const response = await auth.get<{ total: number; users: User[] }>(
    "/users-works",
    {
      headers: authToken(),
      params: params || {},
    }
  );

  return response.data;
};

export default getUsersWithRate;
