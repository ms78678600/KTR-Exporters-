import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CartItem from "../features/cart/components/CartItem";
import HeaderLayout from "../components/layouts/HeaderLayout";
import api from "../lib/api";
import Spinner from "../components/common/Spinner";
import { useDispatch } from "react-redux";
import {
  clearCart,
  addToCart,
  updateQuantity,
  removeFromCart,
} from "../features/cart/slice/CartSlice";
import Swal from "sweetalert2";
import type { AppDispatch } from "../store/type";
import type { CartItemType } from "../features/cart/types/cart.types";
import { mapItem } from "../utils/helpers/mapItems";

const CartPage = () => {
  const [cartItems, setCartItems] = useState<CartItemType[]>([]);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const cartRes = await api.get("/cart/");

        const cartItemsMapped: CartItemType[] = Array.isArray(
          cartRes.data.items
        )
          ? cartRes.data.items.map(mapItem)
          : [];

        setCartItems(cartItemsMapped);

        dispatch(clearCart());
        cartItemsMapped.forEach((item: CartItemType) =>
          dispatch(addToCart(item))
        );
      } catch (err) {
        console.error("Error fetching cart:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [dispatch]);

  const handleQuantityChange = async (cartItemId: number, qty: number) => {
    const item = cartItems.find((i) => i.id === cartItemId);
    if (!item) return;

    setCartItems((items) =>
      items.map((i) => (i.id === cartItemId ? { ...i, quantity: qty } : i))
    );

    try {
      const payload = {
        quantity: qty,
        size: item.sizeId,
      };

      const res = await api.put(`/cart/${cartItemId}/`, payload);
      setCartItems((items) =>
        items.map((i) =>
          i.id === cartItemId
            ? {
                ...i,
                quantity: res.data.quantity,
                price: res.data.total_price / res.data.quantity,
              }
            : i
        )
      );

      dispatch(updateQuantity({ id: cartItemId, quantity: res.data.quantity }));
    } catch (err) {
      setCartItems((items) =>
        items.map((i) =>
          i.id === cartItemId ? { ...i, quantity: item.quantity } : i
        )
      );
      Swal.fire("Error", "Failed to update quantity", "error");
    }
  };

  const handleDelete = async (cartItemId: number) => {
    try {
      await api.delete(`/cart/${cartItemId}/`);
      setCartItems((items) => items.filter((item) => item.id !== cartItemId));
      setSelectedItems((sel) => sel.filter((id) => id !== cartItemId));
      dispatch(removeFromCart(cartItemId));
    } catch (err) {
      Swal.fire("Error", "Failed to delete item.", "error");
    }
  };

  const handleSelectToggle = (cartItemId: number) => {
    setSelectedItems((prev) =>
      prev.includes(cartItemId)
        ? prev.filter((id) => id !== cartItemId)
        : [...prev, cartItemId]
    );
  };

  const handleSelectAllToggle = () => {
    if (selectedItems.length === cartItems.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cartItems.map((item) => item.id));
    }
  };

  const selectedSubtotal = cartItems.reduce((total, item) => {
    return selectedItems.includes(item.id)
      ? total + item.price * item.quantity
      : total;
  }, 0);

  const handleProceedToBuy = () => {
    const selectedProducts = cartItems.filter((item) =>
      selectedItems.includes(item.id)
    );
    navigate("/checkout", { state: { products: selectedProducts } });
  };

  return (
    <HeaderLayout>
      <div className="min-h-screen bg-gray-100 pt-10">
        <div className="max-w-4xl mx-auto mt-10 bg-white rounded p-4 shadow">
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              checked={
                selectedItems.length === cartItems.length &&
                cartItems.length > 0
              }
              onChange={handleSelectAllToggle}
              className="w-5 h-5 accent-blue-600"
              id="selectAll"
            />
            <label
              htmlFor="selectAll"
              className="ml-2 font-medium text-gray-800"
            >
              Select All
            </label>
          </div>

          {loading ? (
            <div className="min-h-[200px] flex items-center justify-center">
              <Spinner />
            </div>
          ) : cartItems.length === 0 ? (
            <div className="min-h-[200px] flex flex-col items-center justify-center">
              <p className="text-gray-500">Your cart is empty.</p>
              <button
                onClick={() => navigate("/products")}
                className="mt-4 px-4 py-2 bg-blue-800 text-white rounded"
              >
                Shop Now
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <CartItem
                key={item.id}
                {...item}
                isSelected={selectedItems.includes(item.id)}
                onSelectToggle={() => handleSelectToggle(item.id)}
                onQuantityChange={(qty) => handleQuantityChange(item.id, qty)}
                onDelete={() => handleDelete(item.id)}
              />
            ))
          )}

          {/* Subtotal */}
          <div className="flex justify-between items-center p-4 mt-4 bg-white border-t">
            <div className="text-lg font-semibold">Subtotal</div>
            <div className="text-xl font-bold">
              ₹ {selectedSubtotal.toFixed(2)}{" "}
              <span className="text-sm font-normal text-gray-500">
                ({selectedItems.length} item
                {selectedItems.length !== 1 && "s"} selected)
              </span>
            </div>
          </div>

          {/* Proceed to Buy */}
          <div className="p-4">
            <button
              onClick={handleProceedToBuy}
              className={`w-full py-3 rounded font-semibold ${
                selectedItems.length > 0
                  ? "bg-blue-800 text-white"
                  : "bg-gray-300 text-gray-600 cursor-not-allowed"
              }`}
              disabled={selectedItems.length === 0}
            >
              Proceed to Buy ({selectedItems.length} item
              {selectedItems.length !== 1 && "s"})
            </button>
          </div>
        </div>
      </div>
    </HeaderLayout>
  );
};

export default CartPage;
