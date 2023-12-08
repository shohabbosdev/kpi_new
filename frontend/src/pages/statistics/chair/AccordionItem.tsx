import { mdiChevronDown } from "@mdi/js";
import Icon from "../../../components/Icon";
import { sum } from "../../../utils/sum";
import useStore from "../../../store";
import SectorAccordionContent from "./AccordionContent";
import deadlineOver from "../../../utils/deadlineOver";
import setProgressColor from "../../../utils/setProgressColor";
const AccordionItem = ({
  chair,
  stats,
}: {
  chair: Chair;
  stats: Statistics[];
}) => {
  const {
    deadlineForTeacher: {
      data: { passing_rate, start_date, end_date },
    },
  } = useStore();
  const deadlineOvered = deadlineOver({ start_date, end_date });

  const filteredChairs = stats.filter((stat) => stat.chair === chair._id);
  const currentRate = sum(
    filteredChairs,
    deadlineOvered ? "given_rate" : "self_rate",
    0
  ).toFixed(2);
  return (
    <>
      <input type="checkbox" className="accordion-checkbox" id={chair._id} />
      <label
        className="grid grid-cols-4 p-3 accordion-item gap-2"
        htmlFor={chair._id}
      >
        <div className="flex gap-1 items-center col-span-2">
          <span className="overflow-hidden text-ellipsis whitespace-nowrap font-medium">
            {chair.name}
          </span>
        </div>
        <progress
          className={`w-4/5 self-center rounded-full overflow-hidden h-3 ${setProgressColor(
            currentRate as any as number,
            passing_rate || 100
          )} col-span-1`}
          max={100}
          value={currentRate}
        ></progress>
        <div className="col-span-1 flex justify-between gap-5 accordion-icon">
          <span>{currentRate}</span>
          <Icon path={mdiChevronDown} size={18} />
        </div>
      </label>
      <SectorAccordionContent statItems={filteredChairs} />
    </>
  );
};

export default AccordionItem;
