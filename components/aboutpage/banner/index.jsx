"use client";
import React from "react";
import "./about-banner.scss";
import { Button, Container } from "react-bootstrap";
import Image from "next/image";
import AboutBannerData from "./about-banner-data.json"; // JSON verisini import et

const AboutBanner = () => {
  const { banner } = AboutBannerData;

  return (
    <section className="about-banner-container position-relative p-0 m-0">
      <Image
        src={banner.imageSrc}
        alt={banner.imageAlt}
        fill
        className="about-banner-image position-absolute object-fit-cover"
      />

      <Container className="about-banner-text-container text-white position-absolute end-0 start-0 d-flex flex-column align-items-start align-items-md-center gap-2 p-3 my-0 mx-auto">
        <h3 className="about-banner-title fs-6 fs-md-3 my-0 mb-md-1 fw-bold">{banner.title}</h3>
        <h4 className="about-banner-subtitle my-0 mb-md-2 fs-6 fs-md-4 fw-bold">{banner.subtitle}</h4>
        <p className="about-banner-description fw-semibold mb-3">
          {banner.description}
        </p>
        <div className="about-banner-buttons d-flex justify-content-center align-items-center gap-3">
          {banner.buttons.map((button, index) => (
            <Button
              key={index}
              variant={button.variant}
              className={`${button.className} rounded-0 border-2 fw-bold`}
            >
              {button.label}
            </Button>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default AboutBanner;
