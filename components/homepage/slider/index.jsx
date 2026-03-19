"use client";

import React, { useState, useEffect } from "react";
import './slider.scss';

const Slider = () => {
  // Videos array
  const videos = [
    "slider/video1.mp4",
    "slider/video2.mp4",
    "slider/video3.mp4",
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Automatically move to the next slide after a certain interval
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 50000); // Change video every 50 seconds

    return () => clearInterval(interval); // Clean up the interval on component unmount
  }, [currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === videos.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? videos.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="slider">
      <video
        key={currentIndex}
        src={videos[currentIndex]}
        autoPlay
        loop
        muted
        playsInline
        className="slider-video"
      ></video>
      <div className="slider-buttons">
        <button className="left-arrow" onClick={prevSlide}>
          &#10094;
        </button>
        <button className="right-arrow" onClick={nextSlide}>
          &#10095;
        </button>
      </div>
    </div>
  );
};

export default Slider;
