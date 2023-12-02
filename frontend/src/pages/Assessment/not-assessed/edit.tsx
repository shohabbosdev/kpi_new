import React from "react";
import { useParams } from "react-router-dom";
import getWork from "../../../lib/getWork";
import getSectors from "../../../lib/getSectors";
import getSectorItems from "../../../lib/getSectorItems";
import EditForm from "./EditForm";
import Loader from "../../../components/Loader";
import useFetch from "../../../hooks/useFetch";

const SetAssessment = () => {
  const { id } = useParams();
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState("");
  const [work, setWork] = React.useState<Works>({} as Works);
  const needs = {
    sectors: getSectors,
    sectorItems: getSectorItems,
  };
  const store = useFetch<
    | "deadlineForTeacher"
    | "faculties"
    | "chairs"
    | "stats"
    | "works"
    | "deadlineForAssessor"
  >(needs);
  const { sectors, sectorItems } = store;
  React.useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const work = await getWork(id as string);
        setWork(work);
      } catch (error: any) {
        console.log(error);
        setError(error);
      } finally {
        setLoading(false);
      }

      // if (!sectors.data.length) {
      //   setStoreLoading("sectors");
      //   try {
      //     const data = await getSectors();
      //     setData("sectors", data);
      //   } catch (error: any) {
      //     setStoreError(
      //       error.response.data || error.response.data.msg,
      //       "sectors"
      //     );
      //   }
      // }

      // if (!sectorItems.data.length) {
      //   setStoreLoading("sectorItems");
      //   try {
      //     const data = await getSectorItems();
      //     setData("sectorItems", data);
      //   } catch (error: any) {
      //     setStoreError(
      //       error.response.data || error.response.data.msg,
      //       "sectors"
      //     );
      //   }
      // }
    })();
  }, []);

  if (loading) {
    return <Loader main />;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="container mx-auto my-10">
      <h3 className="mb-8 text-5xl font-medium">Edit work</h3>
      {!!Object.keys(work).length && (
        <EditForm
          id={id || ""}
          sectorItems={sectorItems.data}
          sectors={sectors.data}
          work={work}
        />
      )}
    </div>
  );
};

export default SetAssessment;
