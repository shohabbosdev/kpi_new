import React from "react";
import SectionTitle from "../../../components/SectionTitle";
import { mdiCheckAll, mdiPencil } from "@mdi/js";
import MyTable from "../../../components/MyTable";
import { Link } from "react-router-dom";
import Icon from "../../../components/Icon";
import sliceString from "../../../utils/sliceString";
import Pagination from "../../../components/Pagination";

interface Params {
  rated: boolean;
  page: number;
  limit: number;
  capacity: string;
}

interface Props {
  params: Params;
  works: Works[];
  setParams: React.Dispatch<React.SetStateAction<Params>>;
  total: number;
  deadlineOver: boolean;
}

const Assessed = ({ params, works, setParams, total, deadlineOver }: Props) => {
  return (
    <div className="mx-auto mt-14">
      <SectionTitle
        title="Baholangan ishlar"
        main
        icon={mdiCheckAll}
        iconSize={32}
      />
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg mx-auto mt-5">
        <MyTable
          renderHeads={(key, cols, name) => {
            key;
            cols;
            return name;
          }}
          success
          cols={[
            ["text", "Text"],
            // ["files", "File"],
            ["sector", "Bo'lim"],
            ["sector_item", "Bo'lim yo'nalishi"],
            ["user", "Bajaruvchi"],
            ["given_rate", "Qo'yilgan ball"],
            ["max_rate", "Max ball"],
            !deadlineOver ? ["editors", ""] : ["", ""],
          ]}
          // renderSort={(key) => {
          //   if (key === "sector") {
          //     return (
          //       <Select
          //         options={sectors.map((sector) => ({
          //           ...sector,
          //           value: sector._id,
          //           label: sector.name,
          //         }))}
          //         onChange={(e) =>
          //           setParams((prev) => ({
          //             ...prev,
          //             sector: e.target.value,
          //             page: 1,
          //           }))
          //         }
          //         value={params.sector}
          //         dfValue=""
          //         dfValueMsg="Barchasi"
          //         dfValueDisabled={false}
          //       />
          //     );
          //   }
          // }}
          render={(key, data) => {
            if (key === "user") {
              return data[key].fullName;
            }
            // if (key === "files") {
            //   return (
            //     <div className="flex flex-col gap-2">
            //       {data[key].map((file, index: number) => (
            //         <Link
            //           className="max-w-[180px] text-ellipsis overflow-hidden"
            //           key={index}
            //           to={`https://tsc.jbnuu.uz/${file}`}
            //         >
            //           {file.split("uploads/")[1]}
            //         </Link>
            //       ))}
            //     </div>
            //   );
            // }
            if (key === "sector" || key === "sector_item") {
              return sliceString(data[key]["name"]);
            }
            if (key === "max_rate") {
              return data["sector_item"]["rate"];
            }
            if (key === "editors") {
              return (
                <Link className="block mb-2" to={`/assessment/${data._id}`}>
                  <Icon
                    path={mdiPencil}
                    className="hover:scale-125 text-yellow-500 transition-transform"
                    size={24}
                  />
                </Link>
              );
            }
            return key
              ? typeof data[key] === "string"
                ? sliceString(data[key] as string)
                : data[key]
              : null;
          }}
          data={works}
        />
      </div>
      {Math.ceil(total / params.limit) > 1 && (
        <Pagination
          allPages={Math.ceil(total / params.limit) || params.limit}
          setCurrentPage={(page: number) =>
            setParams((prev) => ({
              ...prev,
              page,
            }))
          }
          currentPage={params.page}
        />
      )}
    </div>
  );
};

export default Assessed;
