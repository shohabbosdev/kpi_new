import { Location } from "react-router-dom";

const getSearchParams = (location: Location<any>) => {
  const searchParams = new URLSearchParams(location.search);
  return Object.fromEntries(searchParams.entries());
};

export default getSearchParams;
