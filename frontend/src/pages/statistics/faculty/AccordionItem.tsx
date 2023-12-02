import { mdiChevronDown } from "@mdi/js";
import Icon from "../../../components/Icon";
import { sum } from "../../../utils/sum";
import useStore from "../../../store";
import SectorAccordionContent from "./AccordionContent";
const FacultyAccordionItem = ({
  faculty,
  stats,
}: {
  faculty: Faculty;
  stats: Statistics[];
}) => {
  const {
    chairs: { data: chairs },
    deadlineForTeacher: {
      data: { passing_rate },
    },
  } = useStore();
  const chairsNumber = chairs.filter(
    (c) => c.faculty._id === faculty._id
  ).length;
  const filteredChairs = stats.filter((stat) => stat.faculty === faculty._id);
  const currentRate = (
    sum(filteredChairs, "given_rate", 0) / (chairsNumber || 1)
  ).toFixed(2);

  return (
    <>
      <input type="checkbox" className="accordion-checkbox" id={faculty._id} />
      <label
        className="grid grid-cols-4 p-3 accordion-item gap-2"
        htmlFor={faculty._id}
      >
        <div className="flex gap-1 items-center col-span-2">
          <span className="overflow-hidden text-ellipsis whitespace-nowrap font-medium">
            {faculty.name}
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
        {/* <div className="col-span-1 flex justify-between gap-5 accordion-icon">
        </div> */}
        {/* <span>{faculty.rate}</span> */}
      </label>
      <SectorAccordionContent faculty={faculty} statItems={filteredChairs} />
    </>
  );
};

export default FacultyAccordionItem;
