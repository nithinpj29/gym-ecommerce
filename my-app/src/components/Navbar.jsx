// src/components/Navbar.jsx

import React, { useState ,useRef, useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import { openLoginModal } from "../components/redux/authSlice";
import "../styles/navbar.css";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dropdownRef = useRef(null)

  // Step 2 & 3: Handle click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // If the menu is open AND the click is outside the ref
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    // Attach event listener when component mounts
    document.addEventListener('mousedown', handleClickOutside);

    // Cleanup listener when component unmounts
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

//let user=localStorage.getItem("token");
console.log("token",localStorage.getItem("token"))
//console.log("name",localStorage.getItem("user"))

  const cartCount = useSelector(
    (state) => state.cart.cartItems.length||0
  );

  const cartItems= useSelector(
    (state) => state.cart.cartItems
  );

  let userData= useSelector(
    (state) => state.auth.user
  );
  const { user: user } = userData || {};
  const name = user?.name || "Login";
console.log("user",user,name)
  const wishCount = useSelector(
    (state) => state.wishlist.wishlistItems.length
  );
console.log(cartItems)
  const handleLogin = () => {
    dispatch(openLoginModal());
  };

  const handleCart=()=>{
    console.log("page")
    if(!user){
      alert("please login to access the product")
      
    
    }else{
   navigate(`/cart`)
    }
  }
  

  return (

    <header className="navbar">

      <div className="navbar-top">

        <div className="logo">
          Iron Elite
        </div>

        <div className="search-box">

          <input
            type="text"
            placeholder="Search gym products..."
          />

        </div>

        <div className="nav-icons">

          <div
            className="nav-icon"
            onClick={handleLogin}
          >
            👤
           
          </div>
          <div className="profile-section" ref={dropdownRef}>
        {user ? (
          // LOGGED IN VIEW
          <div className="relative">
            <button 
              className="profile-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span>{name}</span>
             
            </button>

            {isMenuOpen && (
              <div className="dropdown-menu">
                <button className="dropdown-item">Profile</button>
                <button className="dropdown-item">Logout</button>
              </div>
            )}
          </div>
        ) : (
          // LOGGED OUT VIEW
          <a href="/login" className="login-btn">Login</a>
        )}
      </div>

          <div className="nav-icon">
            ❤️
            <span>{wishCount}</span>
          </div>

          <div className="nav-icon"
          onClick={handleCart}
          >
            🛒
            <span>{cartCount}</span>
          </div>

        </div>

      </div>


      <div className="navbar-menu">

        <a href="/">Proteins</a>

        <a href="/">Pre Workout</a>

        <a href="/">Creatine</a>

        <a href="/">Gym Wear</a>

        <a href="/">Accessories</a>

        <a href="/">Mass Gainer</a>

        <a href="/">Fitness Equipments</a>

      </div>

    </header>
  );
}

export default Navbar;