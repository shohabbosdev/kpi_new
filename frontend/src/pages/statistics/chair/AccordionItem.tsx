import { mdiChevronDown } from "@mdi/js";
import Icon from "../../../components/Icon";
import { sum } from "../../../utils/sum";
import useStore from "../../../store";
import SectorAccordionContent from "./AccordionContent";
const AccordionItem = ({
  chair,
  stats,
}: {
  chair: Chair;
  stats: Statistics[];
}) => {
  const {
    deadlineForTeacher: {
      data: { passing_rate },
    },
  } = useStore();

  const filteredChairs = stats.filter((stat) => stat.chair === chair._id);
  const currentRate = sum(filteredChairs, "given_rate", 0).toFixed(2);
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
          className={`w-4/5 self-center rounded-full overflow-hidden h-3 ${
            (currentRate as any as number) > (passing_rate || 30)
              ? "success"
              : "danger"
          } col-span-1`}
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
