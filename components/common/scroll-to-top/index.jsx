"use client"
import React, { useState, useEffect } from 'react';
import { FaChevronUp } from 'react-icons/fa'; // Yukarı çıkmak için bir ok simgesi
import './scroll-to-top.scss'; // Stil dosyası

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <div className="scroll-to-top position-fixed">
      {isVisible && (
        <div onClick={scrollToTop} className="scroll-button rounded-circle bg-white p-2 shadow">
          <FaChevronUp className='fs-3' />
        </div>
      )}
    </div>
  );
};

export default ScrollToTop;