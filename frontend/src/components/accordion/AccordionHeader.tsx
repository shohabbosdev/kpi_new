const AccordionHeader = ({ cols }: { cols: string[][] }) => {
  return (
    <label
      className={`grid grid-cols-${
        cols.length + 1
      } p-3 font-semibold bg-white dark:bg-gray-800 dark:text-white gap-2`}
    >
      {cols.map(([key, name], index) => (
        <span className={`col-span-${index === 0 ? "2" : "1"}`} key={key}>
          {name}
        </span>
      ))}
    </label>
  );
};

export default AccordionHeader;