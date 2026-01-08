import "./assets/scss/App.scss";
import Header from "./components/Header/Header";
import Advertisement from "./components/Advertisement/Advertisement";
import Home from "./pages/Home/Home";
import Footer from "./components/Footer/Footer";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="wrapper">
      <Advertisement />
      <div className="content">
        <Header />
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route path="/" element={<Home />} />
        </Routes>
        <Footer />
      </div>
    </div>
  );
}

export default App;
