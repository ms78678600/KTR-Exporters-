import { FaHome, FaUser } from "react-icons/fa";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import type { AddressType } from "../../../types/order";

type Props = {
  addr?: AddressType;
};

export const DeliveryDetails: React.FC<Props> = ({ addr }) => (
  <Card>
    <CardHeader>
      <CardTitle>Delivery Details</CardTitle>
    </CardHeader>
    <CardContent>
      {addr ? (
        <div className="space-y-2 text-gray-700">
          <p>
            <FaHome className="inline mr-2 text-gray-500" />
            {addr.name}, {addr.address}, {addr.locality}, {addr.city} - {addr.pincode}
          </p>
          {addr.landmark && <p>Landmark: {addr.landmark}</p>}
          {addr.phone && (
            <p>
              <FaUser className="inline mr-2 text-gray-500" />
              Phone: {addr.phone}
            </p>
          )}
          {addr.alternate_phone && <p>Alternate Phone: {addr.alternate_phone}</p>}
        </div>
      ) : (
        <p className="text-gray-600">Address not available</p>
      )}
    </CardContent>
  </Card>
);
