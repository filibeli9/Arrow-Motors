"use client";
import { useEffect, useState } from "react";
import ProductGallery from "./product-gallery";
import MenuCarousel from "../productspage/menu-carousel";
import ProductDescription from "./product-description";
import ProductSpecification from "./product-specification";
import { Col, Container, Row } from "react-bootstrap";
import models from "../productspage/modalscategory.json";
import Spacer from "../common/spacer";
import { useParams } from "next/navigation";
import ProductFeatures from "./product-features";

const ProductsDetails = () => {
  const { id } = useParams();
  const numericId = parseInt(id, 10);
  const [selectedCategory, setSelectedCategory] = useState({});
  const [product, setProduct] = useState({});

  useEffect(() => {
    if (numericId) {
      const category = models.find((c) =>
        c.items.find((i) => i.id === numericId)
      );
      if (category) {
        setSelectedCategory(category);
        const foundProduct = category.items.find((i) => i.id === numericId);
        setProduct(category.items[0]);
      }
    } else {
      const defaultCategory = models[0];
      setSelectedCategory(defaultCategory);
      setProduct(defaultCategory?.items[0] || {});
    }
  }, [numericId]);
  return (
    <Container>
      <MenuCarousel setSelectedCategory={setSelectedCategory} />
      <Spacer height={50} />
      <Row className="bg-light pt-5 d-flex flex-row justify-content-between">
        <Col
          sm={12}
          md={12}
          lg={product.name == "SMART 100" ? 12 : 10}
          className="d-flex flex-column justify-content-evenly pt-0 mt-0"
        >
          <ProductGallery images={product?.images} />
          <Spacer height={10} />
          <ProductDescription product={product} />
        </Col>
        <Col sm={12} md={12} lg={2} className="pe-3 py-0 mt-0 ">
          <ProductFeatures product={product} />
        </Col>
      </Row>
      <Spacer />
      <ProductSpecification product={product} />
    </Container>
  );
};

export default ProductsDetails;
