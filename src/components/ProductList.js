import React from "react";
import ProductCard from "./ProductCard";

function ProductList({ products, setSelectedProduct }) {
  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          setSelectedProduct={setSelectedProduct}
        />
      ))}
    </div>
  );
}

export default ProductList;
