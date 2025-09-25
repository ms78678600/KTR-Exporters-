import StackHeaderLayout from "../components/layouts/StackHeaderLayout";
import InvoicePage from "../features/invoice/InvoicePage";

const Invoice = () => {
  return (
    <StackHeaderLayout title="Checkout">
      {/* <Topbar/> */}
      <InvoicePage />
    </StackHeaderLayout>
  );
};

export default Invoice;
