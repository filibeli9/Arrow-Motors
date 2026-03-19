"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Container, Row, Col } from "react-bootstrap";
import { images } from "./gallery-images-data";
import PaginationControls from "./pagination-controls";
import ModalImage from "./modal";
import "./index.scss";

const imagesPerPage = 12;

const Gallery = () => {
  const [show, setShow] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const handleShow = (index) => {
    setCurrentIndex(index);
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
  };

  const goToNextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToPreviousImage = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  const totalPages = Math.ceil(images.length / imagesPerPage);
  const startIndex = (currentPage - 1) * imagesPerPage;
  const endIndex = Math.min(startIndex + imagesPerPage, images.length);
  const currentImages = images.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <Container fluid className="gallery-main-container pt-3">
      <Row className="container mx-auto">
        {currentImages.map((image, index) => (
          <Col
            xs={6}
            md={4}
            lg={3}
            key={index}
            className="d-flex-block justify-content-center align-items-center p-0 "
          >
            <div
              className="zoom-image-container overflow-hidden position-relative  m-2 m-md-3 rounded-2"
              style={{ minWidth: "85%", minHeight: "14rem" }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                onClick={() => handleShow(startIndex + index)}
                style={{ cursor: "pointer" }}
                className="zoom-image rounded-1 object-fit-cover"
              />
            </div>
          </Col>
        ))}
      </Row>

      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />

      <ModalImage
        show={show}
        handleClose={handleClose}
        currentIndex={currentIndex}
        goToNextImage={goToNextImage}
        goToPreviousImage={goToPreviousImage}
        images={images}
      />
    </Container>
  );
};

export default Gallery;
