import auth from "../api/auth";
import { authToken } from "../utils/getToken";

const getUser = async <T>(id: string, params?: T) => {
  const response = await auth.get<{ user: User; works?: Works[] }>(
    "/users/" + id,
    {
      headers: authToken(),
      params: params || {},
    }
  );

  return response.data;
};

export default getUser;
