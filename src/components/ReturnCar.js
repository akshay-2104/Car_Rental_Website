import React, { useState } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function ReturnCar() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    returnDate: '',
    damageImage: null,
  });
  const [submitted, setSubmitted] = useState(false);
  const [priceDetails, setPriceDetails] = useState(null);

  // Example booking data — in production this should be dynamic
  const dummyBooking = {
    bookingDate: '2025-04-15', // 📌 Replace with actual user's booking date
    dailyRent: 800,
  };

  const handleChange = (e) => {
    if (e.target.name === 'damageImage') {
      setFormData({ ...formData, damageImage: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const calculateRentalDays = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = endDate.setHours(0, 0, 0, 0) - startDate.setHours(0, 0, 0, 0);
    const days = Math.round(diffTime / (1000 * 60 * 60 * 24));
    return days >= 0 ? days || 1 : 0; // at least 1 day
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const rentalDays = calculateRentalDays(dummyBooking.bookingDate, formData.returnDate);
    const rentAmount = rentalDays * dummyBooking.dailyRent;

    const damagePenalty = formData.damageImage ? 1200 : 0;
    const totalPrice = rentAmount + damagePenalty;

    const priceInfo = {
      rentalDays,
      rentAmount,
      damagePenalty,
      totalPrice
    };

    setPriceDetails(priceInfo);
    setSubmitted(true);

    // redirect after delay to PaymentSummary
    setTimeout(() => {
      navigate('/payment-summary', { state: { priceDetails: priceInfo } });
    }, 1500);
  };

  return (
    <Container className="my-4">
      <Card className="p-4 shadow">
        <h3 className="mb-4 text-center">Return Car</h3>
        {submitted && priceDetails && (
          <Alert variant="info">
            <p><strong>📅 Rental Days:</strong> {priceDetails.rentalDays}</p>
            <p><strong>💰 Rent Amount:</strong> ₹{priceDetails.rentAmount}</p>
            <p><strong>🔧 Damage Penalty:</strong> ₹{priceDetails.damagePenalty}</p>
            <hr />
            <p><strong>💳 Total Payable:</strong> ₹{priceDetails.totalPrice}</p>
          </Alert>
        )}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Return Date</Form.Label>
            <Form.Control
              type="date"
              name="returnDate"
              value={formData.returnDate}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Upload Car Image (if damaged)</Form.Label>
            <Form.Control
              type="file"
              name="damageImage"
              accept="image/*"
              onChange={handleChange}
            />
          </Form.Group>

          <Button variant="success" type="submit">Submit Return</Button>
        </Form>
      </Card>
    </Container>
  );
}

export default ReturnCar;
