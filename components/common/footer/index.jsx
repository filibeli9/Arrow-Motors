"use client";
import { useState } from "react";
import Container from "react-bootstrap/Container";
import "./index.scss";
import { Col, Nav, Row } from "react-bootstrap";
import Image from "next/image";
import { constants } from '../../../constants/index';
import { FaFacebook, FaInstagram, FaLocationDot, FaWhatsapp, FaYoutube } from "react-icons/fa6";
import { BsFillTelephoneFill } from 'react-icons/bs';
import { MdEmail } from 'react-icons/md';
import Link from "next/link";
import FooterMotors from "./footer-motors";
import FooterBulten from "./footer-bulten";

let currentYear = new Date().getFullYear();

const Footer = () => {
  const { website: { phone, mapUrl, address, email, instagram, whatsapp, facebook, youtube } } = constants;



 

  return (
    <footer className="footer">
  




<Container>

 
    <FooterBulten/>

    <FooterMotors />
    

        <Row className="footer-top">
          {/* İlk Sütun */}
          <Col lg={3} sm={12} className="img-col">
            <Image src="logo-white.svg" className="logo" alt="class motors-arora" width={200} height={100} />
            <Image src="arora.svg" alt="class motors-arora" width={200} height={100} />
          </Col>

          {/* İletişim Sütunu */}
          <Col lg={3} sm={12}>
            <h4>İletişim</h4>
            <div className="contacts">
              <div className="section">
                <Nav.Link href={`TEL: ${phone}`} target="blank"><BsFillTelephoneFill />{`  ${phone}`}</Nav.Link>
              </div>
              <div className="section">
                <Nav.Link href={`${email}`} target="blank"><MdEmail />{`  ${email}`} </Nav.Link>
              </div>
              <div className="section">
                <Nav.Link href={`${mapUrl}`} target="blank"><FaLocationDot />{`  ${address}`}</Nav.Link>
              </div>
            </div>
          </Col>

          {/* Hızlı Menü Sütunu */}
          <Col lg={3} sm={12}>
            <h4>Hızlı Menü</h4>
            <ul>
              <li><Link href="/">ANASAYFA</Link></li>
              <li><Link href="/about">HAKKIMIZDA</Link></li>
              <li><Link href="/products">MODELLER</Link></li>
              <li><Link href="/costumer">MÜŞTERİ HİZMETLERİ</Link></li>
              <li><Link href="/gallery">GALERİ</Link></li>
              <li><Link href="/contact">İLETİŞİM</Link></li>
            </ul>
          </Col>

          {/* Sosyal Medya Sütunu */}
          <Col lg={3} sm={12}>
            <h4>Sosyal Medya</h4>
            <div className="social">
              <Nav.Link href={`${instagram}`} target="blank" className="icons"><FaInstagram /></Nav.Link>
              <Nav.Link href={`${facebook}`} target="blank" className="icons"><FaFacebook /></Nav.Link>
              <Nav.Link href={`${youtube}`} target="blank" className="icons"><FaYoutube /></Nav.Link>
              <Nav.Link href={`${whatsapp}`} target="blank" className="icons"><FaWhatsapp /></Nav.Link>
            </div>
          </Col>
        </Row>

        {/* Alt Bilgi */}
        <Container className="footer-bottom">
          <p>Copyright &copy; {currentYear} - CLASS MOTORS - ARORA</p>
        </Container>
      </Container>
    </footer>
  );
};

export default Footer;
