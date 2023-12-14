import React from "react";
import SectionTitle from "../../../components/SectionTitle";
import { mdiArrowRightBold, mdiFormatListChecks } from "@mdi/js";
import MyTable from "../../../components/MyTable";
import { Link } from "react-router-dom";
import sliceString from "../../../utils/sliceString";
import Icon from "../../../components/Icon";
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

const NotAssessed = ({
  deadlineOver,
  params,
  works,
  setParams,
  total,
}: Props) => {
  const limit = 5;

  return (
    <div className="mx-auto mt-5">
      <SectionTitle
        title="Baholanmagan ishlar"
        main
        icon={mdiFormatListChecks}
        iconSize={32}
      />
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg mx-auto mt-5">
        <MyTable
          renderHeads={(key, cols, name) => {
            key;
            cols;
            return name;
          }}
          success={false}
          cols={[
            ["text", "Text"],
            // ["files", "File"],
            ["sector", "Bo'lim"],
            ["sector_item", "Bo'lim yo'nalishi"],
            ["user", "Bajaruvchi"],
            ["self_rate", "Qo'ygan bali"],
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
              return data["user"]["fullName"];
            }
            // if (key === "files") {
            //   return (
            //     <div className="flex flex-col gap-2">
            //       {data[key].map((file, index) => (
            //         <Link
            //           className="max-w-[180px] text-ellipsis overflow-hidden"
            //           key={index}
            //           target="_blank"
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
                <Link
                  to={`/assessment/${data._id}`}
                  className="max-w-max flex gap-2 px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 font-semibold items-center "
                >
                  Baholash
                  <Icon path={mdiArrowRightBold} size={24} />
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
      {Math.ceil(total / limit) > 1 && (
        <Pagination
          allPages={Math.ceil(total / limit) || limit}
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

export default NotAssessed;
