import { TextareaHTMLAttributes } from "react";

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  text: string;
  rows?: number;
  name?: string;
  placeholder?: string;
}

const Textarea = ({
  text,
  rows = 4,
  placeholder = "",
  name,
  ...props
}: Props) => {
  return (
    <>
      <label className="block font-bold mb-2 cursor-pointer">{text}</label>
      <textarea
        {...props}
        rows={rows}
        name={name}
        className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border outline-none border-gray-300 "
        placeholder={placeholder}
      ></textarea>
    </>
  );
};

export default Textarea;
