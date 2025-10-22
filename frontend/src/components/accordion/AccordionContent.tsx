import AccordionContentItem from "./AccordionContentItem";
import useStore from "../../store";
import setProgressColor from "../../utils/setProgressColor";
import deadlineOver from "../../utils/deadlineOver";

interface Props {
  sector_id: string;
}

const AccordionContent = ({ sector_id }: Props) => {
  const {
    works: { data: works },
    sectorItems: { data: sectorItems },
    deadlineForTeacher: {
      data: { passing_rate, end_date, start_date },
    },
  } = useStore();

  const deadlineOvered = deadlineOver({
    start_date,
    end_date,
  });

  const filteredWorks = works.filter((work) => work.sector._id == sector_id);

  return (
    <div className="accordion-content col-span-full flex flex-col">
      <div className="grid grid-cols-11 gap-3 px-3 pt-3 mb-2 dark:text-white">
        <div className="col-span-3">
          <p>Nomi</p>
        </div>
        <div className="col-span-3">
          <p>Matn</p>
        </div>
        <div className="col-span-2">
          <p>Fayl</p>
        </div>
        <div className="col-span-1">
          <p>Qo'ygan bali</p>
        </div>
        <div className="col-span-1">
          <p>Qo'yilgan ball</p>
        </div>
        <div className="col-span-1">
          <p>Maksimal ball</p>
        </div>
      </div>
      {!filteredWorks.length ? (
        <h1 className="text-center text-3xl text-red-500 my-5 font-medium dark:text-red-400">
          Bajarilgan ishlar mavjud emas!
        </h1>
      ) : (
        filteredWorks.map((work) => {
          const maxRate = sectorItems.find((item) => {
            if (
              item.sector._id == sector_id &&
              item._id === work.sector_item._id
            )
              return item;
          })?.rate;
          return (
            <AccordionContentItem
              key={work._id}
              type={setProgressColor(
                (work[deadlineOvered ? "given_rate" : "self_rate"] /
                  (maxRate || 1)) *
                  100,
                passing_rate
              )}
              work={work}
              maxRate={maxRate || 1}
            />
          );
        })
      )}
    </div>
  );
};

export default AccordionContent;