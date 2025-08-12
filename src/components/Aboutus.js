import React from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';
import './Aboutstyle.css';

function AboutUs() {
  return (
    <Container className="about-section my-5 p-4">
      <Row className="align-items-center">
        <Col md={6}>
          <h2 className="about-title mb-4">🚘 About CarRental</h2>
          <p className="about-text">
            CarRental is a next-gen car rental platform using smart AI and automation to offer a seamless rental experience.
            Whether you're booking for a business trip or a weekend getaway, we ensure your journey begins with comfort and reliability.
          </p>
          <p className="about-text">
            Our mission is to redefine vehicle rentals by integrating cutting-edge technology like real-time vehicle availability,
            AI-powered damage detection, and secure, paperless bookings.
          </p>
          <p className="about-text">
            Trusted by thousands across the region, we are committed to sustainable practices with a wide selection of eco-friendly electric vehicles.
          </p>
        </Col>
        <Col md={6} className="text-center">
          <Image
            src="/images/about.png"
            alt="About us"
            fluid
            rounded
            className="about-image"
          />
        </Col>
      </Row>
    </Container>
  );
}

export default AboutUs;
