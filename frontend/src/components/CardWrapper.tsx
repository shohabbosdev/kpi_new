import React from "react";

const CardWrapper = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`bg-white dark:bg-gray-800 flex rounded-2xl flex-col p-6 shadow-md hover:shadow-sm ${className}`}
    >
      {children}
    </div>
  );
};

export default CardWrapper;