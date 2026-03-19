import React from 'react'
import "./footer-motors.scss"
import { Container, Dropdown } from 'react-bootstrap'
import categories from "./categories.json"

const FooterMotors = () => {
  return (
    <Container fluid className="footer-motors-container">
    {categories.map((category) => (
      <div key={category.id} className="dropdown-container">
        <Dropdown>
        <Dropdown.Toggle variant="secondry" id="dropdown-basic">
              {category.name}
            </Dropdown.Toggle>

            <Dropdown.Menu>
              {category.items.map((item, index) => (
                <Dropdown.Item key={index} href="#">{item}</Dropdown.Item>
              ))}
            </Dropdown.Menu>
        </Dropdown>

      </div>
    ))}
    </Container>
  )
}

export default FooterMotors
