import { AreaHTMLAttributes, ReactNode } from "react";
import Icon from "./Icon";

type Props = AreaHTMLAttributes<HTMLElement> & {
  icon?: string;
  title: string;
  main?: boolean;
  children?: ReactNode;
  iconSize?: number;
  className?: string;
};

export default function SectionTitle({
  icon,
  title,
  main = false,
  children,
  iconSize,
  className = "",
  ...props
}: Props) {
  return (
    <section
      {...props}
      className={`${
        main ? "" : "pt-6"
      } mb-6 flex items-center justify-between ${className}`}
    >
      <div className="flex items-center justify-start">
        {icon && main && <Icon path={icon} size={iconSize} className="mr-3" />}
        <h1 className={`leading-tight ${main ? "text-3xl" : "text-2xl"}`}>
          {title}
        </h1>
      </div>
      {children}
    </section>
  );
}
