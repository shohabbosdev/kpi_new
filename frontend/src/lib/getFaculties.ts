import axios from "../api";
import { authToken } from "../utils/getToken";

const getFaculties = async (): Promise<Faculty[]> => {
  const { data } = await axios.get<Faculty[]>("/faculty", {
    headers: authToken(),
  });
  return data;
};

export default getFaculties;
