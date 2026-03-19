"use client";
import Link from "next/link";
import { Col, Image } from "react-bootstrap";

const MenuItem = ({ category, onClick, active }) => {
  return (
    <Col
      xs={12}
      md={6}
      lg={4}
      className={`mx-1 position-relative menuItem m-0 px-0 py-1 mt-4 pb-4 ${active}`}
      onClick={onClick}
    >
      <Link href={`/products/${category.slug}`}>
        <Image
          fluid
          src={category.image}
          width={300}
          height={"auto"}
          className="position-relative top-0 bottom-0 start-0 end-0"
        />
        <h3 className="text-center my-0">{category.name}</h3>
      </Link>
    </Col>
  );
};

export default MenuItem;
