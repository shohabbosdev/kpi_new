import useStore from "../../../store";
import calcSectorsRate from "../../../utils/calcSectorsRate";
import deadlineOver from "../../../utils/deadlineOver";
import setProgressColor from "../../../utils/setProgressColor";
import { sum } from "../../../utils/sum";
import SectorAccordionContentItem from "./AccordionContentItem";

interface Props {
  sector_id: string;
  statItems: Statistics[];
}

const SectorAccordionContent = ({ sector_id, statItems }: Props) => {
  const {
    sectorItems: { data: sectorItems },
    chairs: { data: chairs },
    deadlineForTeacher: { data },
    faculties: { data: faculties },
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
      {sectorItems
        .filter((item) => item.sector._id === sector_id)
        .map((item) => {
          const maxRate = item.rate || 0;
          const given_rate =
            user.role === "chair_manager"
              ? sum(
                  statItems.filter((stat) => stat.sectorItem === item._id),
                  deadlineOvered ? "given_rate" : "self_rate"
                )
              : user.role === "faculty_manager"
              ? sum(
                  statItems.filter((stat) => stat.sectorItem === item._id),
                  deadlineOvered ? "given_rate" : "self_rate"
                ) /
                chairs.filter(
                  (c) =>
                    c.faculty._id ===
                    statItems.filter((stat) => stat.sectorItem === item._id)[0]
                      ?.faculty
                ).length
              : calcSectorsRate(
                  faculties,
                  chairs,
                  statItems.filter((stat) => stat.sectorItem === item._id),
                  deadlineOvered
                );

          return (
            <SectorAccordionContentItem
              key={item._id}
              type={setProgressColor(
                (given_rate / maxRate) * 100,
                data.passing_rate
              )}
              given_rate={Number(given_rate.toFixed(2))}
              maxRate={maxRate}
              name={item.name}
            />
          );
        })}
    </div>
  );
};

export default SectorAccordionContent;
