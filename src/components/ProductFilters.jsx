import { useState } from "react";
import FormField from "./FormField";

const ProductFilters = ({ initial, categories, onApply, onReset }) => {
  const [form, setForm] = useState({
    search: initial.search || "",
    category: initial.category || "",
    minPrice: initial.minPrice || "",
    maxPrice: initial.maxPrice || "",
    inStock: initial.inStock === "true",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      form.minPrice &&
      form.maxPrice &&
      Number(form.minPrice) > Number(form.maxPrice)
    ) {
      setError("Min price cannot be greater than max price");
      return;
    }
    setError("");
    onApply(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border bg-white p-4 shadow-sm"
    >
      <h2 className="font-semibold text-gray-800">Filters</h2>

      <FormField
        label="Search"
        name="search"
        value={form.search}
        onChange={handleChange}
        placeholder="e.g. keyboard"
      />

      <div>
        <label
          htmlFor="category"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Category
        </label>
        <select
          id="category"
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <FormField
          label="Min price"
          name="minPrice"
          type="number"
          min="0"
          value={form.minPrice}
          onChange={handleChange}
        />
        <FormField
          label="Max price"
          name="maxPrice"
          type="number"
          min="0"
          value={form.maxPrice}
          onChange={handleChange}
        />
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-700">
        <input
          type="checkbox"
          name="inStock"
          checked={form.inStock}
          onChange={handleChange}
        />
        In stock only
      </label>

      {error && <p className="text-xs text-red-600">{error}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 rounded-md bg-indigo-600 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Apply
        </button>
        <button
          type="button"
          onClick={onReset}
          className="flex-1 rounded-md bg-gray-100 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-200"
        >
          Reset
        </button>
      </div>
    </form>
  );
};

export default ProductFilters;
