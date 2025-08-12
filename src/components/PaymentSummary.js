import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Container, Card, Button, ListGroup, Alert, Form } from 'react-bootstrap';

function PaymentSummary() {
  const location = useLocation();
  const navigate = useNavigate();
  const priceDetails = location.state?.priceDetails;
  const loggedUser = JSON.parse(localStorage.getItem('loggedInUser'));

  const handlePayment = async () => {
    alert("✅ Payment Successful!");

    // Fetch current bookings and delete the one that belongs to this user
    try {
      const res = await fetch('http://localhost:5001/bookings');
      const bookings = await res.json();

      const userBooking = bookings.find(b => b.email === loggedUser?.email);

      if (userBooking) {
        await fetch(`http://localhost:5001/bookings/${userBooking.id}`, {
          method: 'DELETE'
        });
      }

      navigate('/dashboard');
    } catch (error) {
      console.error("❌ Error clearing booking after payment:", error);
    }
  };

  if (!priceDetails) {
    return <Alert variant="warning">No payment data found. Please return a car first.</Alert>;
  }

  return (
    <Container className="my-5 d-flex justify-content-center">
      <Card style={{ width: '30rem' }} className="p-3 shadow">
        <h3 className="text-center mb-4">💳 Payment Summary</h3>

        <ListGroup variant="flush">
          <ListGroup.Item><strong>Rental Days:</strong> {priceDetails.rentalDays}</ListGroup.Item>
          <ListGroup.Item><strong>Rent Amount:</strong> ₹{priceDetails.rentAmount}</ListGroup.Item>
          <ListGroup.Item><strong>Damage Penalty:</strong> ₹{priceDetails.damagePenalty}</ListGroup.Item>
          <ListGroup.Item className="fw-bold text-primary">
            Total Payable: ₹{priceDetails.totalPrice}
          </ListGroup.Item>
        </ListGroup>

        <h5 className="mt-4">Choose Payment Mode</h5>
        <Form.Select className="mb-3">
          <option>UPI</option>
          <option>Credit Card</option>
          <option>Debit Card</option>
          <option>Cash on Delivery</option>
        </Form.Select>

        <Button variant="success" onClick={handlePayment} className="w-100">
          Pay ₹{priceDetails.totalPrice}
        </Button>
      </Card>
    </Container>
  );
}

export default PaymentSummary;
