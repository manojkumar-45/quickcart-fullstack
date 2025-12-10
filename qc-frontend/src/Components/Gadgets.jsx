import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gadgets } from "../Data/data";
import { useNavigate } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const Gadgets = () => {
  const navigate = useNavigate();

  const gadgetCardsRef = useRef([]);
  const containerRef = useRef(null);

  gadgetCardsRef.current = [];

  const addToRefs = (el) => {
    if (el && !gadgetCardsRef.current.includes(el)) {
      gadgetCardsRef.current.push(el);
    }
  };

  useEffect(() => {
    gsap.fromTo(
      gadgetCardsRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.15,

        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        }
      }
    );
  }, []);

  return (
    <div className="gadgets-container" id="gadgets-container" ref={containerRef}>
      <h2>Gadgets</h2>

      <div
        className="gadgets-items"
        onClick={() => {
          navigate("/gadgetspage");
        }}
      >
        {gadgets.map((gadget) => (
          <div
            key={gadget.id}
            ref={addToRefs}
            className={`gadgets-cards ${
              gadget.name === "Controllers" ? "controllers-card" : ""
            }`}
          >
            <img src={gadget.image} alt="" />
            <p>{gadget.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gadgets;
