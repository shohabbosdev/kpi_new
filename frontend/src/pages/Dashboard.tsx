import {
  mdiCheckboxMarkedCircleMinusOutline,
  mdiCheckboxMarkedCirclePlusOutline,
  mdiFingerprint,
  mdiPercentOutline,
} from "@mdi/js";
import Accordion from "../components/accordion";
import DashboardCard from "../components/DashboardCard";
import Loader from "../components/Loader";
import { sum } from "../utils/sum";
import useFetch from "../hooks/useFetch";
import { ENDPOINTS } from "../config/endpoints";
import { mainGet } from "../lib/main";
import deadlineOver from "../utils/deadlineOver";

const Dashboard = () => {
  const needs = {
    sectorItems: () => mainGet(ENDPOINTS.SECTOR_ITEMS),
    sectors: () => mainGet(ENDPOINTS.SECTORS),
    works: () => mainGet(ENDPOINTS.WORKS),
  };
  const store = useFetch<
    | "faculties"
    | "deadlineForTeacher"
    | "stats"
    | "chairs"
    | "deadlineForAssessor"
  >(needs);
  const { sectorItems, sectors, works, deadlineForTeacher: deadline } = store;

  if (works.loading || sectorItems.loading || sectors.loading) {
    return <Loader main />;
  }
  const deadlineOvered = deadlineOver({
    start_date: deadline.data.start_date,
    end_date: deadline.data.end_date,
  });

  const perCent = (works.data.length / sectorItems.data.length) * 100;
  const accPoints = sum(
    works.data,
    deadlineOvered ? "given_rate" : "self_rate"
  );
  const completed = accPoints > deadline.data.passing_rate;

  return works.error ? (
    <p>{works.error}</p>
  ) : (
    <>
      <div className="gap-6 justify-between grid grid-cols-3">
        <DashboardCard
          iconBgColor="bg-blue-100"
          iconColor="text-blue-600"
          text={`(${works.data.length}/${sectorItems.data.length}) bajarilgan`}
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
          // text={`${completed ? "bajarildi" : "bajarilmadi"}`}
          text="o'tish bali"
          title={`${deadline.data.passing_rate}`}
          icon={
            completed
              ? mdiCheckboxMarkedCirclePlusOutline
              : mdiCheckboxMarkedCircleMinusOutline
          }
        />
      </div>
      <Accordion />
    </>
  );
};

export default Dashboard;
