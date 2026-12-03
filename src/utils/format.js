const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
});

export const formatDate = (value) => dateFormatter.format(new Date(value));
// Short readable order number from the id
export const shortId = (id) => id.slice(-8).toUpperCase();
export const formatPrice = (value) => priceFormatter.format(value);
