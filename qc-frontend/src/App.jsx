import React, { createContext, useState } from "react";
import Navbar from "./Components/Navbar";

import Contact from "./Components/Contact";
import Home from "./Pages/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Products from "./Components/Products";
import Gadgets from "./Components/Gadgets";
import Login from "./Components/Login";
import GadgetsPage from "./Pages/GadgetsPage";
import Cart from "./Pages/Cart";
import PlaceOrder from "./Pages/PlaceOrder/PlaceOrder";
import OrderSuccess from "./Pages/OrderSuccess";

export const loginContext = createContext();

const App = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [carts, setCarts] = useState([]);

  return (
    <loginContext.Provider value={{ isLogin, setIsLogin, carts, setCarts }}>
      <Router>
        <>
          <Navbar />
          {isLogin && <Login />}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/gadgets" element={<Gadgets />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gadgetspage" element={<GadgetsPage />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/placeorder" element={<PlaceOrder />} />
            <Route path="/ordersuccess" element={<OrderSuccess />} />
          </Routes>

          {/* <Contact/> */}
        </>
      </Router>
    </loginContext.Provider>
  );
};

export default App;
