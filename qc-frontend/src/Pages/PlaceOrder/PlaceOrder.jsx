import React, { useContext, useState } from "react";
import { loginContext } from "../../App";
import "./PlaceOrder.css";
import { useNavigate } from "react-router-dom";

const PlaceOrder = () => {
  const { carts, setCarts } = useContext(loginContext);
  const navigate = useNavigate();

  // Customer form state
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
  });

  // Handle input
  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  // Calculate total amount
  const totalAmount = carts.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  // Handle Confirm Order
  const handleOrder = async () => {
    if (carts.length === 0) {
      alert("Cart is empty!");
      return;
    }

    if (!customer.name || !customer.phone || !customer.address) {
      alert("Please fill all details");
      return;
    }

    if (!/^[0-9]{10}$/.test(customer.phone)) {
      alert("Enter a valid 10-digit phone number");
      return;
    }

    const orderPayload = {
      customerName: customer.name,
      phoneNumber: customer.phone,
      address: customer.address,
      // orderedDate: new Date().toISOString(),
      orderedDate: new Date().toLocaleString("sv-SE").replace(" ", "T"),

      totalAmount: totalAmount,
      items: carts.map((item) => ({
        name: item.name,
        qty: item.qty,
        price: item.price,
        total: item.qty * item.price,
      })),
    };

    try {
      const response = await fetch("http://localhost:8080/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload),
      });

      if (response.ok) {
        //clear cart after order
        if (setCarts) setCarts([]);

        navigate("/ordersuccess");
      } else {
        alert("Failed to place order");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="placeorder-container">
      <h2>Place Your Order</h2>

      {carts.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <>
          <div className="customer-details">
            <h3>Your Details</h3>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={customer.name}
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={customer.phone}
              onChange={handleChange}
            />

            <textarea
              name="address"
              placeholder="Full Address"
              value={customer.address}
              onChange={handleChange}
              rows="3"
            ></textarea>
          </div>

          <div className="order-summary">
            <h3>Order Summary</h3>

            {carts.map((item) => (
              <div key={item.id} className="order-item">
                <div className="order-item-left">
                  <img src={item.image} alt={item.name} />
                  <div className="order-item-info">
                    <p className="item-name">{item.name}</p>
                    <p className="item-qty">Qty: {item.qty}</p>
                  </div>
                </div>
                <p className="item-price">₹{item.price * item.qty}</p>
              </div>
            ))}

            <h3>Total: ₹{totalAmount}</h3>

            <button onClick={handleOrder}>Confirm Order</button>
          </div>
        </>
      )}
    </div>
  );
};

export default PlaceOrder;
