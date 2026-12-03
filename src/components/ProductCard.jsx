import { memo } from "react";
import { Link } from "react-router";
import ProductImage from "./ProductImage";
import StockBadge from "./StockBadge";
import { formatPrice } from "../utils/format";

const ProductCard = ({ product }) => (
  <Link
    to={`/products/${product._id}`}
    className="group flex flex-col overflow-hidden rounded-lg border bg-white shadow-sm transition hover:shadow-md"
  >
    <ProductImage product={product} className="h-40 w-full" />
    <div className="flex flex-1 flex-col p-4">
      <span className="text-xs uppercase tracking-wide text-gray-500">
        {product.category}
      </span>
      <h3 className="mt-1 font-semibold text-gray-800 group-hover:text-indigo-600">
        {product.name}
      </h3>
      <div className="mt-auto flex items-center justify-between pt-3">
        <span className="text-lg font-bold text-gray-900">
          {formatPrice(product.price)}
        </span>
        <StockBadge stock={product.stock} />
      </div>
    </div>
  </Link>
);

// memo: a card re-renders only when its own product changes
export default memo(ProductCard);
