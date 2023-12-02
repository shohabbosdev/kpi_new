const FacultyAccordionContentItem = ({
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
          ? "bg-green-50"
          : type === "warning"
          ? "bg-yellow-50"
          : "bg-red-50"
      }`}
    >
      <div className="col-span-3">
        <p>{name}</p>
      </div>
      <div className="col-span-1">
        <p>{isNaN(given_rate) ? 0 : given_rate}</p>
      </div>
      <div className="col-span-1">
        <p>{maxRate}</p>
      </div>
    </div>
  );
};

export default FacultyAccordionContentItem;
