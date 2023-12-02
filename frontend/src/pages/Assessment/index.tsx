import Assessed from "./assessed";
import NotAssessed from "./not-assessed";

import getWorks from "../../lib/getWorks";
import Loader from "../../components/Loader";
import React from "react";
import getSectors from "../../lib/getSectors";
import useFetch from "../../hooks/useFetch";

const fetchData = async <T,>(
  params: T,
  setData: React.Dispatch<
    React.SetStateAction<{
      assessed: Works[];
      notAssessed: Works[];
    }>
  >,
  setLoading: React.Dispatch<
    React.SetStateAction<{
      assessedLoading: boolean;
      notAssessedLoading: boolean;
    }>
  >,
  setError: (value: null | string) => void,
  key: "assessed" | "notAssessed",
  setTotal: React.Dispatch<
    React.SetStateAction<{ assessed: number; notAssessed: number }>
  >
) => {
  setLoading((prev) => ({
    ...prev,
    [`${key}Loading`]: true,
  }));
  try {
    const data = await getWorks(params);
    setData((prev) => ({
      ...prev,
      [key]: data.works,
    }));
    setTotal((prev) => ({
      ...prev,
      [key]: data.total,
    }));
  } catch (error) {
    console.log(error);
    setError(error as string);
  } finally {
    setLoading((prev) => ({
      ...prev,
      [`${key}Loading`]: false,
    }));
  }
};

const Assessment = () => {
  const [notAssessedParams, setNotAssessedParams] = React.useState({
    rated: false,
    page: 1,
    limit: 5,
    sector: "",
    capacity: "all",
  });
  const [assessedParams, setAssessedParams] = React.useState({
    rated: true,
    page: 1,
    limit: 5,
    sector: "",
    capacity: "all",
  });
  const [{ assessed, notAssessed }, setWorks] = React.useState<{
    assessed: Works[];
    notAssessed: Works[];
  }>({
    assessed: [],
    notAssessed: [],
  });
  const [{ assessedLoading, notAssessedLoading }, setLoading] = React.useState<{
    assessedLoading: boolean;
    notAssessedLoading: boolean;
  }>({
    assessedLoading: true,
    notAssessedLoading: true,
  });
  const [error, setError] = React.useState<null | string>(null);
  const [total, setTotal] = React.useState<{
    assessed: number;
    notAssessed: number;
  }>({ assessed: 0, notAssessed: 0 });
  const needs = {
    sectors: getSectors,
  };
  const store = useFetch<
    | "sectorItems"
    | "deadlineForTeacher"
    | "stats"
    | "works"
    | "faculties"
    | "chairs"
    | "deadlineForAssessor"
  >(needs);
  const {
    sectors: { data: sectors, loading: sectorsLoading, error: sectorsError },
    deadlineForAssessor: { data: deadline },
  } = store;

  // React.useEffect(() => {
  //   if (!sectors.length) {
  //     setStoreLoading("sectors");
  //     (async () => {
  //       try {
  //         const sectors = await getSectors();
  //         setData("sectors", sectors);
  //       } catch (error: any) {
  //         setStoreError(error.response.data.msg || "Xatolik", "sectors");
  //       }
  //     })();
  //   }
  // }, []);

  React.useEffect(() => {
    fetchData(
      notAssessedParams,
      setWorks,
      setLoading,
      setError,
      "notAssessed",
      setTotal
    );
  }, [notAssessedParams.page, notAssessedParams.sector]);

  React.useEffect(() => {
    fetchData(
      assessedParams,
      setWorks,
      setLoading,
      setError,
      "assessed",
      setTotal
    );
  }, [assessedParams.page, assessedParams.sector]);

  if (assessedLoading || notAssessedLoading || sectorsLoading) {
    return <Loader main />;
  }

  if (error || sectorsError || sectorsLoading) {
    return <p>{error || sectorsError}</p>;
  }

  let end_date = new Date(deadline.end_date).getTime();
  let now = new Date().getTime();
  const deadlineOver = now > end_date + 86400000;

  return (
    <>
      <NotAssessed
        deadlineOver={deadlineOver}
        params={notAssessedParams}
        sectors={sectors}
        setParams={setNotAssessedParams}
        works={notAssessed}
        total={total.notAssessed}
      />
      <Assessed
        deadlineOver={deadlineOver}
        params={assessedParams}
        sectors={sectors}
        setParams={setAssessedParams}
        works={assessed}
        total={total.assessed}
      />
    </>
  );
};

export default Assessment;
