"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";
import { Navigation, Autoplay } from "swiper/modules";
import { Container } from "react-bootstrap";
import Image from "next/image";
import "./customers-gallery.scss";
import { customerImages } from "./customer-images-data";
import Link from "next/link";
SwiperCore.use([Navigation, Autoplay]);

const CustomersGallery = () => {
  const settings = {
    loop: true,
    spaceBetween: 30,
    navigation: true,

    breakpoints: {
      576: {
        slidesPerView: 2,
      },
      992: {
        slidesPerView: 3,
      },
    },
  };

  return (
    <div className="bg-secondary pt-2 pb-5">
      <Container className="position-relative">
        <div className="text-with-lines position-absolute top-0 start-50 translate-middle-x text-white">
          <span className="customers-gallery-title fs-4 fw-bold mt-2 pb-2">
            Müşteri Memnuniyetini Önemsiyoruz
          </span>
        </div>

        <Swiper {...settings}>
          {customerImages.map((image, index) => (
            <SwiperSlide
              key={index}
              className="d-flex justify-content-center align-items-center"
            >
              <Link
                className="customers-galery-img-link w-100 h-100"
                href="/gallery"
              >
                <div
                  className="customers-gallery-img-container position-relative rounded-1 overflow-hidden"
                >
                  <Image
                    fill
                    className="customers-gallery-img object-fit-cover"
                    src={image.src}
                    alt={image.alt}
                  />
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </div>
  );
};

export default CustomersGallery;
