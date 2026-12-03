import { Link } from "react-router";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { useCart } from "../hooks/useCart";
import {
  fetchCart,
  updateCartItem,
  removeCartItem,
  clearCart,
} from "../redux/cartSlice";
import CartItem from "../components/CartItem";
import Loader from "../components/Loader";
import { formatPrice } from "../utils/format";

const Cart = () => {
  const dispatch = useDispatch();
  const { items, totalItems, totalPrice, loaded, error, updatingId } =
    useCart();

  // Run a cart action and show a toast for the result
  const run = async (action, successMessage) => {
    const result = await dispatch(action);
    if (result.error) {
      toast.error(result.payload?.message || "Something went wrong");
    } else if (successMessage) {
      toast.success(successMessage);
    }
  };

  const handleClear = () => {
    if (window.confirm("Remove all items from your cart?")) {
      run(clearCart(), "Cart cleared");
    }
  };

  if (!loaded) return <Loader />;

  if (error && items.length === 0) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
        <p className="text-red-700">{error}</p>
        <button
          onClick={() => dispatch(fetchCart())}
          className="mt-3 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Try again
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-lg border bg-white p-10 text-center">
        <p className="font-medium text-gray-800">Your cart is empty</p>
        <Link
          to="/"
          className="mt-3 inline-block text-sm font-medium text-indigo-600"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Shopping cart</h1>
        <button
          onClick={handleClear}
          disabled={updatingId !== null}
          className="text-sm font-medium text-red-600 hover:underline disabled:opacity-40"
        >
          Clear cart
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <ul className="space-y-3 lg:col-span-2">
          {items.map((item) => (
            <CartItem
              key={item.product.id}
              item={item}
              busy={updatingId === item.product.id || updatingId === "all"}
              onChangeQuantity={(quantity) =>
                run(updateCartItem({ productId: item.product.id, quantity }))
              }
              onRemove={() =>
                run(removeCartItem(item.product.id), "Item removed")
              }
            />
          ))}
        </ul>

        <aside className="h-fit rounded-lg border bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-gray-800">Order summary</h2>
          <div className="mt-4 flex justify-between text-sm text-gray-600">
            <span>Items</span>
            <span>{totalItems}</span>
          </div>
          <div className="mt-2 flex justify-between border-t pt-3 text-lg font-bold text-gray-900">
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <Link
            to="/checkout"
            className="mt-5 block rounded-md bg-indigo-600 py-2.5 text-center text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Proceed to checkout
          </Link>
          <p className="mt-3 text-xs text-gray-500">
            Prices and stock are confirmed when you place the order.
          </p>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
