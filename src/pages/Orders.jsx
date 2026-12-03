import { Link, useSearchParams } from "react-router";
import { useFetch } from "../hooks/useFetch";
import { getMyOrders } from "../services/orderService";
import OrderCard from "../components/OrderCard";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";

const LIMIT = 5;

const TABS = [
  { value: "", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "processing", label: "Processing" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

const Orders = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const status = searchParams.get("status") || "";
  const page = searchParams.get("page") || "1";

  const query = new URLSearchParams({ page, limit: String(LIMIT) });
  if (status) query.set("status", status);

  const { data, loading, error, reload } = useFetch(
    getMyOrders,
    query.toString(),
  );
  const orders = data?.data || [];

  const handleTab = (value) => setSearchParams(value ? { status: value } : {});
  const handlePageChange = (nextPage) => {
    const next = {};
    if (status) next.status = status;
    next.page = String(nextPage);
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold text-gray-800">My orders</h1>

      <div className="mb-5 flex flex-wrap gap-2">
        {TABS.map((tab) => (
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
            className="mt-3 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Try again
          </button>
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-lg border bg-white p-10 text-center">
          <p className="font-medium text-gray-800">
            {status
              ? `No ${status} orders`
              : "You have not placed any orders yet"}
          </p>
          <Link
            to="/"
            className="mt-3 inline-block text-sm font-medium text-indigo-600"
          >
            Start shopping
          </Link>
        </div>
      ) : (
        <>
          <ul className="space-y-3">
            {orders.map((order) => (
              <OrderCard key={order._id} order={order} />
            ))}
          </ul>
          <Pagination
            pagination={data.pagination}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
};

export default Orders;
