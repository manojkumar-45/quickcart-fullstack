import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ps from "../assets/mb_img.png";

const Hero = () => {
  const heroRef = useRef(null);
  const headingRef = useRef(null);
  const textRef = useRef(null);
  const btnRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(heroRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 })

      .fromTo(
        headingRef.current,
        { opacity: 0, x: -60 },
        { opacity: 1, x: 0, duration: 0.7 },
        "-=0.2"
      )

      .fromTo(
        textRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.4"
      )

      .fromTo(
        btnRef.current,
        { opacity: 0, scale: 0.6 },
        { opacity: 1, scale: 1, duration: 0.6 },
        "-=0.5"
      )

      .fromTo(
        imgRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1 },
        "-=0.8"
      );
  }, []);

  return (
    <div className="container-fluid hero-section" ref={heroRef}>
      <div className="row align-items-center h-100 ">
        <div className="herosec-left col-md-6 p-4 ">
          <div ref={headingRef}>
            <p className="text-muted">Hurry Up only few left!</p>
            <h1 className="fw-bold">
              Next-Level Performance Thin And Light - Yet so powerful!
            </h1>
          </div>

          <div className="shop-now">
            <button className="btn btn-orange" ref={btnRef}>
              <a href="#products-container" className="text-white">
                Shop Now
              </a>
            </button>

            <a
              href="#products-container"
              className="explore-link"
              ref={textRef}
            >
              Explore Deals
              <svg
                style={{ marginLeft: "3px", marginBottom: "2px" }}
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"
                />
              </svg>
            </a>
          </div>

         
        </div>

        <div className="hero-img-con col-md-6 text-center">
          <img
            src={ps}
            alt="Laptop"
            ref={imgRef}
            className="img-fluid hero-img"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
