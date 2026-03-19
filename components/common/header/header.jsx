"use client";
import Image from "next/image";
import Link from "next/link";
import { Col, Container, Nav, Navbar } from "react-bootstrap";
import "./header.scss";
import Topbar from "./topbar";

const Header = () => {
  return (
    <Container className="header d-flex justify-content-between">
      <Col sm={4} md={3} lg={2}>
        <Link href="/" className="logo">
          <Image
            src="logo.svg"
            alt="class motors-arora"
            width={200}
            height={100}
          />
        </Link>
      </Col>
      <Col
        sm={8}
        md={9}
        lg={10}
        className="d-flex flex-column justify-content-center align-items-end menus"
      >
        <Topbar />
        <Navbar expand="lg" className="bg-white menubar me-0 pe-0">
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="/">ANASAYFA</Nav.Link>
              <Nav.Link href="/about">HAKKIMIZDA</Nav.Link>
              <Nav.Link href="/products">MODELLER</Nav.Link>
              <Nav.Link href="/customer">MÜŞTERİ HİZMETLERİ</Nav.Link>
              <Nav.Link href="/gallery">GALERİ</Nav.Link>
              <Nav.Link href="/contact">İLETİŞİM</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Navbar>
      </Col>
    </Container>
  );
};

export default Header;
