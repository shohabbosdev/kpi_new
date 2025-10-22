import { Link } from "react-router-dom";

const AccordionContentItem = ({
  type,
  work,
  maxRate,
  sectorItemName,
}: {
  type: string;
  work: Works;
  maxRate: number;
  sectorItemName?: string;
}) => {
  return (
    <div
      className={`grid grid-cols-11 gap-3 accordion-content-item ${
        type === "success"
          ? "bg-green-50 dark:bg-green-900/30"
          : type === "warning"
          ? "bg-yellow-50 dark:bg-yellow-900/30"
          : "bg-red-50 dark:bg-red-900/30"
      }`}
    >
      <div className="col-span-3">
        <p className="dark:text-white">{work.sector_item?.name || sectorItemName}</p>
      </div>
      <div className="col-span-3">
        <p className="overflow-hidden text-ellipsis dark:text-white">{work.text}</p>
      </div>
      <div className="col-span-2 ">
        {work.files.map((f, index) => (
          <div className="flex gap-2 mb-2" key={index}>
            <Link
              target="_blank"
              to={`https://kpi.jbnuu.uz/${f}`}
              className="text-lg text-slate-700 overflow-hidden whitespace-nowrap text-ellipsis dark:text-blue-400"
            >
              {f.split("uploads/")[1]}
            </Link>
          </div>
        ))}
      </div>
      <div className="col-span-1">
        <p className="dark:text-white">{work.self_rate}</p>
      </div>
      <div className="col-span-1">
        <p className="dark:text-white">{work.given_rate}</p>
      </div>
      <div className="col-span-1">
        <p className="dark:text-white">{maxRate}</p>
      </div>
    </div>
  );
};

export default AccordionContentItem;