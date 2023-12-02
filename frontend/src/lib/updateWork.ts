import axios from "../api";
import { authToken } from "../utils/getToken";

const updateWork = async <T, D>(
  id: string,
  datas: D,
  path: string,
  params?: T
) => {
  const { data } = await axios.patch<{ success: boolean }>(
    `${path}/${id}`,
    datas,
    {
      headers: authToken(),
      params: params || {},
    }
  );

  return data;
};

export default updateWork;
