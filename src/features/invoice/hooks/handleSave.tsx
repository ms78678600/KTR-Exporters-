import axios from "axios";
import { getUserIdFromToken } from "../../checkout/utils/getUserIdfromTokens";
import type { InvoiceData } from "../type";


export default function useHandleSave() {
  return async (invoice?: InvoiceData) => {
    if (!invoice) {
      alert("No invoice to save");
      return;
    }

    const userId = getUserIdFromToken();
    if (!userId) {
      alert("User not authenticated");
      return;
    }

    // ✅ Try server save endpoint
    try {
      await axios.post(
        `/api/orders/invoice/${invoice.id}/save/`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
          params: { userId },
        }
      );
      alert("Invoice saved successfully on server");
    } catch (err) {
      // ❌ Fallback: download the invoice JSON
      try {
        const blob = new Blob([JSON.stringify(invoice, null, 2)], {
          type: "application/json",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `invoice-${invoice.invoice_number}.json`;
        a.click();
        URL.revokeObjectURL(url);
      } catch (e) {
        alert("Unable to save invoice. Try downloading it manually.");
      }
    }
  };
}
