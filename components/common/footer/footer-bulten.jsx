import { useState } from "react";
import { Col, Row } from "react-bootstrap";
import "./footer-bulten.scss";

const FooterBulten = () => {

  const [emailValue, setEmailValue] = useState("");
  const webAppUrl = "https://script.google.com/macros/s/AKfycbyVyQkX_gkioYWYzbsdUieJe9QbMhap1kjVSRoaIWiz2FbqucQpFjwf7e1Uv2SaaFHk/exec"; // Google Apps Script web uygulamanızın URL'sini buraya ekleyin

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch(webAppUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        email: emailValue,
      }),
    })
      .then(response => response.text())
      .then(result => {
        alert(`Haber bültenine kaydolundu: ${emailValue}`);
        setEmailValue(""); // Gönderim sonrası inputu temizler
      })
      .catch(error => {
        console.error("Hata:", error);
        alert("Bir hata oluştu. Lütfen tekrar deneyin.");
      });
  };

  return (
    <Row className="newsletter-section">
      <Col sm={2} lg={2} className="newsletter-content">
        <div>
          <h1>Haber Bülteni</h1>
          <p>
            Firmamızdan ve motosiklet sektöründeki gelişmelerden
            haberdar olmak için bültenimize kayıt olun.
          </p>
        </div>
      </Col>
      <Col>
        <div className="newsletter-form-container">
          <form onSubmit={handleSubmit} className="newsletter-form">
            <div className="input-container">
              <input
                type="email"
                placeholder="E-mail adresinizi giriniz"
                value={emailValue}
                onChange={(e) => setEmailValue(e.target.value)}
                required
              />
              <button type="submit">Gönder</button>
            </div>
          </form>
        </div>
      </Col>
    </Row>
  );
}

export default FooterBulten;
