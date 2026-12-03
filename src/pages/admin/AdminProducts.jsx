import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import toast from "react-hot-toast";
import { useFetch } from "../../hooks/useFetch";
import { getProducts, deleteProduct } from "../../services/productService";
import Loader from "../../components/Loader";
import Pagination from "../../components/Pagination";
import ProductImage from "../../components/ProductImage";
import { formatPrice } from "../../utils/format";

const LIMIT = 10;

const AdminProducts = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = searchParams.get("page") || "1";
  const search = searchParams.get("search") || "";
  const [searchInput, setSearchInput] = useState(search);
  const [deletingId, setDeletingId] = useState(null);

  const query = new URLSearchParams({ page, limit: String(LIMIT) });
  if (search) query.set("search", search);

  const { data, loading, error, reload } = useFetch(
    getProducts,
    query.toString(),
  );
  const products = data?.data || [];

  const handleSearch = (e) => {
    e.preventDefault();
    const term = searchInput.trim();
    setSearchParams(term ? { search: term } : {});
  };

  const handlePageChange = (nextPage) => {
    const next = {};
    if (search) next.search = search;
    next.page = String(nextPage);
    setSearchParams(next);
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`))
      return;

    setDeletingId(product._id);
    try {
      await deleteProduct(product._id);
      toast.success("Product deleted");
      // If that was the last item on this page, go back one page
      if (products.length === 1 && Number(page) > 1)
        handlePageChange(Number(page) - 1);
      else reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search products"
            className="rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            className="rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
          >
            Search
          </button>
        </form>
        <Link
          to="/admin/products/new"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Add product
        </Link>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-red-700">{error.message}</p>
          <button
            onClick={reload}
            className="mt-3 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white"
          >
            Try again
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-lg border bg-white p-10 text-center text-gray-600">
          No products found
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-lg border bg-white shadow-sm">
            <table className="min-w-full divide-y text-sm">
              <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {products.map((product) => (
                  <tr
                    key={product._id}
                    className={deletingId === product._id ? "opacity-50" : ""}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <ProductImage
                          product={product}
                          className="h-10 w-10 rounded text-base"
                        />
                        <span className="font-medium text-gray-800">
                          {product.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 capitalize text-gray-600">
                      {product.category}
                    </td>
                    <td className="px-4 py-3 text-gray-800">
                      {formatPrice(product.price)}
                    </td>
                    <td
                      className={`px-4 py-3 font-medium ${product.stock === 0 ? "text-red-600" : "text-gray-800"}`}
                    >
                      {product.stock}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        to={`/admin/products/${product._id}/edit`}
                        className="font-medium text-indigo-600 hover:underline"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(product)}
                        disabled={deletingId !== null}
                        className="ml-4 font-medium text-red-600 hover:underline disabled:opacity-40"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination
            pagination={data.pagination}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
};

export default AdminProducts;
