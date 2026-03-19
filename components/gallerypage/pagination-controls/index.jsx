import React from "react";
import Button from "react-bootstrap/Button";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa6";

const PaginationControls = ({ currentPage, totalPages, handlePageChange }) => {
  return (
    <div className="d-flex justify-content-center align-items-center py-4">
      <Button
        variant="secondary"
        disabled={currentPage === 1}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        <FaChevronLeft />
      </Button>
      <span className="mx-3">{`Sayfa ${currentPage} / ${totalPages}`}</span>
      <Button
        variant="secondary"
        disabled={currentPage === totalPages}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        <FaChevronRight />
      </Button>
    </div>
  );
};

export default PaginationControls;