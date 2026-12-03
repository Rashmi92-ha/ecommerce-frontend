import { Link } from "react-router";
import ProductImage from "./ProductImage";
import { formatPrice } from "../utils/format";

const CartItem = ({ item, busy, onChangeQuantity, onRemove }) => {
  const { product, quantity, subtotal } = item;

  return (
    <li
      className={`flex gap-4 rounded-lg border bg-white p-4 shadow-sm ${busy ? "opacity-60" : ""}`}
    >
      <Link to={`/products/${product.id}`}>
        <ProductImage product={product} className="h-24 w-24 rounded-md" />
      </Link>

      <div className="flex flex-1 flex-col">
        <Link
          to={`/products/${product.id}`}
          className="font-semibold text-gray-800 hover:text-indigo-600"
        >
          {product.name}
        </Link>
        <p className="text-sm text-gray-500">
          {formatPrice(product.price)} each
        </p>
        {quantity > product.stock && (
          <p className="text-xs text-amber-600">
            Only {product.stock} in stock now
          </p>
        )}

        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center rounded-md border">
            <button
              onClick={() => onChangeQuantity(quantity - 1)}
              disabled={busy || quantity <= 1}
              aria-label="Decrease quantity"
              className="px-3 py-1.5 text-lg disabled:opacity-40"
            >
              -
            </button>
            <span className="w-8 text-center text-sm font-medium">
              {quantity}
            </span>
            <button
              onClick={() => onChangeQuantity(quantity + 1)}
              disabled={busy || quantity >= product.stock}
              aria-label="Increase quantity"
              className="px-3 py-1.5 text-lg disabled:opacity-40"
            >
              +
            </button>
          </div>

          <div className="text-right">
            <p className="font-semibold text-gray-900">
              {formatPrice(subtotal)}
            </p>
            <button
              onClick={onRemove}
              disabled={busy}
              className="text-xs font-medium text-red-600 hover:underline disabled:opacity-40"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </li>
  );
};

export default CartItem;
