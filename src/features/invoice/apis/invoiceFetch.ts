import api from "../../../lib/api";

export const getInvoiceData = async (id: string | number) => {
  if (!id) throw new Error("invoiceId is required");


  const res = await api.get(`/orders/invoice/${id}/`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
    },
  });

  return res.data;
};

export const saveInvoiceServer = async (id: string | number) => {
  if (!id) throw new Error("invoiceId required");

  const res = await api.post(
    `/orders/invoice/${id}/save/`,
    {},
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    }
  );

  return res.data;
};
