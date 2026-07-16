import React from "react";
import { Link } from "react-router-dom";
import "../styles/payment.css";

function PaymentCancel() {
  return (
    <div className="payment-page cancel-bg">

      <div className="payment-card">

        {/* Cancel Icon */}
        <div className="cancel-icon">
          ✕
        </div>

        <h1>Payment Cancelled</h1>

        <h3>Your payment was not completed.</h3>

        <p className="payment-message">
          No amount has been charged to your account.
          You can try again or continue shopping.
        </p>

        <div className="summary-box">

          <h2>Payment Details</h2>

          <div className="summary-row">
            <span>Status</span>
            <span className="cancelled">Cancelled</span>
          </div>

          <div className="summary-row">
            <span>Reason</span>
            <span>User Cancelled</span>
          </div>

        </div>

        <div className="payment-buttons">

          <Link to="/" className="continue-btn">
            Continue Shopping
          </Link>

          <Link to="/cart" className="retry-btn">
            Try Again
          </Link>

        </div>

      </div>

    </div>
  );
}

export default PaymentCancel;