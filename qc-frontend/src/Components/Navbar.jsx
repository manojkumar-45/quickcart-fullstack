import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginContext } from '../App'

const Navbar = () => {
  const { isLogin, setIsLogin, carts } = useContext(loginContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false); 

  function handleLogin() {
    setIsLogin(true);
    console.log(isLogin);
  }

  return (
    <div className='headline'>
      <div className='nav'>
        <div className="nav-left">
          <h2>QuickCart</h2>
        </div>

       

        <div className={`nav-center ${menuOpen ? "open" : ""}`}>
          <Link to="/"><li>Home</li></Link>
          <a href="#products-container"><li>Products</li></a>
          <a href="#gadgets-container"><li>Gadgets</li></a>
          <a href="#footer"><li>Contact Us</li></a>
        </div>

        <div className="nav-right">
          <div className='search-icon'>
            <svg onClick={() => navigate('/cart')} xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"/>
            </svg>
            {carts.length > 0 && (
              <span className="cart-count">{carts.length}</span>
            )}
          </div>

           {/* Hamburger icon (mobile only) */}
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        
          <div className="account-btn">
            <div className="account-icon">
              <svg className='acc' xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
              </svg>
            </div>
            <button onClick={handleLogin}>Account</button>
          </div>
        </div>
      </div>
      <hr />
    </div>
  )
}

export default Navbar
