import React from "react";
import { mdiMarker } from "@mdi/js";
import { Link, useNavigate } from "react-router-dom";
import Textarea from "../../../components/Textarea";
import Select from "../../../components/Select";
import Input from "../../../components/Input";
import ButtonLoader from "../../../components/BtnLoader";
import useStore from "../../../store";
import toast from "react-hot-toast";
import { mainUpdate } from "../../../lib/main";
import { ENDPOINTS } from "../../../config/endpoints";

const EditForm = ({
  sectors,
  sectorItems,
  work,
  id,
}: {
  sectors: Sector[];
  sectorItems: SectorItems[];
  work: Works;
  id: string;
}) => {
  const { works, setData } = useStore();
  const navigate = useNavigate();
  const files = work.files.map((f) => ({
    path: f,
    filename: f.split("/")[1],
  }));
  const [loading, setLoading] = React.useState<boolean>(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    setLoading(true);
    event.preventDefault();
    const data: any = Object.fromEntries(
      new FormData(event.currentTarget).entries()
    );

    for (let key of Object.keys(data)) {
      if (!data[key]) {
        return toast.error("Hamma ma'lumotrmni to'ldiring");
      }
    }

    if (
      Number(data.given_rate) >
      sectorItems.find((sector) => sector._id === work.sector_item._id)?.rate!
    ) {
      return toast.error(
        "O'z bahoyingiz maksimal belgilangan balldan katta bo'lishi mumkin emas"
      );
    }

    try {
      const params = {
        comment: data.comment,
        chair: work.chair,
        sectorItem: work.sector_item._id,
        given_rate: data.given_rate,
      };
      const res = await mainUpdate<{ success: boolean }, typeof params, {}>(
        `${ENDPOINTS.STATISTICS}/${id}`,
        params
      );
      if (res.success) {
        const newWorks = works.data.map((work) => {
          if (work._id === id) {
            work.given_rate = data.given_rate;
            work.rated = true;
          }
          return work;
        });
        setData("works", newWorks);
        navigate("/assessment");
      }
    } catch (error: any) {
      console.log(error);
      toast.error(
        error.response.data.msg ||
          "Qandaydir xatolik yuz berdi. Iltimos qaytadan urinib kuring!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="relative z-0 w-full mb-6 group">
        <h3 className="block font-bold mb-2 cursor-pointer">Bajaruvchi</h3>
        <p className="text-lg text-gray-500 dark:text-gray-400">
          {work.user.fullName}
        </p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="relative z-0 w-full mb-6 group">
          <Textarea
            text="Text"
            name="text"
            disabled
            readOnly
            defaultValue={work.text}
          />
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
                </div>
              ))}
            </>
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
            text="Asosiy bo'lim"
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
            text="Bo'lim yo'nalishi"
            required
          />
        </div>
        <div className="relative z-0 w-full mb-6 group">
          <Textarea
            text="Izoh"
            name="comment"
            rows={3}
            required
            defaultValue={work.comment || ""}
            placeholder="Qo'yadigan bahoyingizga izoh yozing"
          />
        </div>
        <div className="relative z-0 w-full mb-6 group flex gap-6 justify-between">
          <div>
            <Input
              icon={mdiMarker}
              iconSize={18}
              name="given_rate"
              text="Baho"
              type="number"
              onWheel={(e) => e.currentTarget.blur()}
              max={work.sector_item.rate.toString()}
              defaultValue={work.given_rate?.toString()}
            />
          </div>
          <div>
            <Input
              icon={mdiMarker}
              iconSize={18}
              text="O'qituvchi o'ziga qo'ygan ball"
              disabled={true}
              defaultValue={work.self_rate}
              className="border-none text-gray-400"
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
        {loading ? (
          <ButtonLoader text="Saqlanmoqda" />
        ) : (
          <button
            type="submit"
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Baholash
          </button>
        )}
      </form>
    </>
  );
};

export default EditForm;
