import auth from "../api/auth";
import { authToken } from "../utils/getToken";

const deleteUser = async <T>(id: string, params?: T) => {
  const response = await auth.delete("/delete/" + id, {
    headers: authToken(),
    params: params || {},
  });

  return response.data;
};

export default deleteUser;
