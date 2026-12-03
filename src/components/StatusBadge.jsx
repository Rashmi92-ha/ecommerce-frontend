const STYLES = {
  pending: "bg-amber-100 text-amber-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

const StatusBadge = ({ status }) => (
  <span
    className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
      STYLES[status] || "bg-gray-100 text-gray-700"
    }`}
  >
    {status}
  </span>
);

export default StatusBadge;
