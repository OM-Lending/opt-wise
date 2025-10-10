import React from "react";
import { Container, Row, Col, Card, Image } from "react-bootstrap";
import { motion } from "framer-motion";
import bgImage from "../assets/optContact.jpeg";

const Contact = () => {
  return (
    <Container className="mt-4">
      {/* Contact Us Section */}
      <Row className="mb-4">
        <Col>
          <motion.h1
            className="text-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Contact Us
          </motion.h1>
          <motion.p
            className="text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Want to discuss how we can help with your
            investment goals? Our team is here to assist you every step of the way.
          </motion.p>
        </Col>
      </Row>

      {/* Image on the Left and Contact Info on the Right */}
      <Row className="mb-4">
        <Col md={6}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Image 
              src={bgImage} 
              alt="Background" 
              fluid 
              className="rounded shadow"
              style={{
                width: "100%", // Ensure it takes up the full width of the column
                height: "250px", // Adjust height based on column size
                objectFit: "cover" // Maintain the aspect ratio and fill the space
              }} 
            />
          </motion.div>
        </Col>

        <Col md={6}>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="shadow">
              <Card.Body>
                <h3>Optwise Group Office</h3>
                <p>Level 12, 141 Walker Street,</p>
                <p>Sydney NSW 2060</p>
                <p>📞 Phone: <a href="tel:0290520803">02 9052 0803</a></p>
                <p>📧 Email: <a href="mailto:Admin@optwisegroup.com.au">Admin@optwisegroup.com.au</a></p>
              </Card.Body>
            </Card>
          </motion.div>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact;