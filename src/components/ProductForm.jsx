import { useState } from "react";
import FormField from "./FormField";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  category: "",
  stock: "0",
  image: "",
};

const isValidUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

const ProductForm = ({
  initial,
  categories = [],
  submitLabel,
  submitting,
  onSubmit,
  onCancel,
}) => {
  const [form, setForm] = useState({ ...emptyForm, ...initial });
  const [errors, setErrors] = useState({});

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const newErrors = {};
    const name = form.name.trim();
    const description = form.description.trim();

    if (name.length < 2 || name.length > 100)
      newErrors.name = "Name must be 2-100 characters";
    if (!description) newErrors.description = "Description is required";
    else if (description.length > 1000)
      newErrors.description = "Description cannot exceed 1000 characters";
    if (
      form.price === "" ||
      Number.isNaN(Number(form.price)) ||
      Number(form.price) < 0
    ) {
      newErrors.price = "Price must be a number, 0 or more";
    }
    if (!form.category.trim()) newErrors.category = "Category is required";
    if (!/^\d+$/.test(String(form.stock)))
      newErrors.stock = "Stock must be a whole number, 0 or more";
    if (form.image.trim() && !isValidUrl(form.image.trim())) {
      newErrors.image = "Image must be a valid http(s) URL";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category.trim(),
      stock: Number(form.stock),
      image: form.image.trim(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-lg border bg-white p-6 shadow-sm"
    >
      <FormField
        label="Name"
        name="name"
        value={form.name}
        onChange={handleChange}
        error={errors.name}
      />

      <div>
        <label
          htmlFor="description"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          value={form.description}
          onChange={handleChange}
          className={`w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 ${
            errors.description ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.description && (
          <p className="mt-1 text-xs text-red-600">{errors.description}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <FormField
          label="Price (₹)"
          name="price"
          type="number"
          min="0"
          step="0.01"
          value={form.price}
          onChange={handleChange}
          error={errors.price}
        />
        <FormField
          label="Stock"
          name="stock"
          type="number"
          min="0"
          step="1"
          value={form.stock}
          onChange={handleChange}
          error={errors.stock}
        />
        <div>
          <FormField
            label="Category"
            name="category"
            list="category-options"
            value={form.category}
            onChange={handleChange}
            error={errors.category}
          />
          <datalist id="category-options">
            {categories.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </div>
      </div>

      <FormField
        label="Image URL (optional)"
        name="image"
        value={form.image}
        onChange={handleChange}
        error={errors.image}
        placeholder="https://..."
      />

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-md bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {submitting ? "Saving..." : submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md bg-gray-100 px-6 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
