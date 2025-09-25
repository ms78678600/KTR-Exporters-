import { Input } from "../../../../components/ui/input";

type Props = {
  label: string;
  value?: string;
};
const DisabledInput = ({ label, value }: Props) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm ">{label}</label>
      <Input value={value || "No Data Provided"} disabled />
    </div>
  );
};

export default DisabledInput;
