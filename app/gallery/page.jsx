import PageHeader from "@/components/common/page-header";
import Gallery from "@/components/gallerypage";
import React from "react";
import { Container } from "react-bootstrap";
const GalleryPage = () => {
  return (
    <Container fluid className="px-0">
      <PageHeader title="GALERİ" />
      <Gallery />
    </Container>
  );
};

export default GalleryPage;
