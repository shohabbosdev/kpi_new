import React from "react";
import CardWrapper from "../../components/CardWrapper";
import { mdiUpload } from "@mdi/js";
import postFiles from "../../utils/postFiles";
import Icon from "../../components/Icon";
import auth from "../../api/auth";
import ButtonLoader from "../../components/BtnLoader";
import useStore from "../../store";
import { authToken } from "../../utils/getToken";
import toast from "react-hot-toast";

const ChangeAvatarForm = ({
  files,
  setFiles,
}: {
  files: any[];
  setFiles: any;
}) => {
  const [loading, setLoading] = React.useState(false);
  const { setUser, user } = useStore();
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    postFiles(event.target.files, setFiles, setLoading, "/uploadImg");
  };

  const handleSubmit = () => {
    setLoading(true);
    auth
      .patch(
        "/update",
        { avatar: files[files.length - 1].path },
        {
          headers: authToken(),
        }
      )
      .then((res) => {
        if (res.status === 200) {
          setUser({
            ...user,
            avatar: files[files.length - 1].path,
          });
          setFiles([]);
          return toast.success("Rasm muvaffaqiyatli yangilandi");
        }
      })
      .catch((error) => {
        console.log(error);
        toast.error("Rasm yuklashda xatolik yuz berdi!");
      })
      .finally(() => setLoading(false));
  };

  return (
    <CardWrapper>
      <label className="block font-bold mb-2 ">Avatar</label>
      <div className="relative mb-2">
        <div className="flex items-stretch justify-start relative">
          <label className="inline-flex">
            <a
              className="inline-flex justify-center items-center whitespace-nowrap focus:outline-none transition-colors focus:ring duration-150 border cursor-pointer rounded border-blue-600 ring-blue-300 bg-blue-600 text-white hover:bg-blue-700 hover:border-blue-700 rounded-r-none py-2 px-3"
              type="button"
            >
              <span className="inline-flex justify-center items-center w-6 h-6 ">
                <Icon path={mdiUpload} size={18} />
              </span>
              <span className="px-2">Upload</span>
            </a>
            <input
              type="file"
              className="absolute top-0 left-0 w-full h-full opacity-0 outline-none cursor-pointer -z-1"
              onChange={handleFileChange}
            />
          </label>
          <div className="px-4 py-2 max-w-full flex-grow-0 overflow-x-hidden bg-gray-50 border-gray-200 border rounded-r w-full">
            <span className="text-ellipsis max-w-full line-clamp-1">
              {files[files.length - 1]?.filename}
            </span>
          </div>
        </div>
      </div>
      <div>
        {loading ? (
          <ButtonLoader />
        ) : (
          <button
            onClick={handleSubmit}
            className="inline-flex justify-center items-center whitespace-nowrap focus:outline-none transition-colors focus:ring duration-150 border cursor-pointer rounded border-blue-500 ring-blue-300 bg-blue-500 text-white hover:bg-blue-600 hover:border-blue-600 mr-3 last:mr-0 mb-3 py-2 px-3"
            type="button"
          >
            <span className="px-2">Set image</span>
          </button>
        )}
      </div>
    </CardWrapper>
  );
};

export default ChangeAvatarForm;
