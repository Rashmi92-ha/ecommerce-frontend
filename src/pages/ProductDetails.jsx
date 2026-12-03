import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { useFetch } from "../hooks/useFetch";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { getProduct } from "../services/productService";
import { addToCart } from "../redux/cartSlice";
import Loader from "../components/Loader";
import ProductImage from "../components/ProductImage";
import StockBadge from "../components/StockBadge";
import { formatPrice } from "../utils/format";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const { items, updatingId } = useCart();
  const { data, loading, error, reload } = useFetch(getProduct, id);
  const [quantity, setQuantity] = useState(1);

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="rounded-lg border bg-white p-10 text-center">
        <p className="font-medium text-gray-800">{error.message}</p>
        <div className="mt-4 flex justify-center gap-4 text-sm font-medium">
          {error.status !== 404 && error.status !== 400 && (
            <button onClick={reload} className="text-indigo-600">
              Try again
            </button>
          )}
          <Link to="/" className="text-indigo-600">
            Back to products
          </Link>
        </div>
      </div>
    );
  }

  const product = data.data;
  const outOfStock = product.stock === 0;
  const inCart =
    items.find((item) => item.product.id === product._id)?.quantity || 0;
  const available = product.stock - inCart; // how many more can be added
  const adding = updatingId === product._id;

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast("Please log in to add items to your cart");
      navigate("/login", { state: { from: location } });
      return;
    }
    const result = await dispatch(
      addToCart({ productId: product._id, quantity }),
    );
    if (addToCart.fulfilled.match(result)) {
      toast.success("Added to cart");
      setQuantity(1);
    } else {
      toast.error(result.payload?.message || "Could not add to cart");
    }
  };

  return (
    <div>
      <Link to="/" className="text-sm font-medium text-indigo-600">
        &larr; Back to products
      </Link>

      <div className="mt-4 grid gap-8 rounded-lg border bg-white p-6 shadow-sm md:grid-cols-2">
        <ProductImage
          product={product}
          className="h-72 w-full rounded-lg md:h-96"
        />

        <div>
          <span className="text-xs uppercase tracking-wide text-gray-500">
            {product.category}
          </span>
          <h1 className="mt-1 text-2xl font-bold text-gray-800">
            {product.name}
          </h1>
          <p className="mt-3 text-3xl font-bold text-gray-900">
            {formatPrice(product.price)}
          </p>
          <div className="mt-2">
            <StockBadge stock={product.stock} />
          </div>

          <p className="mt-4 text-gray-600">{product.description}</p>

          {inCart > 0 && (
            <p className="mt-3 text-sm text-indigo-600">
              {inCart} in your cart.{" "}
              <Link to="/cart" className="font-medium underline">
                View cart
              </Link>
            </p>
          )}

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded-md border">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={available <= 0 || quantity <= 1}
                className="px-3 py-2 text-lg disabled:opacity-40"
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span className="w-10 text-center text-sm font-medium">
                {available <= 0 ? 0 : quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => Math.min(available, q + 1))}
                disabled={available <= 0 || quantity >= available}
                className="px-3 py-2 text-lg disabled:opacity-40"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={outOfStock || available <= 0 || adding}
              className="rounded-md bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {outOfStock
                ? "Out of stock"
                : adding
                  ? "Adding..."
                  : "Add to cart"}
            </button>
          </div>

          {!outOfStock && available <= 0 && (
            <p className="mt-2 text-xs text-amber-600">
              You already have all available stock in your cart.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
