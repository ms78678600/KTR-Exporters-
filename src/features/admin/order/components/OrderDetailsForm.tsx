import { useState } from "react";
import type { OrderDetails, OrderStatus } from "../types";
import { Input } from "../../../../components/ui/input";
import api from "../../../../lib/api"; 
import { Button } from "../../../../components/ui/button";
import DisabledInput from "./DisabledInput";
import { formatDate } from "date-fns";
import { formatRupee } from "../../../../utils/helpers/formatters";
import OrderItemsTable from "./OrderItemTable";
import toast from "react-hot-toast";
import { extractErrorMessages } from "../../../../utils/helpers/extractErrorMessage";
import { Card } from "../../../../components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";

// Backend's status choices
const backendStatusOptions: { value: OrderStatus; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "accepted", label: "Accepted" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

type Props = {
  order: OrderDetails;
};

const OrderDetailsForm = ({ order }: Props) => {
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus>(
    (order.status as OrderStatus) || "pending"
  );
  const [loading, setLoading] = useState(false);

  const handleUpdateStatus = async () => {
    setLoading(true);
    const toastID = toast.loading("Updating Status.");
    try {
      await api.patch(
        `/orders/order/${order._id}/update_status/`,
        { status: selectedStatus },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
          },
        }
      );

      toast.success("Updated Success fully", { id: toastID });
    } catch (error) {
      toast.error(extractErrorMessages(error) || "Failed to update status.", {
        id: toastID,
      });
    } finally {
      setLoading(false);
    }
  };

  const hasCustomization =
    order.customization?.fabric ||
    order.customization?.color ||
    order.customization?.colorReferenceImg;

  const hasPatternStyle = order.patternStyle || order.sampleImage;
  const hasBranding = order.branding;
  const hasQuantity = order.quantity || order.bulkOrder;

  return (
    <div className="space-y-6 p-6 max-w-4xl mx-auto">
      {/* Customer Info */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-5 pb-3 border-b border-gray-200">
          Customer Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <DisabledInput label="Name" value={order.customerName} />
          <DisabledInput label="Email" value={order.email} />
          <DisabledInput label="Phone" value={order.phone} />
        </div>
      </Card>

      {/* Order Info */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-5 pb-3 border-b border-gray-200">
          Order Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <DisabledInput
            value={
              order.totalPrice ? formatRupee(Number(order.totalPrice)) : ""
            }
            label="Total Price"
          />
          <DisabledInput
            value={order?.orderedAt ? formatDate(order?.orderedAt, "PPpp") : ""}
            label="Order Placed At"
          />
        </div>
      </Card>

      {/* Product Type */}
      <Card className=" p-6">
        <DisabledInput label="Product Type" value={order?.productType} />
      </Card>

      {/* Customization */}
      {hasCustomization && (
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-5 pb-3 border-b border-gray-200">
            Customization Options
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {order.customization?.fabric && (
              <Input value={order.customization.fabric} disabled />
            )}
            {(order.customization?.color ||
              order.customization?.colorReferenceImg) && (
              <div className="flex items-center gap-5 mt-2">
                {order.customization?.color && (
                  <div
                    className="w-10 h-10 rounded-full border-2 border-gray-300"
                    style={{
                      backgroundColor:
                        order.customization.color || "transparent",
                    }}
                  />
                )}
                {order.customization?.colorReferenceImg && (
                  <img
                    src={order.customization.colorReferenceImg}
                    alt="Color ref"
                    className="w-20 h-20 object-cover rounded border"
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>
            )}
          </div>
        </Card>
      )}

      {/* Pattern Style */}
      {hasPatternStyle && (
        <Card className=" p-6">
          <h2 className="text-lg font-semibold mb-5 pb-3 border-b border-gray-200">
            Style & Pattern
          </h2>
          {order.patternStyle && <Input value={order.patternStyle} disabled />}
          {order.sampleImage && (
            <img
              src={order.sampleImage}
              alt="Sample pattern"
              className="w-28 h-28 object-cover rounded border mt-2"
              referrerPolicy="no-referrer"
            />
          )}
        </Card>
      )}

      {/* Branding */}
      {hasBranding && (
        <Card className="p-6">
          <label className="flex items-center gap-3">
            <input type="checkbox" checked={order.branding || false} disabled />
            <span className="text-sm">Custom branding included</span>
          </label>
        </Card>
      )}

      {/* Quantity */}
      {hasQuantity && (
        <Card className=" p-6">
          {order.quantity && (
            <Input type="number" value={order.quantity} disabled />
          )}
          {order.bulkOrder && (
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={order.bulkOrder || false}
                disabled
              />
              <span className="text-sm">Bulk Order (50+)</span>
            </label>
          )}
        </Card>
      )}

      {/* Notes */}
      {order.notes && (
        <Card className="p-6">
          <textarea
            value={order.notes}
            disabled
            className="w-full border border-gray-300 p-4 rounded bg-gray-50 text-sm h-40"
          />
        </Card>
      )}

      {/* Shipping Address */}
      <Card className="p-6">
        <p>{order.customerName}</p>
        <p>{order.phone}</p>
        <p>{order.address}</p>
        <p>{order.locality}</p>
        <p>
          {order.city}, {order.state} - {order.pincode}
        </p>
        {order.landmark && <p>Landmark: {order.landmark}</p>}
      </Card>

      <OrderItemsTable {...order} />

      {/* Status Update */}

      <Card className="px-6">
        <p>
          Total Price :{" "}
          <span className="text-2xl text-green-600 font-semibold">
            {formatRupee(Number(order?.totalPrice))}
          </span>
        </p>
      </Card>
      <Card className="p-6 flex-row gap-2">
        <Select
          value={selectedStatus}
          onValueChange={(val) => setSelectedStatus(val as OrderStatus)}
          disabled={loading}
        >
          <SelectTrigger className="w-[200px] mr-4">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            {backendStatusOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          onClick={handleUpdateStatus}
          disabled={loading}
          className="px-4 py-2  bg-blue-600 text-white hover:bg-blue-700"
        >
          {loading ? "Updating..." : "Update Status"}
        </Button>
      </Card>
    </div>
  );
};

export default OrderDetailsForm;
