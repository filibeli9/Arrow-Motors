import { Container } from "react-bootstrap";

const ProductDescription = ({ product }) => {
  return (
    <Container fluid className="py-4 bg-light px-auto">
      <div className="mx-auto" style={{ width: "90%" }}>
        <p className="text-center fs-4">{product.supDesc}</p>
        <h1 className="mb-1 fw-bolder text-center">{product.title1}</h1>
        <p className="mb-3 text-center">{product.subDesc1}</p>
        <div className="desc2">
          <h1 className="mb-1 fw-bolder text-center">{product.title2}</h1>
          <p className="text-center">{product.subDesc2}</p>
        </div>
      </div>
    </Container>
  );
};

export default ProductDescription;
