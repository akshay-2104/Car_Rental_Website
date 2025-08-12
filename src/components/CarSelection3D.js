import React, { useState, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Html, Text } from '@react-three/drei';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './CarSelection3D.css';

// Enhanced 3D Car Model Component
function CarModel({ car, isSelected, onSelect, position = [0, 0, 0] }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [rotation, setRotation] = useState(0);

  // Enhanced rotation and hover effects
  useFrame((state) => {
    if (meshRef.current) {
      // Gentle rotation
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1 + rotation;
      
      // Hover effect - slight up and down movement
      if (hovered) {
        meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1 + 0.5;
      } else {
        meshRef.current.position.y = 0.5;
      }
    }
  });

  const handleClick = () => {
    onSelect(car);
    // Add selection animation
    setRotation(rotation + Math.PI * 2);
  };

  // More detailed car model
  return (
    <group
      ref={meshRef}
      position={position}
      onClick={handleClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.05 : 1}
    >
      {/* Main Car Body */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[2.2, 0.8, 4.2]} />
        <meshStandardMaterial 
          color={isSelected ? "#007bff" : car.color || "#333"} 
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      
      {/* Car Roof */}
      <mesh position={[0, 1.3, -0.3]}>
        <boxGeometry args={[1.9, 0.7, 2.8]} />
        <meshStandardMaterial 
          color={isSelected ? "#007bff" : car.color || "#333"} 
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      
      {/* Front Bumper */}
      <mesh position={[0, 0.4, 2.2]}>
        <boxGeometry args={[2.1, 0.3, 0.4]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      
      {/* Rear Bumper */}
      <mesh position={[0, 0.4, -2.2]}>
        <boxGeometry args={[2.1, 0.3, 0.4]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      
      {/* Wheels with more detail */}
      <mesh position={[-1.1, 0.3, 1.5]}>
        <cylinderGeometry args={[0.4, 0.4, 0.3, 16]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh position={[1.1, 0.3, 1.5]}>
        <cylinderGeometry args={[0.4, 0.4, 0.3, 16]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh position={[-1.1, 0.3, -1.5]}>
        <cylinderGeometry args={[0.4, 0.4, 0.3, 16]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh position={[1.1, 0.3, -1.5]}>
        <cylinderGeometry args={[0.4, 0.4, 0.3, 16]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      
      {/* Wheel Rims */}
      <mesh position={[-1.1, 0.3, 1.5]}>
        <cylinderGeometry args={[0.25, 0.25, 0.32, 16]} />
        <meshStandardMaterial color="#666" metalness={0.8} />
      </mesh>
      <mesh position={[1.1, 0.3, 1.5]}>
        <cylinderGeometry args={[0.25, 0.25, 0.32, 16]} />
        <meshStandardMaterial color="#666" metalness={0.8} />
      </mesh>
      <mesh position={[-1.1, 0.3, -1.5]}>
        <cylinderGeometry args={[0.25, 0.25, 0.32, 16]} />
        <meshStandardMaterial color="#666" metalness={0.8} />
      </mesh>
      <mesh position={[1.1, 0.3, -1.5]}>
        <cylinderGeometry args={[0.25, 0.25, 0.32, 16]} />
        <meshStandardMaterial color="#666" metalness={0.8} />
      </mesh>
      
      {/* Headlights */}
      <mesh position={[0.7, 0.8, 2.1]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[-0.7, 0.8, 2.1]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={0.8} />
      </mesh>
      
      {/* Taillights */}
      <mesh position={[0.7, 0.8, -2.1]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-0.7, 0.8, -2.1]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.5} />
      </mesh>
      
      {/* Windows */}
      <mesh position={[0, 1.3, -0.3]}>
        <boxGeometry args={[1.7, 0.5, 2.6]} />
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
      </mesh>
      
      {/* Side Windows */}
      <mesh position={[1.05, 1.2, 0]}>
        <boxGeometry args={[0.1, 0.6, 2]} />
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
      </mesh>
      <mesh position={[-1.05, 1.2, 0]}>
        <boxGeometry args={[0.1, 0.6, 2]} />
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
      </mesh>
      
      {/* Car Name Label */}
      <Html position={[0, 3, 0]} center>
        <div className={`car-label ${isSelected ? 'selected' : ''}`}>
          <h4>{car.name}</h4>
          <Badge bg={isSelected ? "primary" : "secondary"}>
            ${car.price}/day
          </Badge>
          {isSelected && <div className="selection-indicator">✓ Selected</div>}
        </div>
      </Html>
      
      {/* Selection Glow Effect */}
      {isSelected && (
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[2.5, 1, 4.5]} />
          <meshStandardMaterial 
            color="#007bff" 
            transparent 
            opacity={0.1}
            emissive="#007bff"
            emissiveIntensity={0.2}
          />
        </mesh>
      )}
    </group>
  );
}

// Enhanced Scene Component
function Scene({ cars, selectedCar, onCarSelect }) {
  return (
    <>
      {/* Enhanced Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
      <directionalLight position={[-10, 5, -5]} intensity={0.8} />
      <pointLight position={[0, 10, 0]} intensity={0.5} color="#ffffff" />
      
      {/* Environment */}
      <Environment preset="sunset" />
      
      {/* Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#2c3e50" />
      </mesh>
      
      {/* Render Cars */}
      {cars.map((car, index) => (
        <CarModel
          key={car.id}
          car={car}
          isSelected={selectedCar?.id === car.id}
          onSelect={onCarSelect}
          position={[index * 5 - (cars.length - 1) * 2.5, 0, 0]}
        />
      ))}
      
      {/* Enhanced Camera Controls */}
      <OrbitControls 
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        maxPolarAngle={Math.PI / 2}
        minDistance={8}
        maxDistance={25}
        autoRotate={false}
        autoRotateSpeed={0.5}
      />
    </>
  );
}

function CarSelection3D() {
  const navigate = useNavigate();
  const [selectedCar, setSelectedCar] = useState(null);

  const cars = [
    {
      id: 1,
      name: "Tesla Model S",
      price: 150,
      color: "#e74c3c",
      type: "Electric",
      seats: 5,
      features: ["Autopilot", "Supercharging", "Premium Audio", "Glass Roof"],
      image: "/images/tesla.png",
      description: "Luxury electric sedan with cutting-edge technology"
    },
    {
      id: 2,
      name: "BMW X5",
      price: 120,
      color: "#2c3e50",
      type: "SUV",
      seats: 7,
      features: ["xDrive", "Premium Package", "Navigation", "Panoramic Roof"],
      image: "/images/bmw.png",
      description: "Premium SUV with ultimate driving pleasure"
    },
    {
      id: 3,
      name: "Audi A4",
      price: 100,
      color: "#3498db",
      type: "Sedan",
      seats: 5,
      features: ["Quattro", "Virtual Cockpit", "LED Headlights", "Sport Package"],
      image: "/images/audi.png",
      description: "Sophisticated sedan with quattro all-wheel drive"
    },
    {
      id: 4,
      name: "Mercedes C-Class",
      price: 110,
      color: "#9b59b6",
      type: "Luxury",
      seats: 5,
      features: ["MBUX", "AMG Line", "Panoramic Roof", "Burmester Audio"],
      image: "/images/mercedes.png",
      description: "Elegant luxury sedan with advanced technology"
    }
  ];

  const handleCarSelect = (car) => {
    setSelectedCar(car);
  };

  const handleBookCar = () => {
    if (selectedCar) {
      navigate('/book-car', { state: { carName: selectedCar.name } });
    }
  };

  return (
    <Container fluid className="car-selection-3d">
      <Row>
        <Col lg={8} className="canvas-container">
          <div className="canvas-wrapper">
            <Canvas 
              camera={{ position: [0, 8, 15], fov: 60 }}
              shadows
            >
              <Suspense fallback={null}>
                <Scene 
                  cars={cars} 
                  selectedCar={selectedCar} 
                  onCarSelect={handleCarSelect} 
                />
              </Suspense>
            </Canvas>
          </div>
        </Col>
        
        <Col lg={4} className="car-details-panel">
          <div className="details-wrapper">
            <h2 className="mb-4">🚗 Select Your Car</h2>
            
            {selectedCar ? (
              <Card className="selected-car-card">
                <Card.Img variant="top" src={selectedCar.image} />
                <Card.Body>
                  <Card.Title>{selectedCar.name}</Card.Title>
                  <Card.Text className="car-description">
                    {selectedCar.description}
                  </Card.Text>
                  <div className="car-specs">
                    <div className="spec-item">
                      <strong>Type:</strong> {selectedCar.type}
                    </div>
                    <div className="spec-item">
                      <strong>Seats:</strong> {selectedCar.seats}
                    </div>
                    <div className="spec-item">
                      <strong>Price:</strong> ${selectedCar.price}/day
                    </div>
                  </div>
                  
                  <div className="features-list">
                    <h6>Features:</h6>
                    {selectedCar.features.map((feature, index) => (
                      <Badge key={index} bg="info" className="me-2 mb-1">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button 
                    variant="primary" 
                    size="lg" 
                    className="w-100 mt-3 book-button"
                    onClick={handleBookCar}
                  >
                    🚀 Book This Car
                  </Button>
                </Card.Body>
              </Card>
            ) : (
              <Card className="no-selection-card">
                <Card.Body className="text-center">
                  <h4>👆 Click on a car to select</h4>
                  <p className="text-muted">
                    Use your mouse to rotate, zoom, and explore the 3D models
                  </p>
                  <div className="car-count">
                    <Badge bg="secondary">{cars.length} cars available</Badge>
                  </div>
                </Card.Body>
              </Card>
            )}
            
            <div className="controls-info mt-4">
              <h6>🎮 Controls:</h6>
              <ul className="list-unstyled">
                <li>🖱️ <strong>Left Click + Drag:</strong> Rotate view</li>
                <li>🖱️ <strong>Scroll:</strong> Zoom in/out</li>
                <li>🖱️ <strong>Right Click + Drag:</strong> Pan view</li>
                <li>👆 <strong>Click on car:</strong> Select vehicle</li>
              </ul>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default CarSelection3D; 