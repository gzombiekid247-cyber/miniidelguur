import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ProductCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch categories", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Categories ({categories.length})</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "15px",
        }}
      >
        {categories.map((category) => (
          <div
            key={category}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "10px",
              background: "#fff",
              textAlign: "center",
              boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>
              {category}
            </h3>
            <Link
              to={`/search?category=${category}`}
              style={{ textDecoration: "none", color: "#007bff" }}
            >
              View {category} Products
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductCategories;
