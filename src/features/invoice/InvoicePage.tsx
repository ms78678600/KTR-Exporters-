

import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import InvoiceDetails from "./components/InvoiceDetails";
import { getInvoiceData } from "./apis/invoiceFetch";
import useHandleShare from "./hooks/handleShare";
import useHandleSave from "./hooks/handleSave";
import useHandleTrack from "./hooks/handleTrack";
import { getUserIdFromToken } from "../checkout/utils/getUserIdfromTokens";
import { Button } from "../../components/ui/button";
import type { InvoiceApiResponse, InvoiceData } from "./type";
import { mapInvoice } from "./utils/mapInvoice";

const Loader = () => <div className="p-6">Loading invoice...</div>;
const ErrorMessage = ({ message }: { message: string }) => (
  <div className="p-6 text-red-600">Error: {message}</div>
);

const InvoicePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [invoice, setInvoice] = useState<InvoiceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const invoiceRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  const handleShare = useHandleShare();
  const handleSave = useHandleSave();
  const handleTrack = useHandleTrack();

  useEffect(() => {
    const fetchInvoice = async () => {
      if (!id) {
        setError("Missing invoice id in route");
        setLoading(false);
        return;
      }

      const userId = getUserIdFromToken();
      if (!userId) {
        setError("User not authenticated");
        setLoading(false);
        return;
      }

      try {
        const data: InvoiceApiResponse = await getInvoiceData(id);
        setInvoice(mapInvoice(data));
      } catch (err: any) {
        setError(err?.message ?? "Failed to fetch invoice");
      } finally {
        setLoading(false);
      }
    };

    fetchInvoice();
  }, [id]);

  const downloadPrint = () => {
    if (!invoiceRef.current) return;
    const win = window.open("", "_blank", "width=900,height=800");
    if (!win) return;

    const style = `
      <style>
        body{font-family:Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; padding:24px; color:#111}
        table{width:100%; border-collapse: collapse}
        th, td { padding:8px; border-bottom:1px solid #eee; text-align:left}
      </style>
    `;
    win.document.write(
      `<html><head><title>Invoice ${invoice?.invoice_number}</title>${style}</head><body>`
    );
    win.document.write(invoiceRef.current.innerHTML);
    win.document.write("</body></html>");
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 500);
  };

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (!invoice) return <div className="p-6">Invoice not found</div>;

  return (
    <div className="bg-gray-100">
      <div className="p-6">
        <div ref={invoiceRef}>
          <InvoiceDetails data={invoice} />
        </div>

        <div className="flex gap-2 mt-4 flex-wrap">
          <Button onClick={() => handleShare(invoice)} variant="secondary" className="bg-white">Share</Button>
          <Button onClick={() => handleSave(invoice)} variant="secondary" className="bg-white">Save</Button>
          <Button onClick={() => handleTrack(invoice.order)} variant="secondary" className="bg-white">Track</Button>
          <Button onClick={downloadPrint} variant="secondary" className="bg-white">Download / Print</Button>
          <Button onClick={() => navigate(`/`)} variant="secondary" className="bg-white">Back to Home</Button>
          <Button onClick={() => navigate(`/orders`)} variant="secondary" className="bg-white">Go to orders</Button>
        </div>
      </div>
    </div>
  );
};

export default InvoicePage;
