import "./assets/scss/App.scss";
import Header from "./components/Header/Header";
import Advertisement from "./components/Advertisement/Advertisement";
import Home from "./pages/Home/Home";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Advertisement />
      <div className="wrapper">
        <Header />
        <Home />
        <Footer />
      </div>
    </>
  );
}

export default App;
