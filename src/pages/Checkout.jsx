import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import FormField from "../components/FormField";
import Loader from "../components/Loader";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { fetchCart } from "../redux/cartSlice";
import { placeOrder } from "../services/orderService";
import { formatPrice } from "../utils/format";

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items, totalItems, totalPrice, loaded } = useCart();

  const [form, setForm] = useState({
    fullName: user?.name || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (!loaded) return <Loader />;
  if (items.length === 0 && !submitting) return <Navigate to="/cart" replace />;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const newErrors = {};
    if (form.fullName.trim().length < 2)
      newErrors.fullName = "Enter your full name";
    if (!/^[0-9]{10}$/.test(form.phone.trim()))
      newErrors.phone = "Phone must be 10 digits";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";
    if (!/^[0-9]{6}$/.test(form.postalCode.trim()))
      newErrors.postalCode = "Postal code must be 6 digits";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const shippingAddress = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [key, value.trim()]),
    );

    setSubmitting(true);
    try {
      // Only the address and payment method are sent. Prices and totals come from the server.
      const res = await placeOrder({ shippingAddress, paymentMethod: "COD" });
      toast.success("Order placed successfully!");
      navigate(`/orders/${res.data._id}`, {
        replace: true,
        state: { justPlaced: true },
      });
      dispatch(fetchCart()); // the server emptied the cart
    } catch (err) {
      toast.error(err.message);
      dispatch(fetchCart()); // stock may have changed, so show the real cart
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Checkout</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-lg border bg-white p-6 shadow-sm lg:col-span-2"
        >
          <h2 className="font-semibold text-gray-800">Shipping address</h2>

          <FormField
            label="Full name"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            error={errors.fullName}
            autoComplete="name"
          />
          <FormField
            label="Phone (10 digits)"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            error={errors.phone}
            autoComplete="tel"
            inputMode="numeric"
            maxLength={10}
          />
          <FormField
            label="Address"
            name="address"
            value={form.address}
            onChange={handleChange}
            error={errors.address}
            autoComplete="street-address"
          />

          <div className="grid gap-4 sm:grid-cols-3">
            <FormField
              label="City"
              name="city"
              value={form.city}
              onChange={handleChange}
              error={errors.city}
              autoComplete="address-level2"
            />
            <FormField
              label="State"
              name="state"
              value={form.state}
              onChange={handleChange}
              error={errors.state}
              autoComplete="address-level1"
            />
            <FormField
              label="Postal code"
              name="postalCode"
              value={form.postalCode}
              onChange={handleChange}
              error={errors.postalCode}
              autoComplete="postal-code"
              inputMode="numeric"
              maxLength={6}
            />
          </div>

          <div>
            <h2 className="mb-2 font-semibold text-gray-800">Payment</h2>
            <div className="rounded-md border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm text-indigo-800">
              Cash on delivery (COD)
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-md bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {submitting
              ? "Placing order..."
              : `Place order · ${formatPrice(totalPrice)}`}
          </button>
        </form>

        <aside className="h-fit rounded-lg border bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-gray-800">Order summary</h2>
          <ul className="mt-3 divide-y text-sm">
            {items.map((item) => (
              <li
                key={item.product.id}
                className="flex justify-between gap-3 py-2"
              >
                <span className="text-gray-700">
                  {item.product.name} × {item.quantity}
                </span>
                <span className="font-medium text-gray-900">
                  {formatPrice(item.subtotal)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex justify-between border-t pt-3 text-sm text-gray-600">
            <span>Items</span>
            <span>{totalItems}</span>
          </div>
          <div className="mt-1 flex justify-between text-lg font-bold text-gray-900">
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <Link
            to="/cart"
            className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:underline"
          >
            Review cart
          </Link>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
