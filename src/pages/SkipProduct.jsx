import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function SkipProduct() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(
      "https://dummyjson.com/products?limit=10&skip=10&select=title,price,thumbnail,rating"
    )
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products ({products.length})</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "15px",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "10px",
              background: "#fff",
              textAlign: "center",
            }}
          >
            <img
              src={
                p.thumbnail ||
                "https://via.placeholder.com/220x150?text=No+Image"
              }
              alt={p.title}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
            <h3 style={{ fontSize: "16px" }}>{p.title}</h3>
            <p>{p.price}</p>
            <p>{p.rating}</p>
            <Link to="/search">Go to Search Page</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkipProduct;
