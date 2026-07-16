import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBanners } from "./redux/bannerSlice";

function Hero() {
  const dispatch = useDispatch();
  const { banners, status} = useSelector((state) => state.banners);

  const [current, setCurrent] = useState(0);
  const intervalRef = useRef(null);
  const isPaused = useRef(false);

  // Fetch banners
 useEffect(() => {
  // ✅ Only call API once (when app starts)
  if (status === "idle") {
    dispatch(fetchBanners());
  }
}, [status, dispatch]);


  // Slider logic
  useEffect(() => {
    if (banners.length === 0) return;

    intervalRef.current = setInterval(() => {
      if (!isPaused.current) {
        setCurrent((prev) =>
          prev === banners.length - 1 ? 0 : prev + 1
        );
      }
    }, 4000);

    return () => clearInterval(intervalRef.current);
  }, [banners]);

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === banners.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? banners.length - 1 : prev - 1
    );
  };

  if (status === "loading") return <h2>Loading banners...</h2>;

  return (
    <section
      className="hero"
      onMouseEnter={() => (isPaused.current = true)}
      onMouseLeave={() => (isPaused.current = false)}
    >
      {banners.map((slide, index) => (
        <div
          key={slide._id}
          className={`slide ${index === current ? "active" : ""}`}
        >
          <img src={slide.image} alt={slide.title} />

          <div className="hero-content">
            <h1>{slide.title}</h1>
            <p>{slide.description}</p>

            <button className="btn-primary">Shop Now</button>
            <button className="btn-outline">Explore</button>
          </div>
        </div>
      ))}

      <button className="prev" onClick={prevSlide}>
        ❮
      </button>

      <button className="next" onClick={nextSlide}>
        ❯
      </button>
    </section>
  );
}

export default Hero;
