import DoneWorks from "./components/DoneWorks";
import UndoneWorks from "./components/UndoneWorks";
import Loader from "../../components/Loader";
import useFetch from "../../hooks/useFetch";
import { mainGet } from "../../lib/main";
import { ENDPOINTS } from "../../config/endpoints";
import deadlineOver from "../../utils/deadlineOver";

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

  const deadlineOvered = deadlineOver({
    start_date: deadline.start_date,
    end_date: deadline.end_date,
  });

  return (
    <>
      <DoneWorks
        sectors={sectors}
        works={works}
        deadlineOver={deadlineOvered}
      />
      <UndoneWorks
        sectors={sectors}
        sectorItems={sectorItems}
        works={works}
        deadlineOver={deadlineOvered}
      />
    </>
  );
};

export default Works;
