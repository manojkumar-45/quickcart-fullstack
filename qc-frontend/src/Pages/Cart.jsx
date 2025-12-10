import React, { use, useContext } from 'react'
import { loginContext } from '../App'
import { useNavigate } from "react-router-dom";


const Cart = () => {
    const navigate = useNavigate();


const {carts,setCarts} = useContext(loginContext);

// Increase quantity
function increaseQty(id) {
  setCarts((prevCarts) =>
    prevCarts.map((item) =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    )
  );
}

// Decrease quantity 
function decreaseQty(id) {
  setCarts((prevCarts) =>
    prevCarts
      .map((item) =>
        item.id === id ? { ...item, qty: item.qty - 1 } : item
      )
      .filter((item) => item.qty > 0) // remove if qty <= 0
  );
}

  return (
    <div>
    <div>
      <div className="cart-items">
  {Array.isArray(carts) && carts.length > 0 ? (
    carts.map((cart) => (
      <div className="cart-card" key={cart.id}>
  <img src={cart.image} alt={cart.name} />

  <div className="cart-text">
    <div className="cart-info">
      <h3>{cart.name}</h3>
      <p>{cart.description}</p>
    </div>

    <div className="cart-actions">
      <div className="qty-control">
      
        <button onClick={() => decreaseQty(cart.id)}>-</button>
        <span>{cart.qty}</span>
        <button onClick={() => increaseQty(cart.id)}>+</button>
      </div>
     

     <p>Total :₹ {cart.price * cart.qty}</p>
    </div>
  </div>
</div>

    ))
  ) : (
    <p class="text-center">Your cart is empty</p> 
  )}
</div>
    </div>

    <div className='place-div'>
      {carts.length > 0 && (
        <button className='placeorder-btn' onClick={() => navigate("/placeorder")}>
          Place Order
        </button>
      )}
    </div>

    </div>
  )
}

export default Cart