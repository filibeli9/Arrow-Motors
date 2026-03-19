import React, { useState } from 'react';
import { Button, Col, Container, Form, Row } from 'react-bootstrap';
import ContactInfo from './contact-info';
import "./contact-form.scss";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [validated, setValidated] = useState(false);

  // Form submit işlemi
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    // Form doğrulaması yapılıyor
    if (form.checkValidity() === false) {
      e.stopPropagation();
    } else {
      // Form verilerini API rotasına gönder
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        alert('Mesajınız başarıyla gönderildi!');
      } else {
        alert('Mesaj gönderimi başarısız.');
      }
    }

    setValidated(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <Container className='contact-section'>
        <h5 className="text-center "><p>Satış, servis hizmeti, yedek parça ve tüm hizmetlerimiz ile ilgili bilgi almak için bize ulaşın.
        </p></h5>
      <Row className='g-5'>
        <Col md={6}>
          <ContactInfo />
        </Col>
        <Col md={6} className='contact-form'>
          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="name">
              <Form.Label>İsim Soyisim</Form.Label>
              <Form.Control
                required
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
              <Form.Control.Feedback type="invalid">
                Lütfen adınızı girin.
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email</Form.Label>
              <Form.Control
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              <Form.Control.Feedback type="invalid">
                Lütfen geçerli bir email adresi girin.
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="phone">
              <Form.Label>Telefon</Form.Label>
              <Form.Control
                required
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
              <Form.Control.Feedback type="invalid">
                Lütfen telefon numaranızı girin.
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="message">
              <Form.Label>Mesajınız</Form.Label>
              <Form.Control
                required
                as="textarea"
                rows={3}
                name="message"
                value={formData.message}
                onChange={handleChange}
              />
              <Form.Control.Feedback type="invalid">
                Lütfen mesajınızı yazın.
              </Form.Control.Feedback>
            </Form.Group>

            <div className="text-center">
              <Button variant="secondary" type="submit">
                Gönder
              </Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default ContactForm;
