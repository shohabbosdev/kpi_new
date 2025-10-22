import Sector from "./sector";
import Loader from "../../components/Loader";
import useFetch from "../../hooks/useFetch";
import Faculty from "./faculty";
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
import { mainGet } from "../../lib/main";
import { ENDPOINTS } from "../../config/endpoints";
import deadlineOver from "../../utils/deadlineOver";
import useStore from "../../store";

const Statistics = () => {
  const { user } = useStore();
  const needs = {
    chairs: () => mainGet(ENDPOINTS.CHAIRS),
    sectors: () => mainGet(ENDPOINTS.SECTORS),
    stats: () =>
      mainGet(
        ENDPOINTS.STATISTICS,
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
    sectorItems: () => mainGet(ENDPOINTS.SECTOR_ITEMS),
    faculties: () => mainGet(ENDPOINTS.FACULTIES),
  };
  const store = useFetch<
    | "chairs"
    | "sectors"
    | "stats"
    | "sectorItems"
    | "faculties"
    | "deadlineForTeacher"
    | "works"
    | "deadlineForAssessor"
    | "counts"
  >(needs);
  const {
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

  const deadlineOvered = deadlineOver({
    start_date: deadline.start_date,
    end_date: deadline.end_date,
  });

  const currentRate =
    user.role === "chair_manager"
      ? sum(statItems, deadlineOvered ? "given_rate" : "self_rate")
      : user.role === "faculty_manager"
      ? sum(statItems, deadlineOvered ? "given_rate" : "self_rate") /
        chairs.filter((c: any) => c.faculty._id === statItems[0]?.faculty).length
      : calcSectorsRate(faculties, chairs, statItems, deadlineOvered);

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
          text="O'tish bali"
          title={`${
            user.role === "manager"
              ? sectors.find((s: any) => s._id === user.sector)?.rate || 0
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