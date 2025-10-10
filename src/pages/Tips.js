import React from 'react';
import { Container, Col, Row } from 'react-bootstrap';
import { motion } from 'framer-motion';
import tip1 from "../assets/optTip1.jpg";
import tip2 from "../assets/opttip4.jpg";
import tip3 from "../assets/optTip3.jpg";
import tip4 from "../assets/optTip4.png";
import tip5 from "../assets/optTip5.jpg";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

//investingtips content
const investingTips = [
  {
    title: "Assess Your Financial Situation",
    content:
      "Before you begin investing, take time to evaluate your financial standing. Review your savings, income, expenses, and any debts to understand how much you can afford to invest. A common myth is that you need a large sum to get started, but that’s not the case. Some investment options allow you to begin with as little as $500.",
      image: tip1
  },
  {
    title: "Set Clear Goals",
    content:
      "Defining your financial goals is crucial for long-term success. Without a clear plan, it's easy to get caught up in market fluctuations and short-term trends. Write down your goals for the short, medium, and long term. Keeping them in focus will help you stick to your investment strategy and avoid impulsive decisions.",
      image: tip2
  },
  {
    title: "Diversify Your Investments",
    content:
      "Spreading your investments across different asset classes—such as stocks, bonds, real estate, and cash—can help manage risk and provide more stable returns. Diversification ensures that if one sector or company underperforms, your overall portfolio remains balanced. A well-diversified strategy reduces risk while still offering growth potential.",
      image: tip3
  },
  {
    title: "Educate Yourself",
    content:
      "Many investors rely on advice from friends, family, or social media, but it’s important to do your own research. Consider learning from credible sources such as financial podcasts, investment company websites, and educational seminars. If needed, consult a financial advisor for professional guidance.",
      image: tip4
  },
  {
    title: "Stay Disciplined and Focused",
    content:
      "It's easy to get tempted by unnecessary spending, but maintaining financial discipline is key. Creating a realistic budget that accounts for your lifestyle helps keep you on track. Most importantly, stay committed to your investment goals. Keeping your end objective in mind will motivate you to remain consistent and make informed financial decisions.",
      image: tip5
  },
];

const Tips = () => {
  return (
    <Container className="mt-4">
      <motion.h1 initial="hidden" animate="visible" variants={fadeIn}>
        Five Essential Investing Tips for Beginners
      </motion.h1>
      
      <motion.p initial="hidden" animate="visible" variants={fadeIn}>
        Starting your investment journey? Here are five key tips to help you build a solid foundation.
      </motion.p>
      
      
      {investingTips.map((tip, index) => (
        <motion.div key={index} initial="hidden" animate="visible" variants={fadeIn} className="mb-3">
          <h3>{index + 1}. {tip.title}</h3>
          <Row className="align-items-center my-4">
            <Col md={6}>
              <motion.img
                src={tip.image}
                alt={tip.title}
                className="img-fluid mb-3" // Add margin below the image for spacing
                style={{
                  width: '100%',            // Ensure the image takes full width of its container
                  height: 'auto',           // Maintain aspect ratio and flexibility in height
                  maxWidth: '100%',         // Ensure it matches the width of the container
                  maxHeight: '300px',
                  objectFit: 'contain',     // Ensures the image fits within the container without distortion
                  marginLeft: '0',          // Align the image to the left
                  marginRight: 'auto',      // Keep left-aligned with space on the right
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: 0.8 } }}
              />
            </Col>
            <Col md={6}>
              <h5>{tip.content}</h5>
            </Col>
          </Row>
        </motion.div>
      ))}
    </Container>
  );
};

export default Tips;
