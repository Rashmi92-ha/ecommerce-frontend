import { useState } from "react";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import { useFetch } from "../../hooks/useFetch";
import { createProduct, getCategories } from "../../services/productService";
import ProductForm from "../../components/ProductForm";

const AdminProductNew = () => {
  const navigate = useNavigate();
  const { data: categoryData } = useFetch(getCategories);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      await createProduct(values);
      toast.success("Product created");
      navigate("/admin/products");
    } catch (err) {
      toast.error(err.message);
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h2 className="mb-4 text-xl font-semibold text-gray-800">Add product</h2>
      <ProductForm
        categories={categoryData?.data || []}
        submitLabel="Create product"
        submitting={submitting}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/admin/products")}
      />
    </div>
  );
};

export default AdminProductNew;
