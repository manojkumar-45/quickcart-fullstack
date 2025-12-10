import React, { useContext, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { mobiles, smartwatches, speakers, headsets } from "../Data/data";
import { loginContext } from "../App";

gsap.registerPlugin(ScrollTrigger);

const GadgetsPage = () => {
  const { carts, setCarts } = useContext(loginContext);

  // Refs for each category section
  const mobileRef = useRef(null);
  const speakersRef = useRef(null);
  const headsetsRef = useRef(null);
  const smartwatchRef = useRef(null);

  // Refs for product cards
  const mobileCardsRef = useRef([]);
  const speakerCardsRef = useRef([]);
  const headsetCardsRef = useRef([]);
  const watchCardsRef = useRef([]);

  // Reset arrays on each render
  mobileCardsRef.current = [];
  speakerCardsRef.current = [];
  headsetCardsRef.current = [];
  watchCardsRef.current = [];

  function addToRefs(el, arrayRef) {
    if (el && !arrayRef.current.includes(el)) {
      arrayRef.current.push(el);
    }
  }

  function handleCart(product, category) {
    const uniqueId = `${category}-${product.id}`;

    setCarts((prevCarts) => {
      const existing = prevCarts.find((item) => item.uniqueId === uniqueId);

      if (existing) {
        return prevCarts.map((item) =>
          item.uniqueId === uniqueId ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        return [...prevCarts, { ...product, qty: 1, uniqueId }];
      }
    });
  }

  function renderProducts(items, category, arrayRef) {
    return items.map((item) => (
      <div
        key={`${category}-${item.id}`}
        className="products-card"
        ref={(el) => addToRefs(el, arrayRef)}
      >
        <img src={item.image} alt={item.name} />
        <div className="product-text">
          <h3>{item.name}</h3>
          <p>{item.description}</p>
          <div className="addcart-btn">
            <p>₹{item.price}</p>
            <button onClick={() => handleCart(item, category)}>Add to Cart</button>
          </div>
        </div>
      </div>
    ));
  }

  useEffect(() => {
    const animateCards = (cards, triggerRef) => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",

          scrollTrigger: {
            trigger: triggerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    };

    animateCards(mobileCardsRef.current, mobileRef);
    animateCards(speakerCardsRef.current, speakersRef);
    animateCards(headsetCardsRef.current, headsetsRef);
    animateCards(watchCardsRef.current, smartwatchRef);
  }, []);

  return (
    <>
      <section className="mobiletag" ref={mobileRef}>
        <h2>Mobiles</h2>
        <div className="products-items">
          {renderProducts(mobiles, "mobile", mobileCardsRef)}
        </div>
      </section>

      <section className="speakerstag" ref={speakersRef}>
        <h2>Speakers</h2>
        <div className="products-items">
          {renderProducts(speakers, "speaker", speakerCardsRef)}
        </div>
      </section>

      <section className="headsetstag" ref={headsetsRef}>
        <h2>Headsets</h2>
        <div className="products-items">
          {renderProducts(headsets, "headset", headsetCardsRef)}
        </div>
      </section>

      <section className="smartwatchestag" ref={smartwatchRef}>
        <h2>Smart Watches</h2>
        <div className="products-items">
          {renderProducts(smartwatches, "smartwatch", watchCardsRef)}
        </div>
      </section>
    </>
  );
};

export default GadgetsPage;
