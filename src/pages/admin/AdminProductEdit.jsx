import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";
import { useFetch } from "../../hooks/useFetch";
import {
  getProduct,
  getCategories,
  updateProduct,
} from "../../services/productService";
import Loader from "../../components/Loader";
import ProductForm from "../../components/ProductForm";

const AdminProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error } = useFetch(getProduct, id);
  const { data: categoryData } = useFetch(getCategories);
  const [submitting, setSubmitting] = useState(false);

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="rounded-lg border bg-white p-10 text-center">
        <p className="font-medium text-gray-800">{error.message}</p>
        <Link
          to="/admin/products"
          className="mt-4 inline-block text-sm font-medium text-indigo-600"
        >
          Back to products
        </Link>
      </div>
    );
  }

  const product = data.data;
  const initial = {
    name: product.name,
    description: product.description,
    price: String(product.price),
    category: product.category,
    stock: String(product.stock),
    image: product.image || "",
  };

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      await updateProduct(id, values);
      toast.success("Product updated");
      navigate("/admin/products");
    } catch (err) {
      toast.error(err.message);
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h2 className="mb-4 text-xl font-semibold text-gray-800">Edit product</h2>
      <ProductForm
        initial={initial}
        categories={categoryData?.data || []}
        submitLabel="Save changes"
        submitting={submitting}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/admin/products")}
      />
    </div>
  );
};

export default AdminProductEdit;
