import { useSearchParams } from "react-router";
import { useFetch } from "../hooks/useFetch";
import { getProducts, getCategories } from "../services/productService";
import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";

const LIMIT = 8;

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "name_asc", label: "Name: A to Z" },
];

// Keep only non-empty values (the API rejects empty numeric params)
const cleanParams = (obj) =>
  Object.fromEntries(
    Object.entries(obj)
      .filter(([, value]) => value !== "" && value !== false && value != null)
      .map(([key, value]) => [key, String(value)]),
  );

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const params = Object.fromEntries(searchParams);

  const apiQuery = new URLSearchParams({
    ...params,
    limit: String(LIMIT),
  }).toString();
  const { data, loading, error, reload } = useFetch(getProducts, apiQuery);
  const { data: categoryData } = useFetch(getCategories);

  const categories = categoryData?.data || [];
  const products = data?.data || [];
  const pagination = data?.pagination;

  const handleApply = (filters) =>
    setSearchParams(cleanParams({ ...filters, sort: params.sort }));
  const handleSort = (e) =>
    setSearchParams(cleanParams({ ...params, sort: e.target.value, page: "" }));
  const handleReset = () => setSearchParams({});
  const handlePageChange = (page) => {
    setSearchParams(cleanParams({ ...params, page }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const from = pagination ? (pagination.page - 1) * pagination.limit + 1 : 0;
  const to = from + products.length - 1;

  return (
    <div className="grid gap-6 lg:grid-cols-4">
      <aside className="lg:col-span-1">
        {/* key remounts the form when the URL changes, so it always shows the applied filters */}
        <ProductFilters
          key={searchParams.toString()}
          initial={params}
          categories={categories}
          onApply={handleApply}
          onReset={handleReset}
        />
      </aside>

      <section className="lg:col-span-3">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-600">
            {pagination && products.length > 0
              ? `Showing ${from}-${to} of ${pagination.total} products`
              : "\u00A0"}
          </p>
          <select
            aria-label="Sort products"
            value={params.sort || "newest"}
            onChange={handleSort}
            className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <Loader />
        ) : error ? (
          <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
            <p className="text-red-700">{error.message}</p>
            <button
              onClick={reload}
              className="mt-3 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Try again
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-lg border bg-white p-10 text-center">
            <p className="font-medium text-gray-800">No products found</p>
            <p className="mt-1 text-sm text-gray-500">
              Try different filters or search words.
            </p>
            <button
              onClick={handleReset}
              className="mt-4 text-sm font-medium text-indigo-600"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
            <Pagination
              pagination={pagination}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </section>
    </div>
  );
};

export default Products;
