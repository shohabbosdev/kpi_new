import { mdiArrowRightBold, mdiFormatListChecks } from "@mdi/js";
import React, { ChangeEvent, useState } from "react";
import filterSectorItems from "../../../../utils/filterSectorItems";
import SectionTitle from "../../../../components/SectionTitle";
import Pagination from "../../../../components/Pagination";
import MyTable from "../../../../components/MyTable";
import Select from "../../../../components/Select";
import { Link } from "react-router-dom";
import sliceString from "../../../../utils/sliceString";
import Icon from "../../../../components/Icon";

interface Props {
  sectors: Sector[];
  sectorItems: SectorItems[];
  works: Works[];
  deadlineOver: boolean;
}

const UndoneWorks = ({ works, sectors, sectorItems, deadlineOver }: Props) => {
  const [sector, setSector] = useState("");

  const [filteredSectorItems, setFilteredSectorItems] = useState(
    filterSectorItems(sectorItems, works)
  );
  const total = (
    sector
      ? filteredSectorItems.filter((item) => item.sector._id === sector)
      : filteredSectorItems
  ).length;

  const limit = 5;
  const [page, setPage] = useState(1);

  React.useEffect(() => {
    setFilteredSectorItems(filterSectorItems(sectorItems, works));
  }, [works.length, sectorItems.length]);

  const handleSectorChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setSector(e.target.value);
    setPage(1);
  };

  const undoneWorks = sector
    ? filteredSectorItems.filter((item) => item.sector._id === sector)
    : filteredSectorItems;

  return (
    <div className="mx-auto mt-14">
      <SectionTitle
        icon={mdiFormatListChecks}
        iconSize={32}
        main
        title={`Bajarilmagan ishlar (${undoneWorks.length})`}
      />

      <div className="relative overflow-x-auto shadow-md sm:rounded-lg mx-auto mt-5">
        <MyTable
          renderHeads={(key, cols, name) => {
            key;
            cols;
            return name;
          }}
          cols={[
            ["sector", "Bo'lim"],
            ["name", "Bo'lim yo'nalishi"],
            ["rate", "Maksimal ball"],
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
                  onChange={handleSectorChange}
                  value={sector}
                  dfValue=""
                  dfValueMsg="Barchasi"
                  dfValueDisabled={false}
                />
              );
            }
          }}
          render={(key, data) => {
            if (key === "sector") {
              return sliceString(data[key]["name"]);
            }
            if (key === "editors") {
              return (
                !deadlineOver && (
                  <Link
                    to={`/works/create?sector=${data.sector._id}&sector_item=${data._id}`}
                    className="max-w-max flex gap-2 px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 font-semibold items-center "
                  >
                    Bajarish
                    <Icon path={mdiArrowRightBold} size={24} />
                  </Link>
                )
              );
            }
            return key
              ? typeof data[key] === "string"
                ? sliceString(data[key] as string)
                : data[key]
              : null;
          }}
          data={undoneWorks.slice((page - 1) * limit, page * limit)}
          success={false}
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

export default UndoneWorks;
