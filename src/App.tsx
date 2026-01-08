import "./assets/scss/App.scss";
import Header from "./components/Header/Header";
import Advertisement from "./components/Advertisement/Advertisement";
import Home from "./pages/Home/Home";
import Footer from "./components/Footer/Footer";
import { Routes, Route } from "react-router-dom";
import Cart from "./pages/Cart/Cart";
import Category from "./pages/Category/Category";
import ProductDetail from "./pages/ProductDetail/ProductDetail";

function App() {
  return (
    <div className="wrapper">
      <Advertisement />
      <div className="content">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/category" element={<Category />} />
          <Route path="/productDetail" element={<ProductDetail />} />
        </Routes>
        <Footer />
      </div>
    </div>
  );
}

export default App;
