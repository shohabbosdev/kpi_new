import React, { SelectHTMLAttributes } from "react";

interface SelectOptions extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  value: string;
}

interface Props extends React.SelectHTMLAttributes<HTMLSelectElement> {
  text?: string;
  requiredMsg?: string;
  className?: string;
  required?: boolean;
  name?: string;
  options: SelectOptions[];
  onChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  dfValue?: string;
  dfValueMsg?: string;
  dfValueDisabled?: boolean;
}

const Select = ({
  text,
  className,
  requiredMsg,
  required = false,
  name = "",
  options,
  onChange,
  dfValue,
  dfValueMsg,
  dfValueDisabled = true,
  ...props
}: Props) => {
  return (
    <>
      {text && (
        <label htmlFor="email" className="block font-bold mb-2 cursor-pointer dark:text-white">
          {text}
        </label>
      )}
      <select
        onChange={onChange}
        name={name}
        className={`bg-white dark:bg-gray-700 outline-none border border-gray-300 dark:border-gray-600 text-sm rounded-lg block w-full p-2.5 text-gray-900 dark:text-white ${className}`}
        required={required}
        {...props}
      >
        {dfValueMsg && (
          <option value={dfValue} disabled={dfValueDisabled}>
            {dfValueMsg}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value} className="dark:bg-gray-700 dark:text-white">
            {option.label}
          </option>
        ))}
      </select>
      {requiredMsg && (
        <div className="text-xs text-gray-500 mt-1 dark:text-gray-400">{requiredMsg}</div>
      )}
    </>
  );
};

export default Select;