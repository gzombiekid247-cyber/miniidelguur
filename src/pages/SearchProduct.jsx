import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchProduct() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!query) return;

    setLoading(true);
    setError(null);
    setProducts([]);

    fetch(`https://dummyjson.com/products/search?q=${query}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.products && data.products.length > 0) {
          setProducts(data.products);
        } else {
          setError("No products found");
        }
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch products", err);
        setLoading(false);
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Search Products</h1>
      <input
        type="text"
        placeholder="Search for products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          fontSize: "16px",
          borderRadius: "5px",
          border: "1px solid #ddd",
        }}
      />
      <button
        onClick={handleSearch}
        style={{
          padding: "10px",
          marginLeft: "10px",
          backgroundColor: "#007BFF",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Search
      </button>

      {loading && <div>Loading...</div>}

      {error && <div style={{ color: "red" }}>{error}</div>}

      {products.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", marginTop: "20px" }}>
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/products/${product.id}`)}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "10px",
                background: "#fff",
                margin: "10px",
                cursor: "pointer",
                textAlign: "center",
                width: "200px",
              }}
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                style={{
                  width: "150px",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
              <h3 style={{ fontSize: "16px" }}>{product.title}</h3>
              <p>{`Price: $${product.price}`}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchProduct;
