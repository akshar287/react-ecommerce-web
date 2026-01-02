import React, { useState } from "react";
import "./App.css";
import productsData from "./data";
import Category from "./components/Category";
import ProductList from "./components/ProductList";
import ProductModal from "./components/ProductModal";

function App() {
  const [category, setCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(50000);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = productsData.filter(product =>
    (category === "all" || product.category === category) &&
    product.price <= maxPrice
  );

  return (
    <div>
      <header>
        <h1>🛒 React Ecommerce Store</h1>
      </header>

      <Category setCategory={setCategory} />

      <div className="filter">
        <label>Max Price: ₹{maxPrice}</label>
        <input
          type="range"
          min="500"
          max="50000"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      <ProductList products={filteredProducts} setSelectedProduct={setSelectedProduct} />

      {selectedProduct && (
        <ProductModal product={selectedProduct} close={() => setSelectedProduct(null)} />
      )}
    </div>
  );
}

export default App;
