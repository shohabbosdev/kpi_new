import { mdiCheckAll, mdiDelete, mdiPencil } from "@mdi/js";
import { useState } from "react";
import SectionTitle from "../../../../components/SectionTitle";
import Pagination from "../../../../components/Pagination";
import MyTable from "../../../../components/MyTable";
import Select from "../../../../components/Select";
import { Link } from "react-router-dom";
import Icon from "../../../../components/Icon";
import sliceString from "../../../../utils/sliceString";
import useStore from "../../../../store";
import { mainDelete } from "../../../../lib/main";
import { ENDPOINTS } from "../../../../config/endpoints";

interface Props {
  sectors: Sector[];
  works: Works[];
  deadlineOver: boolean;
}

const DoneWorks = ({ works, sectors, deadlineOver }: Props) => {
  const { setData } = useStore();
  const [sector, setSector] = useState("");
  const [sectorItem] = useState("");
  const limit = 5;
  const [page, setPage] = useState(1);
  const total = (
    sector ? works.filter((item) => item.sector._id === sector) : works
  ).length;

  const handleDelete = async (id: string) => {
    if (confirm("Rostdan o'chirmoqchimisiz")) {
      try {
        const data = await mainDelete<{ success: boolean }, {}>(
          id,
          ENDPOINTS.WORKS
        );
        if (data.success) {
          setData(
            "works",
            works.filter((item) => item._id !== id)
          );
        }
      } catch (error) {}
    }
  };

  const doneWorks =
    sector || sectorItem
      ? works.filter((item) => {
          if (sector && sectorItem) {
            return (
              item.sector._id === sector && item.sector_item._id === sectorItem
            );
          } else {
            return (
              item.sector._id === sector || item.sector_item._id === sectorItem
            );
          }
        })
      : works;

  return (
    <div className="mx-auto mt-5">
      <SectionTitle
        icon={mdiCheckAll}
        iconSize={32}
        main
        title={`Bajarilgan ishlar (${doneWorks.length})`}
      />

      <div className="relative overflow-x-auto shadow-md sm:rounded-lg mx-auto mt-5">
        <MyTable
          renderHeads={(key, cols, name) => {
            key;
            cols;
            return name;
          }}
          cols={[
            ["text", "Matn"],
            ["files", "Fayl"],
            ["sector", "Bo'lim"],
            ["sector_item", "Bo'lim yo'nalishi"],
            ["self_rate", "Qo'ygan bali"],
            ["given_rate", "Qo'yilgan ball"],
            ["max_rate", "Maksimal ball"],
            ["comment", "Izoh"],
            !deadlineOver ? ["editors", ""] : ["", ""],
          ]}
          renderSort={(key) => {
            if (key === "sector") {
              return (
                <Select
                  options={sectors.map((sector) => ({
                    ...sector,
                    value: sector._id,
                    label: sector.name,
                  }))}
                  onChange={(e) => {
                    setSector(e.target.value);
                    setPage(1);
                  }}
                  value={sector}
                  dfValue=""
                  dfValueMsg="Barchasi"
                  dfValueDisabled={false}
                />
              );
            }
            // if (key === "sector_item") {
            //   return (
            //     <Select
            //       options={(sector
            //         ? sectorItems.filter((s) => s.sector._id === sector)
            //         : sectorItems
            //       ).map((sector) => ({
            //         ...sector,
            //         value: sector._id,
            //         label: sector.name,
            //       }))}
            //       onChange={(e) => setSectorItem(e.target.value)}
            //       value={sectorItem}
            //       dfValue=""
            //       dfValueMsg="Barchasi"
            //       dfValueDisabled={false}
            //     />
            //   );
            // }
          }}
          render={(key, data) => {
            if (key === "given_rate") {
              return data["rated"] ? data["given_rate"] : "Baholanmagan";
            }
            if (key === "files") {
              return (
                <div className="flex flex-col gap-2">
                  {data[key].map((file, index: number) => (
                    <Link
                      className="max-w-[180px] text-ellipsis overflow-hidden"
                      key={index}
                      to={`https://kpi.jbnuu.uz/${file}`}
                    >
                      {file.split("uploads/")[1]}
                    </Link>
                  ))}
                </div>
              );
            }
            if (key === "sector" || key === "sector_item") {
              return sliceString(data[key]["name"]);
            }
            if (key === "max_rate") {
              return data["sector_item"]["rate"];
            }
            if (key === "editors") {
              return (
                !deadlineOver && (
                  <>
                    <Link className="block mb-2" to={`/works/edit/${data._id}`}>
                      <Icon
                        path={mdiPencil}
                        className="hover:scale-125 text-yellow-500 transition-transform"
                        size={24}
                      />
                    </Link>
                    <button>
                      <Icon
                        onClick={() => handleDelete(data._id)}
                        path={mdiDelete}
                        className="hover:scale-125 text-red-500 transition-transform"
                        size={24}
                      />
                    </button>
                  </>
                )
              );
            }
            return key
              ? typeof data[key] === "string"
                ? sliceString(data[key] as string)
                : data[key]
              : null;
          }}
          data={doneWorks.slice((page - 1) * limit, page * limit)}
          success
        />
      </div>
      {Math.ceil(total / limit) > 1 && (
        <Pagination
          allPages={Math.ceil(total / limit) || limit}
          setCurrentPage={setPage}
          currentPage={page}
        />
      )}
    </div>
  );
};

export default DoneWorks;
