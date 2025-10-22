import CardWrapper from "./CardWrapper";
import Icon from "./Icon";

interface Props {
  text: string;
  title: string;
  icon: string;
  iconBgColor?: string;
  iconColor?: string;
  className?: string;
}

const DashboardCard = ({
  text,
  title,
  icon,
  iconBgColor = "bg-violet-100",
  iconColor = "text-violet-600",
  className = "",
}: Props) => {
  return (
    <CardWrapper className={`gap-5 items-center col-span-1 ${className}`}>
      <div className="flex flex-col justify-between w-full items-center gap-5">
        <span className="text-lg text-gray-500 dark:text-gray-400 w-full">{text}</span>
        <div className="flex justify-between gap-3 w-full">
          <h1 className="text-5xl font-semibold dark:text-white">{title}</h1>
          <Icon
            path={icon}
            size={30}
            className={`${iconBgColor} rounded-full ${iconColor}`}
            w="w-12"
            h="h-12"
          />
        </div>
      </div>
    </CardWrapper>
  );
};

export default DashboardCard;