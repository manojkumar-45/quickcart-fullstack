import React from "react";
import { useNavigate } from "react-router-dom";
import successGif from "../assets/success1.gif"; 

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="orderPlaced" style={styles.container}>
      <img src={successGif} alt="Order Success" style={styles.gif} />
      <h2 style={styles.title}>Order Placed Successfully!</h2>
      <p style={styles.subtitle}>Thank you for shopping with us.</p>
      <button style={styles.button} onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  );
};


const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "80vh",
    textAlign: "center",
    backgroundColor: "white",
    padding: "20px",
  },
  gif: {
    width: "200px",
    height: "200px",
    marginBottom: "20px",
  },
  title: {
    fontSize: "28px",
    color: "#4BB543",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "18px",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "orangered",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default OrderSuccess;
