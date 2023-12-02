import axios from "../api";
import { authToken } from "../utils/getToken";

const getSectors = async (): Promise<Sector[]> => {
  const { data } = await axios.get<Sector[]>("/sector", {
    headers: authToken(),
  });
  return data;
};

export default getSectors;
