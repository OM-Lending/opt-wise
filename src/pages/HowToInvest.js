// pages/HowToInvest.js
import React from 'react';
import { Container } from 'react-bootstrap';
import { motion } from 'framer-motion';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

//Investnebt options content
const investmentOptions = [
    {
      title: "Stocks (Shares)",
      content:
        "Buying stocks means owning a portion of a company. Your returns come from stock price increases and dividends (if paid).",
      risk: "Medium to high (prices can fluctuate significantly).",
      howToInvest: [
        "Buy individual stocks through a stock brokerage.",
        "Invest in exchange-traded funds (ETFs) that track a group of stocks.",
        "Consider managed funds if you prefer professional management.",
      ],
    },
    {
      title: "Bonds",
      content:
        "Bonds are loans you give to companies or governments in exchange for fixed interest payments over time.",
      risk: "Low to medium (depends on the issuer’s reliability).",
      howToInvest: [
        "Purchase government or corporate bonds through a broker.",
        "Invest in bond ETFs for diversification.",
      ],
    },
    {
      title: "Real Estate",
      content:
        "Investing in property allows you to earn income through rental returns and property appreciation.",
      risk: "Medium (property values can rise or fall, and maintenance costs apply).",
      howToInvest: [
        "Buy residential or commercial property for rental income.",
        "Invest in Real Estate Investment Trusts (REITs) for exposure without directly owning property.",
      ],
    },
    {
      title: "Mutual Funds & ETFs",
      content:
        "A mutual fund pools money from investors to buy a variety of stocks, bonds, or other assets. ETFs work similarly but trade like stocks on an exchange.",
      risk: "Low to high (varies based on the fund’s investments).",
      howToInvest: [
        "Choose a fund that matches your risk tolerance and goals.",
        "Invest through financial institutions or online investment platforms.",
      ],
    },
    {
      title: "Cryptocurrency",
      content:
        "Digital currencies like Bitcoin and Ethereum operate on blockchain technology and can be traded for profit.",
      risk: "High (prices are highly volatile and unpredictable).",
      howToInvest: [
        "Buy cryptocurrency through a crypto exchange.",
        "Store your digital assets in a secure wallet.",
      ],
    },
    {
      title: "Commodities (Gold, Silver, Oil, etc.)",
      content:
        "Investing in physical goods like gold, silver, or oil can be a hedge against inflation.",
      risk: "Medium to high (prices fluctuate based on supply and demand).",
      howToInvest: [
        "Buy physical commodities (gold, silver bars, etc.).",
        "Trade commodity futures or ETFs.",
      ],
    },
    {
      title: "Peer-to-Peer Lending (P2P Lending)",
      content:
        "This involves lending money to individuals or businesses through online platforms and earning interest in return.",
      risk: "Medium (borrowers may default).",
      howToInvest: [
        "Use P2P lending platforms to invest in loans with varying risk levels.",
      ],
    },
    {
      title: "High-Interest Savings Accounts & Term Deposits",
      content:
        "These are low-risk options that earn interest on your savings.",
      risk: "Low (guaranteed returns but lower growth potential).",
      howToInvest: [
        "Open a high-interest savings account.",
        "Lock in funds for a fixed period in a term deposit for higher interest rates.",
      ],
    },
  ];

const HowToInvest = () => {
  return (
    <Container className="mt-4">
      <motion.h1 initial="hidden" animate="visible" variants={fadeIn}>
        How to Invest
      </motion.h1>
      <motion.p initial="hidden" animate="visible" variants={fadeIn}>
        Investing is a powerful way to grow your wealth and secure your financial future. Here’s a guide to various investment methods.
      </motion.p>

      {investmentOptions.map((investment, index) => (
        <motion.div key={index} initial="hidden" animate="visible" variants={fadeIn} className="mb-3">
          <h3>{index + 1}. {investment.title}</h3>
          <p><strong>Description:</strong> {investment.content}</p>
          <p><strong>Risk Level:</strong> {investment.risk}</p>
          <p><strong>How to Invest:</strong></p>
          <ul>
            {investment.howToInvest.map((method, idx) => (
              <li key={idx}>{method}</li>
            ))}
          </ul>
        </motion.div>
      ))}
    </Container>
  );
};

export default HowToInvest;