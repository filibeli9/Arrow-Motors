import { Container } from "react-bootstrap";
import ProductCard from "./product-card";

const Products = () => {
  return (
    <Container fluid className="bg-dark">
      <ProductCard />
    </Container>
  );
};

export default Products;
