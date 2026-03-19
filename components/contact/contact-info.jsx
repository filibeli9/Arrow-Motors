import React from 'react';
import {constants} from "../../constants/index";
import "./contact-info.scss"
import {Button, Container } from 'react-bootstrap';
import {LiaEnvelope, LiaMapMarkedAltSolid} from "react-icons/lia"
import { BsFillTelephoneFill } from 'react-icons/bs';

const ContactInfo = () => {
    const { website: {phone, email, address, mapUrl}} = constants

  return (
   <Container>
    {/* <div className="btn-comment">
   <Button href={`${comment}`} target="blank" variant="secondary">Yorumlar </Button>
    </div> */}
    <ul className="contact-info">
    <li><a href={`${mapUrl}`} target="_blank" rel='noreferrer'><span><LiaMapMarkedAltSolid/></span>{address}</a></li>
    <hr />
    <li><a href={`tel:${phone}`}><span><BsFillTelephoneFill/></span>{phone}</a></li>
    <hr />
    <li><a href={`mailto:${email}`}><span><LiaEnvelope/></span>{email}</a></li>
   </ul>
   </Container>
  )
}

export default ContactInfo











