import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { motion } from "framer-motion";
import bgImage from "../assets/OptBack1.jpg";
import best1 from "../assets/optAbout1.jpg";
import best2 from "../assets/optAbout2.jpg";
import best3 from "../assets/optAbout3.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const About = () => {
  return (
    <Container className="mt-4">
      {/* About Us Section */}
      <Row className="mb-4">
        <Col>
          <motion.div
            style={{
              position: "relative",
              overflow: "hidden",
              marginBottom: "50px", // Margin at the bottom to separate it from other sections
            }}
          >
            {/* About Us Header */}
            <motion.h1
              className="text-center py-5"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              style={{ position: "relative", zIndex: 2 }}
            >
              About Us
            </motion.h1>

            {/* Background Image */}
            <motion.img
              src={bgImage}
              className="img-fluid mb-3"
              style={{
                width: "100%", // Ensures the image takes full width of its container
                height: "300px", // Set a fixed height for consistency
                objectFit: "cover", // Ensures the image covers the area without distortion
              }}
            />

            {/* Text Content */}
            <motion.p
              className="text-center px-3"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              style={{ position: "relative", zIndex: 2, fontSize: "1.2rem" }}
            >
              <strong>Optwise Group</strong> is a leading independent Australian funds management firm specializing in responsible entity, trustee, and investment services. We provide a comprehensive suite of investment capabilities across wealth management, wealth protection, loan and banking, retirement and lifestyle planning.
            </motion.p>
            <motion.p
              className="text-center px-3"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              style={{ position: "relative", zIndex: 2, fontSize: "1.2rem" }}
            >
              With decades of collective experience in funds management, capital markets, and corporate governance, our team works closely with global and Australian-listed companies, sovereign wealth funds, banks, insurance companies, pension funds, and boutique managers. We are committed to delivering innovative and sustainable investment solutions that generate long-term value for our clients.
            </motion.p>
            <motion.p
              className="text-center px-3"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              style={{ position: "relative", zIndex: 2, fontSize: "1.2rem" }}
            >
              As a trusted partner, Optwise Group offers a one-stop solution for fund managers, encompassing responsible entity, and fund administration. Our expertise, coupled with a strong focus on risk management and regulatory compliance, enables us to provide tailored investment structures that align with our clients' strategic objectives.
            </motion.p>
            <motion.p
              className="text-center px-3"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              style={{ position: "relative", zIndex: 2, fontSize: "1.2rem" }}
            >
              At Optwise Group, we pride ourselves on our exceptional service, deep industry knowledge, and a strong track record of success, making us one of the premier funds management firms in Australia.
            </motion.p>
          </motion.div>
        </Col>
      </Row>

      {/* What Makes Us the Best Choice Section */}
      <motion.h2
        className="text-center mb-4"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        What Makes Us the Best Choice?
      </motion.h2>
      <Row>
        {[{
            title: "Responsible Investment",
            text: "We carefully consider the future impact of every investment decision.",
            image: best1
          },
          {
            title: "Specialist Funds Management",
            text: "Our experienced team knows how to maximize value in every investment.",
            image: best2
          },
          {
            title: "Tailored Solutions",
            text: "We provide customized investment strategies to suit individual needs and goals.",
            image: best3
          },
        ].map((item, index) => (
          <Col md={4} key={index} className="mb-4">
            <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
              <Card className="h-100 text-center shadow" as={motion.div} whileHover={{ scale: 1.05 }}>
                <Card.Body>
                  <Card.Title>{item.title}</Card.Title>
                  <motion.img 
                    src={item.image} 
                    alt={item.title} 
                    className="img-fluid mb-3" // Add margin below the image for spacing
                    style={{
                      width: '100%',           // Ensures the image takes full width of its container
                      height: '200px',         // Restrict the height to make the images consistent
                      objectFit: 'contain'       // Ensures the image covers the given area without distortion
                    }}
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1, transition: { duration: 0.8 } }}
                    whileHover={{ scale: 1.05 }}
                  />
                  <Card.Text>{item.text}</Card.Text>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default About;