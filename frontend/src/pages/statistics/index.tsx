import Sector from "./sector";
import getSectors from "../../lib/getSectors";
import Loader from "../../components/Loader";
import getChairs from "../../lib/getChairs";
import getStats from "../../lib/getStats";
import getSectorItems from "../../lib/getSectorItems";
import useFetch from "../../hooks/useFetch";
import Faculty from "./faculty";
import getFaculties from "../../lib/getFaculties";
import Chair from "./chair";
import DashboardCard from "../../components/DashboardCard";
import {
  mdiCheckboxMarkedCircleMinusOutline,
  mdiCheckboxMarkedCirclePlusOutline,
  mdiFingerprint,
  mdiPercentOutline,
} from "@mdi/js";
import calcSectorsRate from "../../utils/calcSectorsRate";
import { sum } from "../../utils/sum";

const Statistics = () => {
  const needs = {
    chairs: getChairs,
    sectors: getSectors,
    stats: () =>
      getStats(
        user.role === "manager"
          ? { sector: user.sector }
          : user.role === "faculty_manager"
          ? { faculty: user.faculty?._id ? user.faculty._id : user.faculty }
          : user.role === "chair_manager"
          ? {
              faculty: user.faculty?._id ? user.faculty._id : user.faculty,
              chair: user.chair?._id ? user.chair._id : user.chair,
            }
          : {}
      ),
    sectorItems: getSectorItems,
    faculties: getFaculties,
  };
  const store = useFetch<
    "deadlineForTeacher" | "works" | "deadlineForAssessor"
  >(needs);
  const {
    user,
    faculties: {
      loading: facultiesLoading,
      error: facultiesError,
      data: faculties,
    },
    chairs: { loading: chairsLoading, error: chairsError, data: chairs },
    sectorItems: { loading: sectorItemsLoading, error: sectorItemsError },
    sectors: { loading: sectorsLoading, error: sectorsError, data: sectors },
    stats: { loading: statsLoading, error: statsError, data: statItems },
    deadlineForTeacher: { data: deadline },
    counts: {
      sectorItems: sectorItemsCount,
      teachers: teachersCount,
      works: worksCount,
    },
  } = store;

  const currentRate =
    user.role === "chair_manager"
      ? sum(statItems, "given_rate")
      : user.role === "faculty_manager"
      ? sum(statItems, "given_rate") /
        chairs.filter((c) => c.faculty._id === statItems[0]?.faculty).length
      : calcSectorsRate(faculties, chairs, statItems);

  if (
    sectorsLoading ||
    sectorItemsLoading ||
    statsLoading ||
    chairsLoading ||
    facultiesLoading
  ) {
    return <Loader main />;
  }

  if (
    sectorsError ||
    sectorItemsError ||
    statsError ||
    chairsError ||
    facultiesError
  ) {
    return (
      <h3 className="text-5xl text-red-500">
        {sectorsError ||
          sectorItemsError ||
          statsError ||
          chairsError ||
          facultiesError}
      </h3>
    );
  }

  return (
    <div className="my-5">
      <div className="gap-6 justify-between grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <DashboardCard
          iconBgColor="bg-blue-100"
          iconColor="text-blue-600"
          text={`(${worksCount}/${
            sectorItemsCount * teachersCount
          }) bajarilgan`}
          title={`${(
            (worksCount * 100) /
            (sectorItemsCount * teachersCount)
          ).toFixed(1)}%`}
          icon={mdiPercentOutline}
        />
        <DashboardCard
          text={`O'rtacha to'plangan ball`}
          title={`${currentRate.toFixed(2)}`}
          icon={mdiFingerprint}
        />
        <DashboardCard
          iconBgColor={
            currentRate >= deadline.passing_rate ? "bg-green-100" : "bg-red-100"
          }
          iconColor={
            currentRate >= deadline.passing_rate
              ? "text-green-600"
              : "text-red-600"
          }
          // text={`${completed ? "bajarildi" : "bajarilmadi"}`}
          text="o'tish bali"
          title={`${
            user.role === "manager"
              ? sectors.find((s) => s._id === user.sector)?.rate || 0
              : deadline.passing_rate
          }`}
          icon={
            false
              ? mdiCheckboxMarkedCirclePlusOutline
              : mdiCheckboxMarkedCircleMinusOutline
          }
        />
      </div>
      <Sector />
      {user.role !== "chair_manager" && (
        <>
          {user.role !== "faculty_manager" && <Faculty />}
          <Chair />
        </>
      )}
    </div>
  );
};

export default Statistics;
