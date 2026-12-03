import { useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import toast from "react-hot-toast";
import { useFetch } from "../hooks/useFetch";
import { getOrder, cancelOrder } from "../services/orderService";
import Loader from "../components/Loader";
import ProductImage from "../components/ProductImage";
import StatusBadge from "../components/StatusBadge";
import OrderTimeline from "../components/OrderTimeline";
import { formatDate, formatPrice, shortId } from "../utils/format";
import { useAuth } from "../hooks/useAuth";

const OrderDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const { data, loading, error, reload } = useFetch(getOrder, id);
  const [cancelling, setCancelling] = useState(false);
  const { user } = useAuth();

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="rounded-lg border bg-white p-10 text-center">
        <p className="font-medium text-gray-800">{error.message}</p>
        <Link
          to="/orders"
          className="mt-4 inline-block text-sm font-medium text-indigo-600"
        >
          Back to my orders
        </Link>
      </div>
    );
  }

  const order = data.data;
  const address = order.shippingAddress;
  const ownerId = order.user?._id || order.user; // admins receive the populated user
  const isOwner = ownerId === user.id;

  const handleCancel = async () => {
    if (!window.confirm("Cancel this order?")) return;
    setCancelling(true);
    try {
      await cancelOrder(order._id);
      toast.success("Order cancelled");
      reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className="space-y-5">
      <Link
        to={isOwner ? "/orders" : "/admin/orders"}
        className="text-sm font-medium text-indigo-600"
      >
        &larr; {isOwner ? "My orders" : "All orders"}
      </Link>

      {location.state?.justPlaced && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-green-800">
          <p className="font-semibold">
            Thank you! Your order has been placed.
          </p>
          <p className="text-sm">You can track its status on this page.</p>
        </div>
      )}

      <div className="rounded-lg border bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-xl font-bold text-gray-800">
              Order #{shortId(order._id)}
            </h1>
            <p className="text-sm text-gray-500">
              Placed on {formatDate(order.createdAt)}
            </p>
            {!isOwner && order.user?.name && (
              <p className="text-sm text-gray-500">
                Customer: {order.user.name} ({order.user.email})
              </p>
            )}
          </div>
          <StatusBadge status={order.status} />
        </div>
        <div className="mt-6">
          <OrderTimeline status={order.status} />
        </div>
        {order.status === "pending" && isOwner && (
          <button
            onClick={handleCancel}
            disabled={cancelling}
            className="mt-6 rounded-md border border-red-300 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
          >
            {cancelling ? "Cancelling..." : "Cancel order"}
          </button>
        )}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-lg border bg-white p-5 shadow-sm lg:col-span-2">
          <h2 className="font-semibold text-gray-800">Items</h2>
          <ul className="mt-3 divide-y">
            {order.items.map((item) => (
              <li key={item.product} className="flex items-center gap-4 py-3">
                <ProductImage product={item} className="h-16 w-16 rounded-md" />
                <div className="flex-1">
                  <Link
                    to={`/products/${item.product}`}
                    className="font-medium text-gray-800 hover:text-indigo-600"
                  >
                    {item.name}
                  </Link>
                  <p className="text-sm text-gray-500">
                    {formatPrice(item.price)} × {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-gray-900">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex justify-between border-t pt-3 text-lg font-bold text-gray-900">
            <span>Total</span>
            <span>{formatPrice(order.totalPrice)}</span>
          </div>
          <p className="mt-1 text-xs text-gray-500">
            Prices are the ones you paid at the time of ordering.
          </p>
        </div>

        <div className="h-fit space-y-4 rounded-lg border bg-white p-5 shadow-sm">
          <div>
            <h2 className="font-semibold text-gray-800">Shipping address</h2>
            <p className="mt-2 text-sm text-gray-700">{address.fullName}</p>
            <p className="text-sm text-gray-700">{address.address}</p>
            <p className="text-sm text-gray-700">
              {address.city}, {address.state} {address.postalCode}
            </p>
            <p className="text-sm text-gray-700">{address.country}</p>
            <p className="mt-1 text-sm text-gray-700">Phone: {address.phone}</p>
          </div>
          <div>
            <h2 className="font-semibold text-gray-800">Payment</h2>
            <p className="mt-1 text-sm text-gray-700">
              {order.paymentMethod === "COD"
                ? "Cash on delivery"
                : order.paymentMethod}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
