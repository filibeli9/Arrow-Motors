import Image from 'next/image'
import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import "./customer.scss"
import { constants } from '@/constants'


const { servicetxt: {title, desc1, desc2}}= constants
const Customer = () => {
  return (
    <Container className='customer-service'>
        <Row>
        <Col  sm={6} md={6} lg={3} >
        <div style={{ position: 'relative', width: '100%', height: '400px', display:'block'}}>
          <Image 
          src="/customerservice-images/img1.jpg" 
          alt="Customer Service"
          fill 
        style={{ objectFit: 'cover' }}/>
           </div>
        
        </Col>
        <Col className="info" sm={6} md={6} lg={9}>
          <div className="customer-info">
          <h2>{title[0]}</h2>
            <p>{desc1[0]}</p>
            <p>{desc1[1]}</p>
            <p>{desc1[2]}</p>
            <p>{desc1[3]}</p>
            </div>
           
        </Col>
        </Row>
        <Row>
        
        <Col className="info" sm={6} md={6} lg={9}>
          <div className="customer-info">
          <h2>{title[1]}</h2>
            <h5>{title[2]}</h5>
            <p>{desc2[0]}</p> 
            <h5>{title[3]}</h5>
            <p>{desc2[1]}</p>
            <h5>{title[4]}</h5>
            <p>{desc2[2]}</p>
            <h5>{title[5]}</h5>
            <p>{desc2[3]}</p>
            </div>
            
        </Col>
        <Col  sm={6} md={6} lg={3}>
        <div style={{ position: 'relative', width: '100%', height: '500px',display:'block'}}>
           <Image
          src="/customerservice-images/img2.jpg" 
          alt="Customer Service"
          fill 
          style={{ objectFit: 'cover' }}
           className='second-img'/>
            </div>
        
        </Col>
        </Row>
      
    </Container>
  )
}

export default Customer
