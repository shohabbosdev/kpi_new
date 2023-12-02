import { useLayoutEffect } from "react";
import useStore from "../store";
import filterKeys from "../utils/filterKeys";
import { Keys } from "../utils/StoreKeys";

const useFetch = <T>(needs: {
  [key in Keys<T>]: () => void;
}) => {
  const store = useStore();
  const { setLoading, setData, setError, setCounts } = store;

  const filteredKeys = filterKeys(store, needs) as any as Keys<T>[];

  useLayoutEffect(() => {
    const promises = filteredKeys.map((key) => needs[key]());
    setLoading(filteredKeys);
    Promise.all(promises)
      .then((results) => {
        results.forEach((result: any, index) => {
          const key = filteredKeys[index];
          if (key === "works") {
            setData(key, result.works);
          } else if (key === "stats") {
            setData(key, result.statistics);
            setCounts({
              works: result.worksCount,
              sectorItems: result.sectorItemsCount,
              teachers: result.teachersCount,
            });
          } else {
            setData(key!, result);
          }
        });
      })
      .catch((error) => {
        setError(
          error.response?.data.msg ||
            error.response?.data ||
            "No'malum xatolik",
          filteredKeys
        );
      });
  }, []);

  return store;
};

export default useFetch;
