"use client";
import React, { useEffect, useState } from "react";
import { Container, Row, Col, Figure } from "react-bootstrap";
import modalscategories from "./modalscategory.json";
import "./products-category.scss";
import MenuCarousel from "./menu-carousel";
import { useParams } from "next/navigation";
import Link from "next/link";

const ProductCategory = () => {
  const { slug } = useParams();
  const [selectedCategory, setSelectedCategory] = useState({});

  useEffect(() => {
    if (slug) {
      const category = modalscategories.find((c) => c.slug === slug);
      if (category) {
        setSelectedCategory(category);
      }
    } else {
      setSelectedCategory(modalscategories[0]);
    }
  }, [slug]);

  return (
    <Container className="px-3 mb-5 ">
      <MenuCarousel setSelectedCategory={setSelectedCategory} />

      <Row className="bg-primary mt-4 d-flex justify-content-center align-items-center gap-5 py-5 mx-0 ">
        <h1 className="text-center mb-0 selected-category text-white">{selectedCategory.name}</h1>
        {selectedCategory?.items?.map((item) => (
          <Col lg={3} md={5} sm={10} xs={9} key={item.id} className="bg-white shadow-lg rounded-1">
            <Link
              href={`/products/${selectedCategory.slug}/details/${item.id}`}
            >
              <Figure>
                <Figure.Image
                  width={400}
                  height={300}
                  alt={item.name}
                  src={item.images[0] || "placeholder-image.jpg"}
                />
                <Figure.Caption className="figure-title">
                  {item.name}
                </Figure.Caption>
              </Figure>
            </Link>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ProductCategory;
