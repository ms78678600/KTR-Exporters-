import type { Address } from "../../../types/address";
import { Button } from "../../../components/ui/button";

interface Props {
  address: Address | null;
  handleChangeAddress: () => void;
}

export const AddressSection = ({ address, handleChangeAddress }: Props) => {
  // Don't render if address is missing OR addressId is empty
  if (!address || !address.id) return null;

  return (
    <section className="mb-6">
      <h2 className="font-medium text-md">Address</h2>
      <p className="text-sm mt-1 whitespace-pre-line leading-relaxed text-gray-700">
        Name: {address.name}
        {"\n"}Address: {address.address}
        {"\n"}City: {address.city}
        {"\n"}State: {address.state}
        {"\n"}Postal Code: {address.pincode}
        {"\n"}Phone: {address.phone}
        {"\n"}Date: {address.created_at}
      </p>
      <Button
        variant="secondary"
        onClick={handleChangeAddress}
        className="mt-2  text-sm rounded"
      >
        Change
      </Button>
    </section>
  );
};
