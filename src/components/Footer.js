import React from "react";
import { Container } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="bg-dark text-light text-center py-3">
      <Container>
      <h5>GET IN TOUCH</h5>
        <p>To Request Any Information</p>
        <p>Telephone: <a href="tel:+61290520803" className="text-white">0290520803</a></p>
        <p>Email: <a href="mailto:admin@optwisegroup.com.au" className="text-white">admin@optwise.com.au</a></p>
        <p>Address: Level 12, 141 Walker Street, Sydney NSW 2060</p>
        <p>© {new Date().getFullYear()} Optwise Group. All rights reserved.</p>
      </Container>
    </footer>
  );
};

export default Footer;