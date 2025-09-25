import React from "react";
import { type FieldError } from "react-hook-form";

interface TextAreaFieldProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: FieldError;
}

const TextAreaField: React.FC<TextAreaFieldProps> = ({
  label,
  error,
  ...props
}) => {
  return (
    <div>
      <label className="block font-medium mb-1">{label}</label>
      <textarea
        {...props}
        className="w-full border rounded-md p-2"
      />
      {error && <p className="text-red-600 text-sm">{error.message}</p>}
    </div>
  );
};

export default TextAreaField;
