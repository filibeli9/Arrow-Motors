import React from "react";
import { Container } from "react-bootstrap";
import { constants } from "../../constants/index";

export const ContactMap = () => {
  return (
    <Container>
    <iframe
      src={constants.website.mapEmbedUrl}
      width="100%"
      height="350"
      style={{border:0}}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
    </Container> 
 
  );
};
