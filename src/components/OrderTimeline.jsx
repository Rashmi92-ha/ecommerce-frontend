const STEPS = ["pending", "processing", "shipped", "delivered"];

const OrderTimeline = ({ status }) => {
  if (status === "cancelled") {
    return (
      <p className="rounded-md bg-red-50 px-4 py-2 text-sm font-medium text-red-700">
        This order was cancelled.
      </p>
    );
  }

  const current = STEPS.indexOf(status);

  return (
    <ol className="flex items-start">
      {STEPS.map((step, index) => (
        <li key={step} className="flex flex-1 items-start last:flex-none">
          <div className="flex flex-col items-center">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                index <= current
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {index + 1}
            </span>
            <span className="mt-1 text-xs capitalize text-gray-600">
              {step}
            </span>
          </div>
          {index < STEPS.length - 1 && (
            <div
              className={`mx-2 mt-4 h-0.5 flex-1 ${index < current ? "bg-indigo-600" : "bg-gray-200"}`}
            />
          )}
        </li>
      ))}
    </ol>
  );
};

export default OrderTimeline;
