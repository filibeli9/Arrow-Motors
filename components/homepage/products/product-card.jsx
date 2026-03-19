import Image from "next/image";
import { Row, Col, Container } from "react-bootstrap";
import products from "./products.json";
import "./index.scss";
import Link from "next/link";

const ProductCard = () => {
  return (
    <Container className="productCon bg-dark py-5">
      <Row className="justify-content-center g-4 mt-0">
        {products.map((prod) => (
          <Col
            sm={12}
            md={6}
            lg={4}
            xl={3}
            key={prod.id}
            className="position-relative  customCard bg-white"
          >
            <Link href={`/products/${prod.slug}`}>
              <Image
                src={prod.image}
                alt={prod.name}
                width={250}
                height={250}
                className="card-img-top"
              />
              <h2 className="fw-bold text-black">{prod.name}</h2>
              <p href={`/products/${prod.slug}`} className="d-none text-black mt-3 fw-semibold">
                DAHA FAZLA
              </p>
            </Link>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ProductCard;
