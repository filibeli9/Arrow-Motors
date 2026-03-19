"use client";
import { constants } from '@/constants'
import React, { useEffect, useState } from "react";
import "./content-section.scss";
import { Container } from 'react-bootstrap';

const { contentSec: {title, desc}}= constants
const ContentSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Bir kez bileşen yüklendiğinde, kaydırma animasyonunu başlat
    const handleScroll = () => {
      if (window.scrollY > 100) { // Yeterince aşağı kaydırıldığında animasyonu başlat
        setIsVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
    <Container fluid>
    <section className={`container content-section ${isVisible ? "visible" : ""}`}>
      <div className="text-section">
        <h2>{title[0]}</h2>
        <h1>{title[1]}</h1>
        <p>
        {desc[0]}
        </p>
      </div>
      <div className="image-section">
        <img src="contentSectionImg/aroraFabrika.webp" alt="Arora Motor Fabrikasi" />
      </div>
    </section></Container>
    <Container fluid className="bg-black">
    <section className={`container content-section second-section ${isVisible ? "visible" : ""}`}>
      <div className="text-section ">
        <h2>{title[0]}</h2>
        <h1>{title[1]}</h1>
        <p>
        {desc[0]}
        </p>
      </div>
      <div className="image-section ">
        <img src="contentSectionImg/arora-motor.webp" alt="Arora Motor Fabrikasi" className='second-img'/>
      </div>
    </section>
    </Container>
    </>
  );
};

export default ContentSection;