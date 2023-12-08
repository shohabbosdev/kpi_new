import { mdiChevronDown } from "@mdi/js";
import Icon from "../../../components/Icon";
import useStore from "../../../store";
import SectorAccordionContent from "./AccordionContent";
import calcSectorsRate from "../../../utils/calcSectorsRate";
import { sum } from "../../../utils/sum";
import deadlineOver from "../../../utils/deadlineOver";
import setProgressColor from "../../../utils/setProgressColor";

const AccordionItem = ({
  sector,
  stats,
}: {
  sector: Sector;
  stats: Statistics[];
}) => {
  const {
    chairs: { data: chairs },
    faculties: { data: faculties },
    deadlineForTeacher: {
      data: { passing_rate, start_date, end_date },
    },
    user,
  } = useStore();
  const filteredSectorItems = stats.filter((s) => s.sector === sector._id);
  const deadlineOvered = deadlineOver({ start_date, end_date });

  const currentRate =
    user.role === "chair_manager"
      ? sum(filteredSectorItems, deadlineOvered ? "given_rate" : "self_rate")
      : user.role === "faculty_manager"
      ? sum(filteredSectorItems, deadlineOvered ? "given_rate" : "self_rate") /
        chairs.filter((c) => c.faculty._id === filteredSectorItems[0]?.faculty)
          .length
      : calcSectorsRate(faculties, chairs, filteredSectorItems, deadlineOvered);

  return (
    <>
      <input type="checkbox" className="accordion-checkbox" id={sector._id} />
      <label
        className="grid grid-cols-5 p-3 accordion-item gap-2"
        htmlFor={sector._id}
      >
        <div className="flex gap-1 items-center col-span-2">
          <span className="overflow-hidden text-ellipsis whitespace-nowrap font-medium">
            {sector.name}
          </span>
        </div>
        <progress
          className={`w-4/5 self-center rounded-full overflow-hidden h-3 ${setProgressColor(
            currentRate / sector.rate,
            passing_rate / 100 || 1
          )} col-span-1`}
          max={sector.rate}
          value={currentRate}
        ></progress>
        <span className="col-span-1">{currentRate.toFixed(2)}</span>
        <div className="col-span-1 flex justify-between gap-5 accordion-icon">
          <span>{sector.rate}</span>
          <Icon path={mdiChevronDown} size={18} />
        </div>
      </label>
      <SectorAccordionContent
        statItems={filteredSectorItems}
        sector_id={sector._id}
      />
    </>
  );
};

export default AccordionItem;
