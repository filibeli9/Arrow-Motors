import "./page-header.scss";
import React from "react";
import { Card, Container } from "react-bootstrap";

const PageHeader = (props) => {
  return (
    <section className="container-fluid page-header">
      <Container className="p-3 text-white">
        <h2 className=" fw-bold">CLASS MOTORS</h2>
        <h1 className=" fw-bold">{props.title}</h1>
      </Container>
    </section>
  );
};

export default PageHeader;
