import React, { useState,useEffect } from "react";
import { FaArrowRight ,FaHeart, FaShoppingBasket, FaShoppingCart } from "react-icons/fa";
import { fetchProducts } from "./redux/productSlice";
import { useDispatch, useSelector, } from "react-redux";
import { useNavigate } from "react-router-dom";
import "../styles/allProducts.css";
import axios from "axios";

import BASE_URL from "../config"
import{addToGuestCart } from "../components/redux/cartSlice";

function Products() {

  const navigate = useNavigate();

 
const dispatch = useDispatch();
  const { products, status} = useSelector((state) => state.products);
  const {image}=products;
 
    // Fetch Products
   useEffect(() => {
    // ✅ Only call API once (when app starts)
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);
console.log("p",products)
const tshirts = products.filter(
  (item) => item.category === "T-SHIRT"
);

const accessories = products.filter(
  (item) => item.category === "ACCESSORIES"
);

const proteins = products.filter(
  (item) => item.category === "PROTEIN"
);

/*const handleAddToCart = (productId) => {

  dispatch(
    addToCart({
      productId,
      quantity: 1,
    })
  );

};*/
const user = useSelector((state) => state.auth.user); // Assuming you have an auth slice

const handleAddToCart = (item) => {
  console.log("cart",item)
 /* if (user) {
    // User is logged in, sync with database
    dispatch(addToCartAsync(product));
  } else {*/
    // Guest user, sync with localStorage
    dispatch(addToGuestCart(item));
  //}
};

  return (
  <section className="products">
      <h2 className="bestsellers">Best Sellers</h2>
 <section className="catesection">
  <h1 className="category1">T-Shirts</h1>

  <div className="product-grid">
    {tshirts.slice(0,4).map((item, index) => (
      
      <div
  key={index}
  className="product-card"
  
>

  {/* Wishlist */}
  <button
    className="wishlist-btn"
    onClick={(e) => {
      e.stopPropagation();
      console.log("Wishlist");
    }}
  >
    <FaHeart />
  </button>

  {/* Product Image */}
  < div onClick={() => navigate(`/product/${item._id}`)}>
  <div className="product-image-box">
   
      <img className="image"
          src={`${BASE_URL}/${item.image[0].replace(/\\/g, "/")}`}
          alt={item.name}
        />
     
  </div >

  {/* Product Details */}
  <div className="product-info">

    <h4>{item.name}</h4>
      <div className="price-discount">
    <p className="price">₹{item.price}</p>
    <div>
    <h4 className="discount">75% OFF</h4>
    <del className="old-price">₹1499</del>
    </div>
    </div>
</div>
 </div>
    <div className="product-actions">

      <button
        className="cartbtn"
       onClick={() => handleAddToCart(item)}
      >
         <h4>Cart</h4>
        <FaShoppingCart />
      </button>
       <button
        className="cartbtn"
        onClick={(e) => {
          e.stopPropagation();
          console.log("Add Cart");
        }}
      >
         <h4>Buy</h4>
      <FaShoppingBasket/>
      </button>

    </div>

 

</div>
    ))}
  

  

  <div className="show-more-container">
    <button
      className="show-more-btn"
      onClick={() => navigate("/products/T-SHIRT")}
    >
      <span>SHOW MORE</span>
      <span className="arrow">➜</span>
    </button>
  </div>
  </div>
</section>

  <section className="catesection">
  <h1 className="category1">ACCESSORIES</h1>

  <div className="product-grid">
    {accessories.slice(0,4).map((item, index) => (
      <div
  key={index}
  className="product-card"
  onClick={() => navigate(`/product/${item._id}`)}
>

  {/* Wishlist */}
  <button
    className="wishlist-btn"
    onClick={(e) => {
      e.stopPropagation();
      console.log("Wishlist");
    }}
  >
    <FaHeart />
  </button>

  {/* Product Image */}
  <div className="product-image-box">
   
      <img className="image"
          src={`${BASE_URL}/${item.image[0].replace(/\\/g, "/")}`}
          alt={item.name}
        />
     
  </div>

  {/* Product Details */}
  <div className="product-info">

    <h4>{item.name}</h4>
 <div className="price-discount">
    <p className="price">₹{item.price}</p>
    <div>
    <h4 className="discount">75% OFF</h4>
    <del className="old-price">₹1499</del>
    </div>
</div>

    <div className="product-actions">
        
      <button
        className="cartbtn"
        onClick={(e) => {
          e.stopPropagation();
          console.log("Add Cart");
        }}
      >
         <h4>Cart</h4>
        <FaShoppingCart />
      </button>

       <button
        className="cartbtn"
        onClick={(e) => {
          e.stopPropagation();
          console.log("Add Cart");
        }}
      >
         <h4>Buy</h4>
      <FaShoppingBasket/>
      </button>

    </div>

  </div>

</div>
    ))}
  

  

  <div className="show-more-container">
    <button
      className="show-more-btn"
      onClick={() => navigate("/products/ACCESSORIES")}
    >
      <span>SHOW MORE</span>
      <span className="arrow">➜</span>
    </button>
  </div>
  </div>
</section>
 <section className="catesection">
  <h1 className="category1">PROTEIN</h1>

  <div className="product-grid">
    {proteins.slice(0,4).map((item, index) => (
      <div
  key={index}
  className="product-card"
  onClick={() => navigate(`/product/${item._id}`)}
>

  {/* Wishlist */}
  <button
    className="wishlist-btn"
    onClick={(e) => {
      e.stopPropagation();
      console.log("Wishlist");
    }}
  >
    <FaHeart />
  </button>

  {/* Product Image */}
  <div className="product-image-box">
   
      <img className="image"
          src={`${BASE_URL}/${item.image[0].replace(/\\/g, "/")}`}
          alt={item.name}
        />
     
  </div>

  {/* Product Details */}
  <div className="product-info">

    <h4>{item.name}</h4>

    <div className="price-discount">
    <p className="price">₹{item.price}</p>
    <div>
    <h4 className="discount">75% OFF</h4>
    <del className="old-price">₹1499</del>
    </div>
</div>

    <div className="product-actions">

      <button
        className="cartbtn"
        onClick={(e) => {
          e.stopPropagation();
          console.log("Add Cart");
        }}
      >
       <h4>Cart</h4> <FaShoppingCart />
      </button>
       <button
        className="cartbtn"
        onClick={(e) => {
          e.stopPropagation();
          console.log("Add Cart");
        }}
      >
        < h4>Buy</h4>
      <FaShoppingBasket/>
      </button>

    </div>

  </div>

</div>
    ))}
  

  

  <div className="show-more-container">
    <button
      className="show-more-btn"
      onClick={() => navigate("/products/PROTEIN")}
    >
      <span>SHOW MORE</span>
      <span className="arrow">➜</span>
    </button>
  </div>
  </div>
</section>
    </section>
  );
}

export default Products;
