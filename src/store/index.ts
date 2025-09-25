import { configureStore } from '@reduxjs/toolkit';
import adminAuthReducer from '../slices/adminAuthSlice'
import userAuthReducer from '../slices/userAuthSlice'
import wishlistReducer from '../slices/wishlistSlice'
import checkoutReducer from '../features/checkout/store/checkoutSlice'
import bestSaleReducer from '../features/bestsale/store/bestSaleSlice'
import orderReducer from "../features/orders/slice/orderSlice";
import cartReducer from "../features/cart/slice/CartSlice";
import type { AppDispatch, RootState } from './type';
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux';
import searchReducer from '../slices/searchSlice';

export const store = configureStore({
    reducer: {
        admin: adminAuthReducer,
        checkout: checkoutReducer,
        bestSale: bestSaleReducer,
        orders: orderReducer,
        cart: cartReducer,
        user: userAuthReducer,
        wishlist: wishlistReducer,
        search: searchReducer
    },
});

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;