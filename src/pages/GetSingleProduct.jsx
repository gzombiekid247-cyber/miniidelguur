import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

function GetSingleProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error("Fetch error:", err));
  }, [id]);

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product</h1>
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "10px",
          padding: "10px",
          background: "#fff",
          textAlign: "center",
        }}
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          style={{
            width: "150px",
            height: "150px",
            objectFit: "fit",
            borderRadius: "8px",
          }}
        />
        <h3 style={{ fontSize: "16px" }}>{product.title}</h3>
        <p>{`Price: $${product.price}`}</p>
        <p>{`Rating: ${product.rating}`}</p>
        <Link to="/search">Go to Search Page</Link>
      </div>
    </div>
  );
}

export default GetSingleProduct;
