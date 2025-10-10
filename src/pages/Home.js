import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import bgImage from "../assets/optBack2.png";
import InvestmentImage from "../assets/opt1.jpeg";
import CommercialImage from "../assets/opt2.jpg";
import WhyUs1 from "../assets/optSer1.jpeg";
import WhyUs2 from "../assets/optSer2.jpeg";
import WhyUs3 from "../assets/optSer3.jpg";
import WhyUs4 from "../assets/optSer4.jpg";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';

const fadeIn = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};


const HomePage = () => {
  const navigate = useNavigate();

  return (
    <Container fluid className="p-4">
      {/* Hero Section */}
      <motion.div 
        initial="hidden" 
        animate="visible" 
        variants={fadeIn}
        className="text-center bg-dark text-white p-5" 
        style={{ backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <h1>Welcome to Optwise Group - Making Your Dreams a Reality</h1>
        <p>At Optwise Group, we believe in making your investment dreams a reality. As one of Australia's leading investment firms, we focus on fiduciary and administration services to investment and asset managers, consistently delivering top-tier returns.</p>
        <motion.button 
          whileHover={{ scale: 1.1 }} 
          whileTap={{ scale: 0.95 }} 
          className="btn btn-dark btn-lg"
          onClick={() => navigate("/contact")}
        >
          Get In Touch
        </motion.button>
      </motion.div>

      {/* Why Choose Us Section */}
      <motion.section className="text-center bg-light p-5">
      <motion.h2 className="text-center my-4" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 1 } }}>Why Choose Us?</motion.h2>
        <Row>
          {[ 
            { 
              title: "Proven Track Record", 
              text: "Our investment fund trackings are the best performing in Australia.",
              image: WhyUs1
            },
            { 
              title: "Premium Service", 
              text: "We offer exceptional investment and asset managers with a complete outsourcing solution",
              image: WhyUs2
            },
            { 
              title: "Specialist Team", 
              text: "Our internal investment management team provides expert care and oversight, ensuring optimal returns.",
              image: WhyUs3
            },
            { 
              title: "Responsible Investment", 
              text: "We invest with a long-term perspective, considering the impact on communities and ecosystems.",
              image: WhyUs4
            }
          ].map((item, index) => (
            <Col md={3} key={index} className="mb-4">
              <motion.div initial="hidden" animate="visible" variants={fadeIn}>
                <Card className="h-100 shadow-sm">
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
      </motion.section>
      

      {/* Investment & Asset Management Section */}
      <Row className="align-items-center my-4">
        <Col md={6}>
          <motion.img 
            src={InvestmentImage} 
            alt="Investment & Asset Management" 
            className="img-fluid rounded shadow" 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.8 } }}
            whileHover={{ scale: 1.05 }}
            style={{ maxWidth: '80%', width: '900px', height: '300px' }} // Adjust this style to control size
          />
        </Col>
        <Col md={6}>
          <motion.h1 initial="hidden" animate="visible" variants={fadeIn}>Investment & Asset Management</motion.h1>
          <h5>We offer comprehensive investment management services, including asset allocation, financial statement analysis, stock selection, and portfolio strategy.</h5>
        </Col>
      </Row>

      {/* Responsible Entity Service Section */}
      <Row className="align-items-center my-4">
        <Col md={6}>
          <motion.h1 initial="hidden" animate="visible" variants={fadeIn}>Responsible Entity Service</motion.h1>
          <h5>Optwise Group acts as Responsible Entity assisting investment managers with listed and unlisted funds with wholesale and/or retail investors.</h5>
        </Col>
        <Col md={6}>
          <motion.img 
            src={CommercialImage} 
            alt="Commercial & Industrial Property Management" 
            className="img-fluid rounded shadow" 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.8 } }}
            whileHover={{ scale: 1.05 }}
            style={{ maxWidth: '80%', width: '900px', height: '300px' }} // Adjust this style to control size
          />
        </Col>
      </Row>
    </Container>
  );
};

export default HomePage;