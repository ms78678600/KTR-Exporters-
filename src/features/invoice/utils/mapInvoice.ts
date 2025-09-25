import type { InvoiceApiResponse, InvoiceData } from "../type";


export const mapInvoice = (data: InvoiceApiResponse): InvoiceData => ({
  id: data.id,
  invoice_number: data.invoice_number,
  order: data.order.id,
  total_price: data.total_price,
  created_at: data.created_at,
  status: data.order.status,
  billedTo: {
    name: `${data.order.user.first_name} ${data.order.user.last_name}`,
    email: data.order.user.email,
    phone: data.order.user.phone_number,
    address: `${data.order.address_data.address}, ${data.order.address_data.locality}, ${data.order.address_data.city} - ${data.order.address_data.pincode}`,
    gstin: "", // extend if available
  },
  shippingAddress: {
    name: data.order.address_data.name,
    address: data.order.address_data.address,
    city: data.order.address_data.city,
    state: data.order.address_data.state,
    phone: data.order.address_data.phone,
  },
  items: data.order.items.map((item) => ({
    id: item.id,
    name: item.product_name,
    sku:
      item.variant_detail?.product_code ??
      item.variant_detail?.stock_keeping_unit ??
      "",
    qty: item.quantity,
    price: parseFloat(item.price_at_purchase),
    total: parseFloat(item.price_at_purchase) * item.quantity,
  })),
  subtotal: undefined, // Optional
  taxes: undefined, // Optional
  billedFrom: {
    companyName: data.order.user.company_name,
    address: "",
    city: "",
    state: "",
  },
});
