// src/pages/RegisterModal.jsx

import React, { useState } from "react";

import {
  closeRegisterModal,
  openLoginModal,
  registerUser,
} from "../components/redux/authSlice";

import { useDispatch, useSelector } from "react-redux";

import "../styles/LoginModal.css";

function RegisterModal() {

  const dispatch = useDispatch();

  const {
    showRegisterModal,
    loading,
    error,
  } = useSelector((state) => state.auth);

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");


  const handleSubmit = (e) => {

    e.preventDefault();

    dispatch(
      registerUser({
        name,
        email,
        password,
      })
    );
  };


  const handleClose = () => {
    dispatch(closeRegisterModal());
  };


  const openLogin = () => {

    dispatch(closeRegisterModal());

    dispatch(openLoginModal());
  };


  if (!showRegisterModal) return null;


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

          <h1>CREATE ACCOUNT</h1>

          <p>
            Join Iron Elite and explore
            premium fitness products.
          </p>

        </div>


        <div className="login-right">

          <h2>Register</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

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
                : "Register"}

            </button>

            {error && (
              <p className="error-msg">
                {error}
              </p>
            )}

          </form>


          <div className="bottom-text">

            Already have an account?

            <span onClick={openLogin}>
              Login
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default RegisterModal;