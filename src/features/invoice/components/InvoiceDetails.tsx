import React from "react";
import type { InvoiceData } from "../type";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { Separator } from "../../../components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import { formatRupee } from "../../../utils/helpers/formatters";

const InvoiceHeader: React.FC<{ data: InvoiceData }> = ({ data }) => (
  <CardHeader className="flex flex-row items-start justify-between">
    <div>
      <CardTitle className="text-2xl">Invoice #{data.invoice_number}</CardTitle>
      <p className="text-sm text-muted-foreground">Order: {data.order}</p>
      {data.created_at && (
        <p className="text-sm text-muted-foreground">Date: {data.created_at}</p>
      )}
    </div>
    <div className="text-right">
      <p className="font-medium">Status: {data.status ?? "N/A"}</p>
      <p className="text-xl font-bold mt-2">
        {formatRupee(Number(data.total_price))}
      </p>
    </div>
  </CardHeader>
);

const AddressSection: React.FC<{ data: InvoiceData }> = ({ data }) => (
  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div>
      <h3 className="font-semibold">Billed To</h3>
      <p>{data.billedTo?.name}</p>
      {data.billedTo?.address && <p>{data.billedTo.address}</p>}
      {data.billedTo?.phone && <p>{data.billedTo.phone}</p>}
      {data.billedTo?.email && <p>{data.billedTo.email}</p>}
      {data.billedTo?.gstin && <p>GSTIN: {data.billedTo.gstin}</p>}
    </div>

    <div>
      <h3 className="font-semibold">Shipping / Billed From</h3>
      {data.shippingAddress ? (
        <>
          <p>{data.shippingAddress.name}</p>
          <p>{data.shippingAddress.address}</p>
          <p>
            {data.shippingAddress.city}, {data.shippingAddress.state}
          </p>
          {data.shippingAddress.phone && <p>{data.shippingAddress.phone}</p>}
        </>
      ) : data.billedFrom ? (
        <>
          <p>{data.billedFrom.companyName}</p>
          <p>{data.billedFrom.address}</p>
          <p>
            {data.billedFrom.city}, {data.billedFrom.state}
          </p>
        </>
      ) : (
        <p className="text-muted-foreground">N/A</p>
      )}
    </div>
  </CardContent>
);

const ItemsTable: React.FC<{ data: InvoiceData }> = ({ data }) => (
  <CardContent>
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Item</TableHead>
          <TableHead>SKU</TableHead>
          <TableHead className="text-center">Qty</TableHead>
          <TableHead className="text-right">Price</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {(data.items || []).map((item) => (
          <TableRow key={item.id}>
            <TableCell>{item.name}</TableCell>
            <TableCell>{item.sku ?? "-"}</TableCell>
            <TableCell className="text-center">{item.qty}</TableCell>
            <TableCell className="text-right">
              {formatRupee(item.price)}
            </TableCell>
            <TableCell className="text-right">
              {formatRupee(item.total)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </CardContent>
);

const TotalsSection: React.FC<{ data: InvoiceData }> = ({ data }) => {
  const calculatedSubtotal =
    data.subtotal ??
    (data.items || []).reduce(
      (sum, it) => sum + Number(it.total || it.price * it.qty),
      0
    );

  return (
    <CardContent className="text-right space-y-1">
      <Separator className="my-2" />
      <p className="text-sm">Subtotal: {formatRupee(calculatedSubtotal)}</p>
      <p className="text-sm">Tax: {formatRupee(data.taxes ?? 0)}</p>
      <p className="text-lg font-bold">
        Grand Total: {formatRupee(Number(data.total_price))}
      </p>
    </CardContent>
  );
};

const InvoiceDetails: React.FC<{ data: InvoiceData }> = ({ data }) => {
  return (
    <Card id="invoice-root" className="bg-white text-black shadow-sm rounded">
      <InvoiceHeader data={data} />
      <AddressSection data={data} />
      <ItemsTable data={data} />
      <TotalsSection data={data} />
    </Card>
  );
};

export default InvoiceDetails;
