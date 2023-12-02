import getSectorItems from "../../../lib/getSectorItems";
import getSectors from "../../../lib/getSectors";
import getWorks from "../../../lib/getWorks";
import CreateForm from "./CreateForm";
import { useLocation } from "react-router-dom";
import getSearchParams from "../../../utils/getSearchParams";
import Loader from "../../../components/Loader";
import useFetch from "../../../hooks/useFetch";

// const fetchData = async (
//   setSectors: (value: Sector[]) => void,
//   setSectorItems: (value: SectorItems[]) => void,
//   setWorks: (value: Works[]) => void
// ) => {
//   const worksData = getWorks({});
//   const sectorsData = getSectors();
//   const sectorItemsData = getSectorItems();
//   const [sectors, sectorItems, data]: [
//     sectors: Sector[],
//     sectorItems: SectorItems[],
//     data: { works: Works[] }
//   ] = await Promise.all([sectorsData, sectorItemsData, worksData]);

//   setSectors(sectors);
//   setSectorItems(sectorItems);
//   setWorks(data.works);
// };

const CreateWorkPage = () => {
  const location = useLocation();
  const { sector, sector_item } = getSearchParams(location);
  const needs = {
    sectors: getSectors,
    sectorItems: getSectorItems,
    works: getWorks,
  };

  // const store = useStore();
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

  // const filteredKeys = filterKeys(store, needs) as any as Keys<
  //   "stats" | "chairs" | "faculties" | "deadline"
  // >[];

  // const [sectors, setSectors] = React.useState<Sector[]>([]);
  // const [sectorItems, setSectorItems] = React.useState<SectorItems[]>([]);
  // const [works, setWorks] = React.useState<Works[]>([]);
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
  //   // fetchData(setSectors, setSectorItems, setWorks);
  // }, []);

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
