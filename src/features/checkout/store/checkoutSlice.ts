// checkoutSlice.ts (fix)
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../../../types/product';
import type { Address } from '../../../types/address';
import type { Invoice } from '../../../types/invoice';
import type { Cart } from '../../../types/cart';

interface CheckoutState {
  loading: boolean;
  products: Product[];
  address: Address | null;
  invoice: Invoice | null;
  cart: Cart | null; // <-- single Cart
}

const initialState: CheckoutState = {
  loading: true,
  products: [],
  address: null,
  invoice: null,
  cart: null
};

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    //setProducts(state, action: PayloadAction<Product[]>) { state.products = action.payload; },
    setAddress(state, action: PayloadAction<Address>) { state.address = action.payload; },
    setInvoice(state, action: PayloadAction<Invoice>) { state.invoice = action.payload; },
    setCart(state, action: PayloadAction<Cart>) { state.cart = action.payload; }, // <-- single cart
    setLoading(state, action: PayloadAction<boolean>) { state.loading = action.payload; },
  },
});
export const {  setAddress, setInvoice, setCart, setLoading } = checkoutSlice.actions;
export default checkoutSlice.reducer;
