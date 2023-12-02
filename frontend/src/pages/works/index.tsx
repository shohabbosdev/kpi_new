import getSectors from "../../lib/getSectors";
import getSectorItems from "../../lib/getSectorItems";
import getWorks from "../../lib/getWorks";
import DoneWorks from "./components/DoneWorks";
import UndoneWorks from "./components/UndoneWorks";
import Loader from "../../components/Loader";
import useFetch from "../../hooks/useFetch";

// type Key = "sectors" | "sectorItems" | "works";

// const fetchData = async (
//   setData: <Type extends StoreKeyOf>(
//     key: Type,
//     data: StoreProps[Type]["data"]
//   ) => void,
//   setError: (error: string | null, key: Key | Key[]) => void
// ) => {
//   try {
//     const worksData = getWorks({});
//     const sectorsData = getSectors();
//     const sectorItemsData = getSectorItems();
//     const [sectors, sectorItems, data]: [
//       sectors: Sector[],
//       sectorItems: SectorItems[],
//       data: { works: Works[] }
//     ] = await Promise.all([sectorsData, sectorItemsData, worksData]);

//     setData("sectors", sectors);
//     setData("sectorItems", sectorItems);
//     setData("works", data.works);
//   } catch (error: any) {
//     setError(
//       typeof error?.response?.data === "string"
//         ? error?.response?.data
//         : error?.response?.data?.msg,
//       ["works", "sectorItems", "sectors"]
//     );
//     console.log("error:", error);
//   }
// };

const Works = () => {
  const needs = {
    sectors: getSectors,
    sectorItems: getSectorItems,
    works: getWorks,
  };

  const store = useFetch<
    | "stats"
    | "chairs"
    | "faculties"
    | "deadlineForTeacher"
    | "deadlineForAssessor"
  >(needs);
  // const store = useStore();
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

  // const filteredKeys = filterKeys(store, needs) as any as Keys<
  //   "stats" | "chairs" | "faculties" | "deadline"
  // >[];

  // React.useEffect(() => {
  //   const promises = filteredKeys.map((key) => needs[key]());
  //   filteredKeys.forEach((key) => {
  //     setLoading(key);
  //   });
  //   Promise.all(promises)
  //     .then((results) => {
  //       results.forEach((result: any, index) => {
  //         const key = filteredKeys[index];
  //         if (key === "works") {
  //           setData(key!, result.works);
  //         } else {
  //           setData(key!, result as any);
  //         }
  //       });
  //     })
  //     .catch((error) => {
  //       filteredKeys.forEach((key) => {
  //         setError(
  //           error.response.data.msg ||
  //             error.response.data ||
  //             "No'malum xatolik",
  //           key
  //         );
  //       });
  //     });
  //   // setLoading(["sectors", "sectorItems", "works"]);
  //   // fetchData(setData, setError);
  // }, []);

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
  let now = new Date().getTime();
  const deadlineOver = now > end_date + 86400000;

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
