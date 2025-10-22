import { mdiFileDocumentEditOutline } from "@mdi/js";
import AccordionHeader from "../../components/accordion/AccordionHeader";
import useStore from "../../store";
import Icon from "../../components/Icon";
import AccordionItem from "./AccordionItem";

const Accordion = ({ works }: { works: Works[] }) => {
  const cols = [
    ["name", "Nomi"],
    ["progress", "Jarayon ko'rsatkichi"],
    ["ball", "Ball"],
    ["rate", "Maksimal ball"],
  ];

  const { sectors, deadlineForTeacher: deadline } = useStore();
  return (
    <div className="mt-10">
      <div className="flex items-center gap-1 font-medium">
        <Icon path={mdiFileDocumentEditOutline} size={38} />
        <h3 className="text-2xl">Bajargan ishlari</h3>
      </div>
      <div className="mt-5 accordion flex flex-col rounded-xl overflow-hidden border border-gray-300">
        <AccordionHeader cols={cols} />
        {sectors.data.map((d) => (
          <AccordionItem
            key={d._id}
            sector={d}
            works={works}
            deadline={deadline.data}
          />
        ))}
      </div>
    </div>
  );
};

export default Accordion;
