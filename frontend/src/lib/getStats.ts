import axios from "../api";
import { authToken } from "../utils/getToken";

const getStats = async <T>(params?: T) => {
  const { data } = await axios.get<{ statistics: Statistics[] }>(
    "/statistics",
    {
      headers: authToken(),
      params,
    }
  );
  return data;
};

export default getStats;
