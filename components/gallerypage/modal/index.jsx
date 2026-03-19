import React from "react";
import { Modal, Button } from "react-bootstrap";
import Image from "next/image";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa6";
import "./modal.scss"
const ModalImage = ({ show, handleClose, currentIndex, goToNextImage, goToPreviousImage, images }) => {
  return (
    <Modal show={show} onHide={handleClose} centered className="custom-modal">
      <Modal.Header closeButton>
        <Modal.Title className="fs-6">Class Motors Galeri</Modal.Title>
      </Modal.Header>
      <Modal.Body className="text-center py-4">
        <div className="modal-image-container">
          <Button
            variant="none"
            className="text-white modal-nav-btn prev-btn"
            onClick={goToPreviousImage}
          >
            <FaChevronLeft />
          </Button>
          <Image
            src={images[currentIndex].src}
            alt={images[currentIndex].alt}
            width={450}
            height={450}
            className="object-fit-cover m-0"
          />
          <Button
            variant="none"
            className="text-white modal-nav-btn next-btn"
            onClick={goToNextImage}
          >
            <FaChevronRight />
          </Button>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default ModalImage;
