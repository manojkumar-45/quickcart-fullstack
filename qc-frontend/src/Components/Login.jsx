import React, { useState } from "react";
import { useContext } from 'react'
import { loginContext } from '../App'


const Login = () => {

  const {isLogin,setIsLogin} = useContext(loginContext);
  const [isNow, setIsNow] = useState("Login"); 

function handleClose(){
  setIsLogin(false);
}

  return (
      <div className="auth-container">
      <div className="auth-box">
        <div className="close-login">

        <h2 className="auth-title">
          {isNow === "Login" ? "Login" : "Signup"}
        </h2>
        </div>
        <span onClick={handleClose}>X</span>

        {/* Login Box */}
        {isNow === "Login" && (
          <form className="auth-form">
            <input type="email" placeholder="Email" className="auth-input" />
            <input
              type="password"
              placeholder="Password"
              className="auth-input"
            />
            <button type="button" className="auth-btn login-btn">
              Login
            </button>
          </form>
        )}

        {/* Signup Box */}
        {isNow === "Signup" && (
          <form className="auth-form">
            <input type="text" placeholder="Username" className="auth-input" />
            <input type="email" placeholder="Email" className="auth-input" />
            <input
              type="password"
              placeholder="Password"
              className="auth-input"
            />
            <button type="button" className="auth-btn signup-btn">
              Signup
            </button>
          </form>
        )}

        {/* Toggle Links */}
        <div className="auth-toggle">
          {isNow === "Login" ? (
            <p>
              Don’t have an account?{" "}
              <button className="auth-link" onClick={() => setIsNow("Signup")}>
                Signup
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <button className="auth-link" onClick={() => setIsNow("Login")}>
                Login
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}


export default Login

