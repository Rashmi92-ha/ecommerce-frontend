import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import toast from "react-hot-toast";
import { useFetch } from "../../hooks/useFetch";
import { getAllOrders, updateOrderStatus } from "../../services/orderService";
import { NEXT_STATUSES, STATUS_TABS } from "../../utils/orderStatus";
import { formatDate, formatPrice, shortId } from "../../utils/format";
import Loader from "../../components/Loader";
import Pagination from "../../components/Pagination";
import StatusBadge from "../../components/StatusBadge";

const LIMIT = 10;

const OrderRow = ({ order, onUpdated }) => {
  const options = NEXT_STATUSES[order.status] || [];
  const [next, setNext] = useState("");
  const [saving, setSaving] = useState(false);

  const handleUpdate = async () => {
    if (
      next === "cancelled" &&
      !window.confirm("Cancel this order? Stock will be restored.")
    )
      return;

    setSaving(true);
    try {
      await updateOrderStatus(order._id, next);
      toast.success(`Order marked as ${next}`);
      onUpdated();
    } catch (err) {
      toast.error(err.message);
      setSaving(false);
    }
  };

  return (
    <tr>
      <td className="px-4 py-3">
        <Link
          to={`/orders/${order._id}`}
          className="font-medium text-indigo-600 hover:underline"
        >
          #{shortId(order._id)}
        </Link>
        <p className="text-xs text-gray-500">{formatDate(order.createdAt)}</p>
      </td>
      <td className="px-4 py-3">
        <p className="text-gray-800">{order.user?.name || "Deleted user"}</p>
        <p className="text-xs text-gray-500">{order.user?.email}</p>
      </td>
      <td className="px-4 py-3 font-medium text-gray-900">
        {formatPrice(order.totalPrice)}
      </td>
      <td className="px-4 py-3">
        <StatusBadge status={order.status} />
      </td>
      <td className="px-4 py-3">
        {options.length === 0 ? (
          <span className="text-gray-400">No further changes</span>
        ) : (
          <div className="flex gap-2">
            <select
              value={next}
              onChange={(e) => setNext(e.target.value)}
              disabled={saving}
              aria-label={`New status for order ${shortId(order._id)}`}
              className="rounded-md border border-gray-300 bg-white px-2 py-1.5 text-sm capitalize"
            >
              <option value="">Change to...</option>
              {options.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <button
              onClick={handleUpdate}
              disabled={!next || saving}
              className="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-40"
            >
              {saving ? "Saving..." : "Update"}
            </button>
          </div>
        )}
      </td>
    </tr>
  );
};

const AdminOrders = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const status = searchParams.get("status") || "";
  const page = searchParams.get("page") || "1";

  const query = new URLSearchParams({ page, limit: String(LIMIT) });
  if (status) query.set("status", status);

  const { data, loading, error, reload } = useFetch(
    getAllOrders,
    query.toString(),
  );
  const orders = data?.data || [];

  const handleTab = (value) => setSearchParams(value ? { status: value } : {});
  const handlePageChange = (nextPage) => {
    const next = {};
    if (status) next.status = status;
    next.page = String(nextPage);
    setSearchParams(next);
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-2">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => handleTab(tab.value)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
              status === tab.value
                ? "border-indigo-600 bg-indigo-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-red-700">{error.message}</p>
          <button
            onClick={reload}
            className="mt-3 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white"
          >
            Try again
          </button>
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-lg border bg-white p-10 text-center text-gray-600">
          No orders found
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-lg border bg-white shadow-sm">
            <table className="min-w-full divide-y text-sm">
              <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Update status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {orders.map((order) => (
                  <OrderRow key={order._id} order={order} onUpdated={reload} />
                ))}
              </tbody>
            </table>
          </div>
          <Pagination
            pagination={data.pagination}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
};

export default AdminOrders;
