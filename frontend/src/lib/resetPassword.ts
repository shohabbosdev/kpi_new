import auth from "../api/auth";
import { authToken } from "../utils/getToken";

const resetPassword = async <D>(data: D) => {
  const response = await auth.post("/reset", data, {
    headers: authToken(),
  });

  return response;
};

export default resetPassword;
