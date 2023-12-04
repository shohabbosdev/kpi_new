import CreateForm from "./CreateForm";
import { useLocation } from "react-router-dom";
import getSearchParams from "../../../utils/getSearchParams";
import Loader from "../../../components/Loader";
import useFetch from "../../../hooks/useFetch";
import { mainGet } from "../../../lib/main";
import { ENDPOINTS } from "../../../config/endpoints";

const CreateWorkPage = () => {
  const location = useLocation();
  const { sector, sector_item } = getSearchParams(location);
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
    sectors: { loading: sectorsLoading },
    sectorItems: { loading: sectorItemsLoading },
    works: { loading: worksLoading },
  } = store;

  if (sectorItemsLoading || sectorsLoading || worksLoading) {
    return <Loader main />;
  }

  return (
    <div className="container mx-auto my-10">
      <h3 className="mb-8 text-5xl font-medium">Ish qo'shish</h3>
      <CreateForm
        sector_id={sector as string}
        sector_item_id={sector_item as string}
      />
    </div>
  );
};

export default CreateWorkPage;
