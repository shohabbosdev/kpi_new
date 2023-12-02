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
        <label htmlFor="email" className="block font-bold mb-2 cursor-pointer">
          {text}
        </label>
      )}
      <select
        onChange={onChange}
        name={name}
        className={`bg-white outline-none border border-gray-300  text-sm rounded-lg block w-full p-2.5 ${className}`}
        required={required}
        {...props}
      >
        {dfValueMsg && (
          <option value={dfValue} disabled={dfValueDisabled}>
            {dfValueMsg}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {requiredMsg && (
        <div className="text-xs text-gray-500 mt-1">{requiredMsg}</div>
      )}
    </>
  );
};

export default Select;
