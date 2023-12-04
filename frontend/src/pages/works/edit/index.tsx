import EditForm from "./EditForm";
import { useParams } from "react-router-dom";
import React from "react";
import Loader from "../../../components/Loader";
import useFetch from "../../../hooks/useFetch";
import { mainGet, mainGetOne } from "../../../lib/main";
import { ENDPOINTS } from "../../../config/endpoints";

const fetchData = async (
  setWork: (value: Works) => void,
  id: string,
  setLoading: (value: boolean) => void,
  setError: (value: null | string) => void
) => {
  try {
    setLoading(true);
    const work = await mainGetOne<Works, {}>(id as string, ENDPOINTS.WORKS);

    setWork(work);
  } catch (error: any) {
    console.log(error);
    setError(error.response.data?.msg || "No'malum xatolik");
  } finally {
    setLoading(false);
  }
};

const EditWorkPage = () => {
  const [mainLoading, setMainLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | null>(null);

  const { id } = useParams();
  const [work, setWork] = React.useState<Works>({} as Works);

  const needs = {
    sectorItems: () => mainGet(ENDPOINTS.SECTOR_ITEMS),
    sectors: () => mainGet(ENDPOINTS.SECTORS),
  };
  const store = useFetch<
    | "faculties"
    | "deadlineForTeacher"
    | "stats"
    | "chairs"
    | "deadlineForAssessor"
    | "works"
  >(needs);

  const {
    sectors: { data: sectors },
    sectorItems: { data: sectorItems },
    works: { data: works },
    setData,
  } = store;

  React.useEffect(() => {
    fetchData(setWork, id as string, setMainLoading, setError);
  }, []);

  if (mainLoading) {
    return <Loader main />;
  }

  if (error) {
    return (
      <div className="container mx-auto my-10">
        <h3 className="mb-8 text-5xl font-medium">Edit work</h3>
        <p className="text-red-500 text-3xl">{error}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto my-10">
      <h3 className="mb-8 text-5xl font-medium">Edit work</h3>
      {!!Object.keys(work).length && (
        <EditForm
          sectorItems={sectorItems}
          sectors={sectors}
          work={work}
          works={works}
          setData={setData}
          id={id!}
        />
      )}
    </div>
  );
};

export default EditWorkPage;
