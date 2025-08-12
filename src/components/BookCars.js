import React, { useState } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';

function BookCar() {
  const location = useLocation();
  const loggedUser = JSON.parse(localStorage.getItem('loggedInUser'));

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    address: '',
    bookingDate: '',
    passengers: '',
    carName: location.state?.carName || ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5001/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, email: loggedUser?.email })
      });

      if (!res.ok) throw new Error('Booking failed');

      setSubmitted(true);
      setFormData({
        name: '',
        mobile: '',
        address: '',
        bookingDate: '',
        passengers: '',
        carName: location.state?.carName || ''
      });
    } catch (err) {
      console.error("❌ Error saving booking:", err.message);
    }
  };

  return (
    <Container className="my-4">
      <Card className="p-4 shadow">
        <h3 className="mb-4 text-center">Book This Car</h3>

        {submitted && <Alert variant="success">✅ Booking Successful!</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Mobile Number</Form.Label>
            <Form.Control
              type="tel"
              name="mobile"
              placeholder="Enter mobile number"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Address</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              name="address"
              placeholder="Enter address"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Booking Date</Form.Label>
            <Form.Control
              type="date"
              name="bookingDate"
              value={formData.bookingDate}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Number of Passengers</Form.Label>
            <Form.Control
              type="number"
              name="passengers"
              min="1"
              value={formData.passengers}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Car Name</Form.Label>
            <Form.Control
              type="text"
              name="carName"
              value={formData.carName}
              readOnly
              disabled
            />
          </Form.Group>

          <Button variant="primary" type="submit">Book Car</Button>
        </Form>
      </Card>
    </Container>
  );
}

export default BookCar;
