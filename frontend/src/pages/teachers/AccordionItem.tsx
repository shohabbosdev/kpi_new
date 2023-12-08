import { mdiChevronDown } from "@mdi/js";
import { sum } from "../../utils/sum";
import AccordionContent from "./AccordionContent";
import Icon from "../../components/Icon";
import deadlineOver from "../../utils/deadlineOver";
import setProgressColor from "../../utils/setProgressColor";
const AccordionItem = ({
  sector,
  works,
  deadline,
}: {
  deadline: Deadline;
  sector: Sector;
  works: Works[];
}) => {
  const deadlineOvered = deadlineOver({
    start_date: deadline.start_date,
    end_date: deadline.end_date,
  });
  const currentRate = sum(
    works.filter((work) => (work.sector as any as string) === sector._id),
    deadlineOvered ? "given_rate" : "self_rate"
  );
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
            deadline?.passing_rate / 100 || 1
          )} col-span-1`}
          max={sector.rate}
          value={currentRate}
        ></progress>
        <span className="col-span-1">{currentRate}</span>
        <div className="col-span-1 flex justify-between gap-5 accordion-icon">
          <span>{sector.rate}</span>
          <Icon path={mdiChevronDown} size={18} />
        </div>
      </label>
      <AccordionContent works={works} sector_id={sector._id} />
    </>
  );
};

export default AccordionItem;
