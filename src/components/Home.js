import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import AppNavbar from './Navbar';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  
  const cars = [
    { name: "Tesla Model S", img: "/images/tesla.png" },
    { name: "BMW X5", img: "/images/bmw.png" },
    { name: "Audi A4", img: "/images/audi.png" },
  ];

  const handle3DSelection = () => {
    navigate('/car-selection-3d');
  };

  return (
    <>
      <AppNavbar />
      
      <div className="video-background-container">
        <video autoPlay loop muted className="background-video">
          <source src="videos/background.mp4" type="video/mp4" />
        </video>

        {/* 🔳 Overlay to darken background video */}
        <div className="video-overlay"></div>

        <div className="overlay-content">
          <Container className="my-4 text-light">
            <div className="text-center mb-4">
              <h1 className="display-4 mb-3">🚗 Welcome to CarRental AI</h1>
              <p className="lead mb-4">Experience the future of car rental with our AI-powered platform</p>
              <Button 
                variant="outline-light" 
                size="lg" 
                onClick={handle3DSelection}
                className="mb-4"
              >
                🎮 Try 3D Car Selection
              </Button>
            </div>
            
            <h2 className="mb-4">Available Cars</h2>
            <Row>
              {cars.map((car, i) => (
                <Col md={4} key={i} className="my-2">
                  <Card className="mb-4 shadow-sm car-card bg-dark text-light">
                    <Card.Img variant="top" src={car.img} />
                    <Card.Body>
                      <Card.Title>{car.name}</Card.Title>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            <hr className="my-5" />
            <h3>🚀 Features & Benefits</h3>
            <ul>
              <li>Smart AI-based damage detection</li>
              <li>Real-time car availability</li>
              <li>Secure and transparent booking process</li>
              <li>Eco-friendly electric car options</li>
            </ul>

            <hr className="my-5" />
            <h4>📌 Why Choose Us?</h4>
<p>At <strong>CarRental</strong>, we're more than just a car rental service — we're a tech-driven mobility solution designed for modern users. Here's why thousands trust us:</p>
<ul>
  <li>✅ <strong>AI-Driven Safety:</strong> Our intelligent algorithms ensure vehicles are always damage-checked and safe for your journey.</li>
  <li>🚘 <strong>Diverse Fleet:</strong> Choose from a wide range of luxury, economy, and eco-friendly cars tailored to every occasion and budget.</li>
  <li>⚡ <strong>Instant Availability:</strong> Book a car in just a few clicks with real-time availability and zero paperwork hassle.</li>
  <li>🔐 <strong>Secure Bookings:</strong> We use advanced encryption and secure APIs to protect your data and transactions.</li>
  <li>📍 <strong>Location Flexibility:</strong> Pick up and drop off cars at multiple convenient city locations.</li>
  <li>🌱 <strong>Eco-Friendly Commitment:</strong> With a growing number of electric vehicles in our fleet, we're helping reduce carbon footprints.</li>
  <li>🛠️ <strong>24/7 Support:</strong> Round-the-clock assistance, whether it's a query, booking, or road emergency.</li>
  <li>📱 <strong>Mobile Friendly:</strong> Enjoy a seamless experience on desktop, tablet, or mobile — your car, anytime, anywhere.</li>
</ul>

            
          </Container>
        </div>
      </div>
    </>
  );
}

export default Home;
