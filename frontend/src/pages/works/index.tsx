import DoneWorks from "./components/DoneWorks";
import UndoneWorks from "./components/UndoneWorks";
import Loader from "../../components/Loader";
import useFetch from "../../hooks/useFetch";
import { mainGet } from "../../lib/main";
import { ENDPOINTS } from "../../config/endpoints";

const Works = () => {
  const needs = {
    sectors: () => mainGet(ENDPOINTS.SECTORS),
    sectorItems: () => mainGet(ENDPOINTS.SECTOR_ITEMS),
    works: () => mainGet(ENDPOINTS.WORKS),
  };

  const store = useFetch<
    | "stats"
    | "chairs"
    | "faculties"
    | "deadlineForTeacher"
    | "deadlineForAssessor"
  >(needs);
  const {
    sectors: { data: sectors, loading: sectorsLoading, error: sectorsError },
    sectorItems: {
      data: sectorItems,
      loading: sectorItemsLoading,
      error: sectorItemsError,
    },
    works: { data: works, loading: worksLoading, error: worksError },
    deadlineForTeacher: { data: deadline },
  } = store;

  if (sectorsLoading || sectorItemsLoading || worksLoading) {
    return <Loader main />;
  }

  if (worksError || sectorsError || sectorItemsError) {
    return (
      <h3 className="text-5xl text-red-500">
        {worksError || sectorItemsError || sectorsError}
      </h3>
    );
  }

  let end_date = new Date(deadline.end_date).getTime();
  let start_date = new Date(deadline.start_date).getTime();
  let now = new Date().getTime();
  const deadlineOver = now > end_date + 86400000 || now < start_date;

  return (
    <>
      <DoneWorks sectors={sectors} works={works} deadlineOver={deadlineOver} />
      <UndoneWorks
        sectors={sectors}
        sectorItems={sectorItems}
        works={works}
        deadlineOver={deadlineOver}
      />
    </>
  );
};

export default Works;
