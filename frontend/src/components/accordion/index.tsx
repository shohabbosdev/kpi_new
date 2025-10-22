import { mdiFileDocumentEditOutline } from "@mdi/js";
import Icon from "../Icon";
import AccordionItem from "./AccordionItem";
import AccordionHeader from "./AccordionHeader";
import useStore from "../../store";

const Accordion = () => {
  const cols = [
    ["name", "Nomi"],
    ["progress", "Jarayon ko'rsatkichi"],
    ["ball", "Ball"],
    ["rate", "Maksimal ball"],
  ];

  const { sectors, works, deadlineForTeacher: deadline } = useStore();
  return (
    <div className="mt-10">
      <div className="flex items-center gap-1 font-medium">
        <Icon path={mdiFileDocumentEditOutline} size={38} />
        <h3 className="text-2xl">Bo'limlar</h3>
      </div>
      <div className="mt-5 accordion flex flex-col rounded-xl overflow-hidden border border-gray-300">
        <AccordionHeader cols={cols} />
        {sectors.data.map((d) => (
          <AccordionItem
            key={d._id}
            sector={d}
            works={works.data}
            deadline={deadline.data}
          />
        ))}
      </div>
    </div>
  );
};

export default Accordion;
