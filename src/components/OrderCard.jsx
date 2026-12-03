import { Link } from "react-router";
import StatusBadge from "./StatusBadge";
import { formatDate, formatPrice, shortId } from "../utils/format";

const OrderCard = ({ order }) => {
  const summary = order.items
    .slice(0, 3)
    .map((item) => `${item.name} × ${item.quantity}`)
    .join(", ");
  const more = order.items.length - 3;

  return (
    <li className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-semibold text-gray-800">
            Order #{shortId(order._id)}
          </p>
          <p className="text-xs text-gray-500">{formatDate(order.createdAt)}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <p className="mt-3 text-sm text-gray-600">
        {summary}
        {more > 0 && ` and ${more} more`}
      </p>

      <div className="mt-3 flex items-center justify-between">
        <span className="font-bold text-gray-900">
          {formatPrice(order.totalPrice)}
        </span>
        <Link
          to={`/orders/${order._id}`}
          className="text-sm font-medium text-indigo-600 hover:underline"
        >
          View details
        </Link>
      </div>
    </li>
  );
};

export default OrderCard;
