import auth from "../api/auth";
import { authToken } from "../utils/getToken";

const updateUserByAdmin = async <T, D>(data: D, id: string, params?: T) => {
  const response = await auth.patch("/update/" + id, data, {
    headers: authToken(),
    params: params || {},
  });

  return response.data;
};

export default updateUserByAdmin;
