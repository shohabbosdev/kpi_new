import React from "react";
import { useParams } from "react-router-dom";
import {
  mdiCheckboxMarkedCircleMinusOutline,
  mdiCheckboxMarkedCirclePlusOutline,
  mdiFingerprint,
  mdiPercentOutline,
} from "@mdi/js";

import { authGetOne } from "../../lib/auth";
import Loader from "../../components/Loader";
import avatar from "../../assets/avater.png";
import DashboardCard from "../../components/DashboardCard";
import useFetch from "../../hooks/useFetch";
import Accordion from "./Accordion";
import { sum } from "../../utils/sum";
import { mainGet } from "../../lib/main";
import { ENDPOINTS } from "../../config/endpoints";
import deadlineOver from "../../utils/deadlineOver";

const Detail = () => {
  const { id } = useParams();
  const [user, setUser] = React.useState<User | null>(null);
  const [works, setWorks] = React.useState<Works[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  const needs = {
    sectorItems: () => mainGet(ENDPOINTS.SECTOR_ITEMS),
    sectors: () => mainGet(ENDPOINTS.SECTORS),
  };
  const store = useFetch<
    | "deadlineForTeacher"
    | "stats"
    | "works"
    | "chairs"
    | "faculties"
    | "deadlineForAssessor"
  >(needs);
  const { sectorItems, deadlineForTeacher: deadline } = store;

  React.useEffect(() => {
    setLoading(true);
    authGetOne<{ user: User; works?: Works[] }, { works: boolean }>(
      id as string,
      ENDPOINTS.USERS,
      { works: true }
    )
      .then((res) => {
        setUser(res.user);
        setWorks(res.works!);
      })
      .catch((error) => {
        setError(error.response.data.msg || "No'malum xatolik");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading || sectorItems.loading) {
    return <Loader main />;
  }
  const deadlineOvered = deadlineOver({
    start_date: deadline.data.start_date,
    end_date: deadline.data.end_date,
  });
  const perCent = (works.length / sectorItems.data.length) * 100;
  const accPoints = sum(works, deadlineOvered ? "given_rate" : "self_rate");
  const completed = accPoints > deadline.data.passing_rate;

  return error ? (
    <h1>{error}</h1>
  ) : (
    user && (
      <section className="py-5">
        <div className="flex justify-center">
          <img
            className="w-48 h-48 object-cover object-center rounded-full border border-gray-400 p-[1px]"
            src={user.avatar ? user.avatar : avatar}
            alt=""
          />
        </div>
        <div className="gap-6 my-5 justify-between grid grid-cols-3">
          <DashboardCard
            iconBgColor="bg-blue-100"
            iconColor="text-blue-600"
            text={`(${works.length}/${sectorItems.data.length}) bajarilgan`}
            title={`${perCent.toFixed(1)}%`}
            icon={mdiPercentOutline}
          />
          <DashboardCard
            text={`ball to'plandi`}
            title={`${accPoints}`}
            icon={mdiFingerprint}
          />
          <DashboardCard
            iconBgColor={completed ? "bg-green-100" : "bg-red-100"}
            iconColor={completed ? "text-green-600" : "text-red-600"}
            text="o'tish bali"
            title={`${deadline.data.passing_rate}`}
            icon={
              completed
                ? mdiCheckboxMarkedCirclePlusOutline
                : mdiCheckboxMarkedCircleMinusOutline
            }
          />
        </div>

        <div className="text-xl">
          <h3 className="text-2xl text-center font-semibold leading-normal mb-2 text-gray-800">
            {user.fullName}
          </h3>
          <p className="text-center">
            <b>Fakultet: </b> {user.faculty.name}
          </p>
          <p className="text-center">
            <b>Kafedra: </b> {user.chair.name}
          </p>
          <p className="text-center">
            <b>Lavozim: </b> {user.post}
          </p>
        </div>
        <Accordion works={works} />
      </section>
    )
  );
};

export default Detail;
