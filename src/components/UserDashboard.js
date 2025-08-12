import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function UserDashboard() {
  const [cars, setCars] = useState([]);
  const [userBooking, setUserBooking] = useState(null);
  const navigate = useNavigate();
  const loggedUser = JSON.parse(localStorage.getItem('loggedInUser'));

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await fetch('http://localhost:5001/cars');
        const data = await response.json();
        setCars(data);
      } catch (error) {
        console.error("❌ Error fetching cars:", error);
      }
    };

    const fetchUserBooking = async () => {
      try {
        const response = await fetch('http://localhost:5001/bookings');
        const bookings = await response.json();
        const userBookedCar = bookings.find(b => b.email === loggedUser?.email);
        setUserBooking(userBookedCar); // null if no booking
      } catch (error) {
        console.error("❌ Error fetching bookings:", error);
      }
    };

    fetchCars();
    fetchUserBooking();
  }, [loggedUser]);

  return (
    <Container className="my-5">
      <h2 className="mb-4">Available Cars for Booking</h2>
      <Row>
        {cars.map((car, i) => (
          <Col md={4} key={i} className="mb-4">
            <Card>
              {car.image && <Card.Img variant="top" src={car.image} />}
              <Card.Body>
                <Card.Title>{car.name} ({car.model})</Card.Title>
                <Card.Text>
                  <strong>Price/Day:</strong> ₹{car.pricePerKm}<br />
                  <strong>Condition:</strong> {car.condition}<br />
                  <strong>Seats:</strong> {car.seats}<br />
                  <strong>Locations:</strong> {(car.locations || []).join(", ")}
                </Card.Text>
                <Button
                  variant="primary"
                  onClick={() => navigate('/book-car', { state: { carName: car.name } })}
                  disabled={!!userBooking && userBooking.carName !== car.name}
                >
                  Book This Car
                </Button>
                <Button
                  variant="outline-primary"
                  className="ms-2"
                  href="/return-car"
                  disabled={!userBooking || userBooking.carName !== car.name}
                >
                  Return Car
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default UserDashboard;
