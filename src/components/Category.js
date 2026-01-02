import React from "react";

function Category({ setCategory }) {
  return (
    <div className="categories">
      <button onClick={() => setCategory("all")}>All</button>
      <button onClick={() => setCategory("electronics")}>Electronics</button>
      <button onClick={() => setCategory("clothing")}>Clothing</button>
      <button onClick={() => setCategory("accessories")}>Accessories</button>
    </div>
  );
}

export default Category;
