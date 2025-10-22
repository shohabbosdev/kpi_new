import { mdiFileDocumentEditOutline } from "@mdi/js";
import AccordionHeader from "./../../../components/accordion/AccordionHeader";
import useStore from "../../../store";
import Icon from "../../../components/Icon";
import FacultyAccordionItem from "./AccordionItem";

const Accordion = () => {
  const cols = [
    ["name", "Nomi"],
    ["progress", "Jarayon ko'rsatkichi"],
    ["ball", "To'plagan bali"],
  ];

  const {
    faculties: { data: faculties },
    stats: { data: statistics },
  } = useStore();

  return (
    <div className="mt-10">
      <div className="flex items-center gap-1 font-medium">
        <Icon path={mdiFileDocumentEditOutline} size={38} />
        <h3 className="text-2xl">Fakultetlar</h3>
      </div>
      <div className="mt-5 accordion flex flex-col rounded-xl overflow-hidden border border-gray-300">
        <AccordionHeader cols={cols} />
        {faculties.map((d) => (
          <FacultyAccordionItem key={d._id} faculty={d} stats={statistics} />
        ))}
      </div>
    </div>
  );
};

export default Accordion;
