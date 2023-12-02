import axios from "../api";
import { authToken } from "../utils/getToken";

const getSectorItems = async () => {
  const { data } = await axios.get<SectorItems[]>("/sector-item", {
    headers: authToken(),
  });
  return data;
};

export default getSectorItems;
