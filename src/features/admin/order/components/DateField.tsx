import React from "react";
import { Input } from "../../../../components/ui/input";

interface DateFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

const DateField: React.FC<DateFieldProps> = ({ label, value, onChange }) => {
  return (
    <div className="flex gap-2 items-center text-sm">
      <label className="whitespace-nowrap">{label}</label>
      <Input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-auto"
      />
    </div>
  );
};

export default DateField;
