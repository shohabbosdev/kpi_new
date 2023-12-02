import axios from "../api";
import { authToken } from "../utils/getToken";

const exportExcel = async (params: {
  faculty: string;
  chair: string;
  fullName: string;
}) => {
  const response = await axios.get("/excel", {
    responseType: "blob",
    params: {
      faculty: params.faculty,
      chair: params.chair,
      fullName: params.fullName,
    },
    headers: authToken(),
  });

  const blob = new Blob([response.data], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const link = document.createElement("a");
  link.href = window.URL.createObjectURL(blob);
  link.download = "export.xlsx";
  link.click();
};

export default exportExcel;
