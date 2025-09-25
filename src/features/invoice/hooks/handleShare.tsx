import type { InvoiceData } from "../type";

export default function useHandleShare() {
  return (invoice?: InvoiceData) => {
    const url = window.location.href;
    const title = invoice
      ? `Invoice ${invoice.invoice_number}`
      : "Invoice";
    const text = invoice
      ? `Invoice for order ${invoice.order}. Total ₹${invoice.total_price}`
      : "View invoice";

    // ✅ Use Web Share API if available
    const anyNav = navigator as any;
    if (anyNav.share) {
      anyNav
        .share({ title, text, url })
        .catch(() => {
          // user cancelled or share failed
        });
      return;
    }

    // Copy link to clipboard as fallback
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(url)
        .then(() => {
          alert("Invoice link copied to clipboard");
        })
        .catch(() => {
          // fallback prompt
          prompt("Copy this link to share:", url);
        });
      return;
    }

    // Very old browser fallback
    prompt("Copy invoice link:", url);
  };
}
