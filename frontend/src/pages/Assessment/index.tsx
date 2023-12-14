import React from "react";

import Assessed from "./assessed";
import NotAssessed from "./not-assessed";
import Loader from "../../components/Loader";
import { mainGet } from "../../lib/main";
import { ENDPOINTS } from "../../config/endpoints";
import deadlineOver from "../../utils/deadlineOver";
import useStore from "../../store";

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
    const data = await mainGet<
      {
        total: number;
        works: Works[];
      },
      typeof params
    >(ENDPOINTS.WORKS, params);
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
  // const needs = {
  //   sectors: () => mainGet(ENDPOINTS.SECTORS),
  // };
  // const store = useFetch<
  //   | "sectorItems"
  //   | "deadlineForTeacher"
  //   | "stats"
  //   | "works"
  //   | "faculties"
  //   | "chairs"
  //   | "deadlineForAssessor"
  // >(needs);
  const {
    user,
    deadlineForAssessor: { data: deadline },
  } = useStore();

  const [notAssessedParams, setNotAssessedParams] = React.useState({
    rated: false,
    page: 1,
    limit: 5,
    capacity: "all",
  });
  const [assessedParams, setAssessedParams] = React.useState({
    rated: true,
    page: 1,
    limit: 5,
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

  React.useEffect(() => {
    fetchData(
      { ...notAssessedParams, sector: user.sector },
      setWorks,
      setLoading,
      setError,
      "notAssessed",
      setTotal
    );
  }, [notAssessedParams.page]);

  React.useEffect(() => {
    fetchData(
      { ...assessedParams, sector: user.sector },
      setWorks,
      setLoading,
      setError,
      "assessed",
      setTotal
    );
  }, [assessedParams.page]);

  if (assessedLoading || notAssessedLoading) {
    return <Loader main />;
  }

  if (error) {
    return <p>{error}</p>;
  }

  const deadlineOvered = deadlineOver({
    start_date: deadline.start_date,
    end_date: deadline.end_date,
  });

  return (
    <>
      <NotAssessed
        deadlineOver={deadlineOvered}
        params={notAssessedParams}
        setParams={setNotAssessedParams}
        works={notAssessed}
        total={total.notAssessed}
      />
      <Assessed
        deadlineOver={deadlineOvered}
        params={assessedParams}
        setParams={setAssessedParams}
        works={assessed}
        total={total.assessed}
      />
    </>
  );
};

export default Assessment;
