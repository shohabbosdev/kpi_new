import React from "react";

import { mdiCloseThick, mdiCloudUpload, mdiMarker } from "@mdi/js";
import { Link, useNavigate } from "react-router-dom";
import postFiles from "../../../utils/postFiles";
import Textarea from "../../../components/Textarea";
import Icon from "../../../components/Icon";
import Select from "../../../components/Select";
import filterSectorItems from "../../../utils/filterSectorItems";
import Input from "../../../components/Input";
import useStore from "../../../store";
import ButtonLoader from "../../../components/BtnLoader";
import toast from "react-hot-toast";
import { mainPost } from "../../../lib/main";
import { ENDPOINTS } from "../../../config/endpoints";

const CreateForm = ({
  sector_id,
  sector_item_id,
}: {
  sector_id: string;
  sector_item_id: string;
}) => {
  const {
    user,
    sectors: { data: sectors },
    sectorItems: { data: sectorItems },
    works: { data: works },
    setData,
  } = useStore();
  const navigate = useNavigate();
  const [files, setFiles] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [submitLoading, setSubmitLoading] = React.useState<boolean>(false);
  const [sector, setSector] = React.useState(sector_id);
  const [sectorItem, setSectorItem] = React.useState(sector_item_id);

  const handleChangeSector = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSector(event.target.value);
  };

  const handleChangeSectorItem = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSectorItem(event.target.value);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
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
    data.faculty = user.faculty;
    data.chair = user.chair;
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
      sectorItems.find((sector) => sector._id === sectorItem)?.rate!
    ) {
      return toast.error(
        "O'z bahoyingiz maksimal belgilangan balldan katta bo'lishi mumkin emas"
      );
    }

    try {
      setSubmitLoading(true);
      const res = await mainPost<Works, typeof data, {}>(
        data,
        ENDPOINTS.WORKS,
        {}
      );
      if (res._id) {
        setData("works", [...works, res]);
        navigate("/works");
      }
    } catch (error: any) {
      console.log(error);
      toast.error(
        error.response.data.msg ||
          "Qandaydir xatolik yuz berdi. Iltimos qaytadan urinib kuring!"
      );
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="relative z-0 w-full mb-6 group">
          <Textarea text="Text" name="text" />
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
                    to={`https://kpi.jbnuu.uz/${f.path}`}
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
                <Icon
                  path={mdiCloudUpload}
                  size={32}
                  className="text-gray-500"
                />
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
            value={sector}
            name="sector"
            text="Asosiy bo'limni tanlang"
            required
            options={sectors.map((sector) => {
              return {
                ...sector,
                label: sector.name,
                value: sector._id,
              };
            })}
            onChange={handleChangeSector}
          />
        </div>
        <div className="relative z-0 w-full mb-6 group">
          <Select
            disabled={!sector}
            value={sectorItem}
            name="sector_item"
            text="Bo'limni tanlang"
            required
            options={filterSectorItems(
              sectorItems.filter(
                (sectorItem) => sectorItem.sector._id === sector
              ),
              works
            ).map((sectorItem: SectorItems) => {
              return {
                ...sectorItem,
                label: sectorItem.name,
                value: sectorItem._id,
              };
            })}
            onChange={handleChangeSectorItem}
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
              max={sectorItems
                .find((sector) => sector._id === sectorItem)
                ?.rate.toString()}
            />
          </div>
          <div>
            <Input
              icon={mdiMarker}
              iconSize={18}
              text="Maximum ball"
              disabled={true}
              defaultValue={sectorItems
                .find((sector) => sector._id === sectorItem)
                ?.rate.toString()}
              className="border-none text-gray-400"
            />
          </div>
        </div>
        {submitLoading ? (
          <ButtonLoader text="Saqlanmoqda..." />
        ) : (
          <button
            type="submit"
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Saqlash
          </button>
        )}
      </form>
    </>
  );
};

export default CreateForm;
