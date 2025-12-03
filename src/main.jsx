import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import GetAllProducts from "./pages/GetAllProducts";
import GetSingleProduct from "./pages/GetSingleProduct";
import SearchProduct from "./pages/SearchProduct";
import SkipProduct from "./pages/SkipProduct";
import SortProducts from "./pages/SortProducts";
import ProductCategories from "./pages/ProductCategories";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<GetAllProducts />} />
      <Route path="/products/:id" element={<GetSingleProduct />} />
      <Route path="/search" element={<SearchProduct />} />
      <Route path="/skip-products" element={<SkipProduct />} />
      <Route path="/sort-products" element={<SortProducts />} />
      <Route path="/categories" element={<ProductCategories />} />
    </Routes>
  </BrowserRouter>
);
