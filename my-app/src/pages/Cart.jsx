import React from 'react';
import '../styles/cart.css';
import { useDispatch, useSelector } from 'react-redux';
import { addToCartApi } from '../api/cartApi';

const CartPage = (/*{ cartItems, onUpdateQuantity, onRemove }*/) => {
  //const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const { cartItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
const onUpdateQuantity=2;
const onRemove =1;
console.log(cartItems,"fff")
let item={
  "user": "6a50d28568952074680cd0dc",
  "productId": "6a4515e86f0d118da28f70b8",
  "quantity": 2
}

const handleAddToCartToDB = () => {
  dispatch(addToCartApi(
    {
  "user": "6a50d28568952074680cd0dc",
  "productId": "6a4515e86f0d118da28f70b8",
  "quantity": 2
}

  ))
}


  return (
    <main className="cart-main">
      <div className="cart-header">
        <h1>YOUR ARSENAL <span>/ SHOPPING CART</span></h1>
      </div>

      <div className="cart-grid">
        {/* Left: Items */}
        <div className="items-column">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item-card">
              <img src={item.image[0]} alt={item.name} />
              <div className="item-info">
                <p className="category">{item.category}</p>
                <h3>{item.name}</h3>
                <p className="price">${item.price}</p>
                
                <div className="controls">
                  <div className="quantity-selector">
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
                    <input type="number" value={item.quantity} readOnly />
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <button className="remove-btn" onClick={() => onRemove(item.id)}>
                    REMOVE
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Summary */}
        <div className="summary-column">
          <div className="summary-box">
            <h2>ORDER SUMMARY</h2>
            <div className="summary-row"><span>SUBTOTAL</span> <span>${subtotal.toFixed(2)}</span></div>
            <div className="summary-row"><span>SHIPPING</span> <span className="free">FREE</span></div>
            <div className="total-row">
              <span>TOTAL</span>
              <span className="total-price">${(subtotal * 1.08).toFixed(2)}</span>
            </div>
            <button className="checkout-btn">PROCEED TO CHECKOUT</button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CartPage;