import toast from "react-hot-toast";
import axios from "../api";
import removeDuplicates from "./removeDublicates";

const postFiles = async (
  files: any,
  setFiles: any,
  setLoading: any,
  path: string = "/upload"
) => {
  setLoading(true);
  const formData = new FormData();
  for (let index = 0; index < files.length; index++) {
    let file = files[index];
    formData.append("files", file);
  }
  try {
    const { data } = await axios.post(path, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    setFiles((prev: any[]) =>
      removeDuplicates([...prev, ...(data as [])], "filename")
    );
  } catch (error: any) {
    console.error(error);
    toast.error(error.response.data?.msg || "Xatolik yuz berdi");
  } finally {
    setLoading(false);
  }
};

export default postFiles;
