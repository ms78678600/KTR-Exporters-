import  { type ReactNode } from "react";

const FilterSection = ({ title, children }: { title: string; children: ReactNode }) => {
  return (
    <div className="mb-4">
      <h4 className="font-medium mb-2 text-gray-700">{title}</h4>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
};

export default FilterSection;
