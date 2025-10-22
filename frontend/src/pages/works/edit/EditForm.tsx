import React from "react";
import { mdiCloseThick, mdiCloudUpload, mdiMarker } from "@mdi/js";
import { Link, useNavigate } from "react-router-dom";
import postFiles from "../../../utils/postFiles";
import Textarea from "../../../components/Textarea";
import Icon from "../../../components/Icon";
import Select from "../../../components/Select";
import Input from "../../../components/Input";
import ButtonLoader from "../../../components/BtnLoader";
import toast from "react-hot-toast";
import { mainUpdate } from "../../../lib/main";
import { ENDPOINTS } from "../../../config/endpoints";
import { StoreKeyOf, StoreProps } from "../../../store";

const EditForm = ({
  sectors,
  sectorItems,
  work,
  works,
  setData,
  id,
}: {
  sectors: Sector[];
  sectorItems: SectorItems[];
  work: Works;
  works: Works[];
  setData: <Type extends StoreKeyOf>(
    key: Type,
    data: StoreProps[Type]["data"]
  ) => void;
  id: string;
}) => {
  const navigate = useNavigate();
  const [files, setFiles] = React.useState<any[]>(
    work.files.map((f) => ({
      path: f,
      filename: f.split("/")[1],
    }))
  );
  const [loading, setLoading] = React.useState<boolean>(false);
  const [buttonLoading, setButtonLoading] = React.useState<boolean>(false);

  const handleFileChange = (event: any) => {
    postFiles(event.target.files, setFiles, setLoading);
  };

  const dragOverHandler = (event: any) => {
    event.preventDefault();
  };

  const dropOverHandler = (event: any) => {
    event.preventDefault();
    postFiles(event.dataTransfer.files, setFiles, setLoading);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data: any = Object.fromEntries(
      new FormData(event.currentTarget).entries()
    );
    data.files = files.map((f) => {
      return f.path;
    });

    for (let key of Object.keys(data)) {
      if (!data[key]) {
        return toast.error("Hamma ma'lumotrmni to'ldiring");
      }
    }

    if (
      Number(data.self_rate) >
      sectorItems.find((sector) => sector._id === work.sector_item._id)?.rate!
    ) {
      return toast.error(
        "O'z bahoyingiz maksimal belgilangan balldan katta bo'lishi mumkin emas"
      );
    }

    try {
      setButtonLoading(true);
      const res = await mainUpdate<Works, typeof data, {}>(
        `${ENDPOINTS.WORKS}/${id}`,
        { ...data, chair: work.chair }
      );
      setData(
        "works",
        works.map((work) =>
          work._id === res._id
            ? {
                ...work,
                files: res.files,
                self_rate: res.self_rate,
                text: res.text,
              }
            : work
        )
      );
      navigate("/works");
    } catch (error: any) {
      console.log(error);
      toast.error(
        error.response.data?.msg ||
          "Qandaydir xatolik yuz berdi. Iltimos qaytadan urinib kuring!"
      );
    } finally {
      setButtonLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="relative z-0 w-full mb-6 group">
        <Textarea text="Text" name="text" defaultValue={work.text} />
      </div>

      <div className="relative z-0 w-full mb-6 group">
        {!!files.length && (
          <>
            <h3 className="block font-bold mb-2 cursor-pointer">
              Yuklangan fayllar:
            </h3>
            {files.map((f, index) => (
              <div className="flex gap-2" key={index}>
                <Link
                  target="_blank"
                  to={`http://localhost:5000/${f.path}`}
                  className="text-lg text-gray-500 dark:text-gray-400"
                >
                  {f.filename}
                </Link>

                <Icon
                  className="text-red-400 cursor-pointer"
                  path={mdiCloseThick}
                  size={18}
                  onClick={() => {
                    setFiles((prev) =>
                      prev.filter((file) => file.filename !== f.filename)
                    );
                  }}
                />
              </div>
            ))}
          </>
        )}
        <p className="block font-bold mb-2 cursor-pointer">Fayl yuklash</p>
        {loading ? (
          <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
            <div className="flex flex-col items-center justify-center pt-5 pb-6 gap-2">
              <p className="text-lg text-gray-500 dark:text-gray-400">
                Uploading...
              </p>
            </div>
          </label>
        ) : (
          <label
            onDragOver={dragOverHandler}
            onDrop={dropOverHandler}
            htmlFor="dropzone-file"
            className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Icon path={mdiCloudUpload} size={32} className="text-gray-500" />
              <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="font-semibold">Click to upload</span> or drag
                and drop
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                PDF, DOCX, DOC (MAX SIZE 5mb)
              </p>
            </div>
            <input
              id="dropzone-file"
              type="file"
              className="hidden"
              multiple
              onChange={handleFileChange}
              accept="application/*"
            />
          </label>
        )}
      </div>
      <div className="relative z-0 w-full mb-6 group">
        <Select
          disabled
          options={sectors.map((sector) => {
            return {
              ...sector,
              label: sector.name,
              value: sector._id,
            };
          })}
          text="Asosiy bo'limni tanlang"
          required
          value={work.sector._id}
          onChange={(e) => e.preventDefault()}
        />
      </div>
      <div className="relative z-0 w-full mb-6 group">
        <Select
          onChange={(e) => e.preventDefault()}
          disabled
          options={sectorItems.map((sector) => {
            return {
              ...sector,
              label: sector.name,
              value: sector._id,
            };
          })}
          value={work.sector_item._id}
          text="Bo'limni tanlang"
          required
        />
      </div>
      <div className="relative z-0 w-full mb-6 group flex gap-6 justify-between">
        <div>
          <Input
            icon={mdiMarker}
            iconSize={18}
            name="self_rate"
            text="O'z bahoyingiz"
            type="number"
            onWheel={(e) => e.currentTarget.blur()}
            max={work.sector_item.rate.toString()}
            defaultValue={work.self_rate?.toString()}
          />
        </div>
        <div>
          <Input
            icon={mdiMarker}
            iconSize={18}
            text="Maximum ball"
            disabled={true}
            defaultValue={work.sector_item.rate.toString()}
            className="border-none text-gray-400"
          />
        </div>
      </div>
      {buttonLoading ? (
        <ButtonLoader text="Saqlanmoqda" />
      ) : (
        <button
          type="submit"
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Saqlash
        </button>
      )}
    </form>
  );
};

export default EditForm;
