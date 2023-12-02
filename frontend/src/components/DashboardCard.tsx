import CardWrapper from "./CardWrapper";
import Icon from "./Icon";

interface Props {
  text: string;
  title: string;
  icon: string;
  iconBgColor?: string;
  iconColor?: string;
}

const DashboardCard = ({
  text,
  title,
  icon,
  iconBgColor = "bg-violet-100",
  iconColor = "text-violet-600",
}: Props) => {
  return (
    <CardWrapper className="gap-5 items-center col-span-1">
      <div className="flex justify-between w-full items-center">
        <div className="flex flex-col gap-3">
          <span className="text-lg text-gray-500">{text}</span>
          <h1 className="text-5xl font-semibold">{title}</h1>
        </div>
        <Icon
          path={icon}
          size={30}
          className={`${iconBgColor} rounded-full ${iconColor}`}
          w="w-12"
          h="h-12"
        />
      </div>
    </CardWrapper>
  );
};

export default DashboardCard;
