import useStore from "../../../store";
import deadlineOver from "../../../utils/deadlineOver";
import setProgressColor from "../../../utils/setProgressColor";
import { sum } from "../../../utils/sum";
import SectorAccordionContentItem from "./AccordionContentItem";

interface Props {
  statItems: Statistics[];
}

const SectorAccordionContent = ({ statItems }: Props) => {
  const {
    sectors: { data: sectors },
    deadlineForTeacher: { data },
    user,
  } = useStore();

  const deadlineOvered = deadlineOver({
    start_date: data.start_date,
    end_date: data.end_date,
  });

  return (
    <div className="accordion-content col-span-full flex flex-col">
      <div className="grid grid-cols-5 gap-3 px-3 pt-3 mb-2">
        <div className="col-span-3">
          <p>Nomi</p>
        </div>
        <div className="col-span-1">
          <p>Qo'yilgan ball</p>
        </div>
        <div className="col-span-1">
          <p>Maksimal ball</p>
        </div>
      </div>
      {(user.role === "manager"
        ? sectors.filter((s) => s._id === user.sector)
        : sectors
      ).map((item) => {
        const maxRate = item.rate || 0;
        const given_rate = sum(
          statItems.filter((stat) => stat.sector === item._id),
          deadlineOvered ? "given_rate" : "self_rate",
          0
        );

        return (
          <SectorAccordionContentItem
            key={item._id}
            type={setProgressColor(
              (given_rate / maxRate) * 100,
              data.passing_rate
            )}
            given_rate={parseFloat(given_rate.toFixed(2))}
            maxRate={maxRate}
            name={item.name}
          />
        );
      })}
    </div>
  );
};

export default SectorAccordionContent;
