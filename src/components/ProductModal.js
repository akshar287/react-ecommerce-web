import React from "react";

function ProductModal({ product, close }) {
  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close" onClick={close}>×</span>
        <h2>{product.name}</h2>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Price:</strong> ₹{product.price}</p>
        <p>{product.description}</p>
      </div>
    </div>
  );
}

export default ProductModal;
