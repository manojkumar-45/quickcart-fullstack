import React, { useContext, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { products } from "../Data/data";
import { loginContext } from "../App";

gsap.registerPlugin(ScrollTrigger);

const Products = () => {
  const { carts, setCarts } = useContext(loginContext);

  const cardsRef = useRef([]);
  const containerRef = useRef(null);

  // Add each product card ref
  cardsRef.current = [];
  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  function handleCart(product) {
    setCarts((prevCarts) => {
      const existing = prevCarts.find((item) => item.id === product.id);

      if (existing) {
        return prevCarts.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prevCarts, { ...product, qty: 1 }];
    });
  }

  useEffect(() => {
    // Scroll-triggered GSAP stagger animation
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.15,

        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",  // animation starts when container reaches 80% of screen
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  return (
    <div
      className="products-container"
      id="products-container"
      ref={containerRef}
    >
      <h2>Popular Products</h2>

      <div className="products-items">
        {products.map((product) => (
          <div
            key={product.id}
            className="products-card"
            ref={addToRefs}
          >
            <img src={product.image} alt="" />

            <div className="product-text">
              <h3>{product.name}</h3>
              <p>{product.description}</p>

              <div className="addcart-btn">
                <p>₹{product.price}</p>
                <button onClick={() => handleCart(product)}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Products;


