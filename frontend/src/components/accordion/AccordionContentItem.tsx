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
          ? "bg-green-50"
          : type === "warning"
          ? "bg-yellow-50"
          : "bg-red-50"
      }`}
    >
      <div className="col-span-3">
        <p>{work.sector_item?.name || sectorItemName}</p>
      </div>
      <div className="col-span-3">
        <p className="overflow-hidden text-ellipsis">{work.text}</p>
      </div>
      <div className="col-span-2 ">
        {work.files.map((f, index) => (
          <div className="flex gap-2 mb-2" key={index}>
            <Link
              target="_blank"
              to={`https://tsc.jbnuu.uz/${f}`}
              className="text-lg text-slate-700 overflow-hidden whitespace-nowrap text-ellipsis"
            >
              {f.split("uploads/")[1]}
            </Link>
          </div>
        ))}
      </div>
      <div className="col-span-1">
        <p>{work.self_rate}</p>
      </div>
      <div className="col-span-1">
        <p>{work.given_rate}</p>
      </div>
      <div className="col-span-1">
        <p>{maxRate}</p>
      </div>
    </div>
  );
};

export default AccordionContentItem;
