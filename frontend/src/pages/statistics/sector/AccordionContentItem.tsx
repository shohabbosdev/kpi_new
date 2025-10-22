const SectorAccordionContentItem = ({
  type,
  given_rate,
  maxRate,
  name,
}: {
  type: string;
  given_rate: number;
  maxRate: number;
  name: string;
}) => {
  return (
    <div
      className={`grid grid-cols-5 gap-3 accordion-content-item ${
        type === "success"
          ? "bg-green-50 dark:bg-green-900/30"
          : type === "warning"
          ? "bg-yellow-50 dark:bg-yellow-900/30"
          : "bg-red-50 dark:bg-red-900/30"
      }`}
    >
      <div className="col-span-3">
        <p className="dark:text-white">{name}</p>
      </div>
      <div className="col-span-1">
        <p className="dark:text-white">{isNaN(given_rate) ? 0 : given_rate}</p>
      </div>
      <div className="col-span-1">
        <p className="dark:text-white">{maxRate}</p>
      </div>
    </div>
  );
};

export default SectorAccordionContentItem;