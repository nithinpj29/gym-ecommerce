import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./components/Products";
import Footer from "./components/Footer";
import ProductDetails from "./pages/ProductDetails";
import CategoryProducts from './components/CategoryProducts'
//import "./styles.css";
import"./styles/home.css";
import LoginModal from "./pages/LoginModal";
import RegisterModal from "./pages/RegisterModal";
import PaymentSuccess from "./pages/PaymentSuccess"
import PaymentCancel from "./pages/PaymentCancel"
import CartPage from "./pages/Cart";

function App() {
  return (
    <BrowserRouter>

      {/* ✅ Always visible */}
      <Navbar />
        {/* GLOBAL MODALS */}
      <LoginModal />

      <RegisterModal />

      <Routes>
        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
             
              <Hero />
              
              <Products />
            </>
          }
        />
         <Route
          path="/login"
          element={<LoginModal />}
        />
        {/* PRODUCT DETAILS PAGE */}
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/products/:category" element={<CategoryProducts />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
           <Route path="/cart" element={<CartPage />} />

<Route path="/payment-cancel" element={<PaymentCancel />} />
      </Routes>

      {/* ✅ Always visible */}
      <Footer />

    </BrowserRouter>
  );
}

export default App;
