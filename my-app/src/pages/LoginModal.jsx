// src/pages/LoginModal.jsx

import React, { useEffect, useState } from "react";

import {
  closeLoginModal,
  openRegisterModal,
  loginUser,
} from "../components/redux/authSlice";

import { useDispatch, useSelector } from "react-redux";

import "../styles/LoginModal.css";

function LoginModal() {

  const dispatch = useDispatch();

  const {
    showLoginModal,
    loading,
    error,
  } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  // AUTO OPEN LOGIN MODAL
  useEffect(() => {

    const timer = setTimeout(() => {
      dispatch({
        type: "auth/openLoginModal",
      });
    }, 6000);

    return () => clearTimeout(timer);

  }, [dispatch]);


  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      loginUser({
        email,
        password,
      })
    );
  };


  const handleClose = () => {
    dispatch(closeLoginModal());
  };


  const openRegister = () => {
    dispatch(closeLoginModal());
    dispatch(openRegisterModal());
  };


  if (!showLoginModal) return null;


  return (
    <div className="login-overlay">

      <div className="login-container">

        <button
          className="close-btn"
          onClick={handleClose}
        >
          ×
        </button>

        <div className="login-left">

          <h1>WELCOME BACK</h1>

          <p>
            Login to continue shopping your
            favorite gym supplements,
            accessories and fitness outfits.
          </p>

          <div className="feature-box">
            <span>✔ Premium Products</span>
            <span>✔ Fast Delivery</span>
            <span>✔ Secure Payment</span>
          </div>

        </div>


        <div className="login-right">

          <h2>Login</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <button type="submit">

              {loading
                ? "Loading..."
                : "Login"}

            </button>

            {error && (
              <p className="error-msg">
                {error}
              </p>
            )}

          </form>


          <div className="bottom-text">

            Don’t have an account?

            <span onClick={openRegister}>
              Register
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default LoginModal;