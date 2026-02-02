import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import BlogDetails from "./pages/BlogDetails";
import Contact from "./pages/Contact";
import CreateAccount from "./pages/CreateAccount";
import SignIn from "./pages/SignIn";
import Collections from "./pages/Collections";
import ProductDetails from "./pages/ProductDetails";
import CheckOut from "./pages/CheckOut";
import OrderSuccess from "./pages/OrderSuccess";
import Product from "./pages/Product";

import "./pages/style.css";
import "./pages/BlogDetails.css";
import "./pages/contact.css";
import "./pages/HomePage.css";
import "./pages/ProductDetails.css";
import "./components/Header.css";
import "./components/Footer.css";
import "./pages/Checkout.css";
import "./pages/OrderSuccess.css";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/product" element={<Product />} />
        <Route path="/blogdetails" element={<BlogDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/ordersuccess" element={<OrderSuccess />} />

      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
