import { useState } from "react";

const ProductImage = ({ product, className = "" }) => {
  const [failed, setFailed] = useState(false);

  if (!product.image || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-indigo-50 text-5xl font-bold text-indigo-300 ${className}`}
      >
        {product.name.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={product.image}
      alt={product.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
};

export default ProductImage;
