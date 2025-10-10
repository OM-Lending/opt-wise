import React from "react";
import { Container, Accordion } from "react-bootstrap";
import { motion } from "framer-motion";
import bgImage from "../assets/optFAQ.png"; // Background image import

const FAQ = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        padding: "50px 0",
      }}
    >
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2 style={{ color: "white", textAlign: "center", marginBottom: "30px" }}>
            Frequently Asked Questions
          </h2>
          <Accordion>
            <Accordion.Item eventKey="0">
              <Accordion.Header>
                What types of investment does Optwise Group invest in?
              </Accordion.Header>
              <Accordion.Body>
                We specialize in stock, bond and exchange-traded fund, focusing on high-performing assets that deliver strong returns for our investors.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="1">
              <Accordion.Header>
                How does Optwise Group minimize investment risks?
              </Accordion.Header>
              <Accordion.Body>
                Our expert team carefully selects investment type, ensures strategic management,thus reducing financial risks for investors.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="2">
              <Accordion.Header>
                Can I invest with Optwise Group as a beginner?
              </Accordion.Header>
              <Accordion.Body>
                Yes! We provide tailored investment solutions for both new and experienced investors, guiding you through the process with expert insights and support.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="3">
              <Accordion.Header>
                How are returns generated from my investment?
              </Accordion.Header>
              <Accordion.Body>
                Returns come from capital appreciation, dividends, interest payments and long-term profitability.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="4">
              <Accordion.Header>
                What makes Optwise Group different from other investment firms?
              </Accordion.Header>
              <Accordion.Body>
                We have a proven track record of high-performing investment funds, an expert internal management team, and a responsible, long-term investment approach.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="5">
              <Accordion.Header>
                How can I get started with Optwise Group?
              </Accordion.Header>
              <Accordion.Body>
                Simply contact us through our website or reach out to our team for a consultation. We’ll guide you through the process and help you make informed investment decisions.
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </motion.div>
      </Container>
    </div>
  );
};

export default FAQ;