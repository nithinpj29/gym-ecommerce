import React from "react";
import { Link } from "react-router-dom";
import "../styles/payment.css";

function PaymentSuccess() {
  return (
    <div className="payment-page success-bg">

      <div className="payment-card">

        {/* Success Icon */}
        <div className="success-icon">
          ✓
        </div>

        <h1>Payment Successful!</h1>

        <h3>Thank you for your purchase.</h3>

        <p className="payment-message">
          Your payment has been received successfully.
          Your order is now being processed and you'll receive
          a confirmation email shortly.
        </p>

        {/* Order Summary */}

        <div className="summary-box">

          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Order ID</span>
            <span>#ORD348976</span>
          </div>

          <div className="summary-row">
            <span>Payment Status</span>
            <span className="paid">Paid</span>
          </div>

          <div className="summary-row">
            <span>Payment Method</span>
            <span>Credit Card</span>
          </div>

          <div className="summary-row">
            <span>Total Amount</span>
            <span>₹999</span>
          </div>

        </div>

        {/* Buttons */}

        <div className="payment-buttons">

          <Link to="/" className="continue-btn">
            Continue Shopping
          </Link>

          <Link to="/orders" className="order-btn">
            View My Orders
          </Link>

        </div>

      </div>

    </div>
  );
}

export default PaymentSuccess;