import React, { useEffect, useState } from 'react';
import { Container, Table, Button, Form, Row, Col, Alert, Card } from 'react-bootstrap';

function AdminDashboard() {
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [newCar, setNewCar] = useState({
    name: '',
    model: '',
    pricePerKm: '',
    condition: '',
    seats: '',
    location: '',
    image: ''
  });
  const [message, setMessage] = useState('');

  const fetchCars = async () => {
    const res = await fetch('http://localhost:5001/cars');
    const data = await res.json();
    setCars(data);
  };

  const fetchBookings = async () => {
    const res = await fetch('http://localhost:5001/bookings');
    const data = await res.json();
    setBookings(data);
  };

  useEffect(() => {
    fetchCars();
    fetchBookings();
  }, []);

  const handleAddCar = async (e) => {
    e.preventDefault();
    const locations = newCar.location.split(',').map(l => l.trim());
    const carToAdd = {
      ...newCar,
      locations,
      pricePerKm: Number(newCar.pricePerKm),
      seats: Number(newCar.seats)
    };

    const res = await fetch('http://localhost:5001/cars', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(carToAdd)
    });

    if (res.ok) {
      setMessage('✅ Car added successfully');
      setNewCar({
        name: '',
        model: '',
        pricePerKm: '',
        condition: '',
        seats: '',
        location: '',
        image: ''
      });
      fetchCars();
    } else {
      setMessage('❌ Failed to add car');
    }
  };

  const handleDeleteCar = async (id) => {
    const res = await fetch(`http://localhost:5001/cars/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setMessage('🗑️ Car deleted');
      fetchCars();
    }
  };

  const handleDeleteBooking = async (id) => {
    const res = await fetch(`http://localhost:5001/bookings/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setMessage('🗑️ Booking deleted');
      fetchBookings();
    }
  };

  return (
    <Container className="my-5">
      <h2 className="mb-4">🚗 Admin Dashboard - Manage Cars</h2>
      {message && <Alert variant={message.startsWith('✅') ? 'success' : 'danger'}>{message}</Alert>}

      <Card className="p-4 mb-5">
        <h4 className="mb-3">Add New Car</h4>
        <Form onSubmit={handleAddCar}>
          <Row className="mb-2">
            <Col md={4}><Form.Control placeholder="Name" required value={newCar.name} onChange={(e) => setNewCar({ ...newCar, name: e.target.value })} /></Col>
            <Col md={2}><Form.Control placeholder="Model" required value={newCar.model} onChange={(e) => setNewCar({ ...newCar, model: e.target.value })} /></Col>
            <Col md={2}><Form.Control placeholder="Price/Km" required value={newCar.pricePerKm} onChange={(e) => setNewCar({ ...newCar, pricePerKm: e.target.value })} /></Col>
            <Col md={2}><Form.Control placeholder="Seats" required value={newCar.seats} onChange={(e) => setNewCar({ ...newCar, seats: e.target.value })} /></Col>
            <Col md={2}><Form.Control placeholder="Condition" required value={newCar.condition} onChange={(e) => setNewCar({ ...newCar, condition: e.target.value })} /></Col>
          </Row>
          <Row className="mb-2">
            <Col md={6}><Form.Control placeholder="Locations (comma-separated)" required value={newCar.location} onChange={(e) => setNewCar({ ...newCar, location: e.target.value })} /></Col>
            <Col md={6}><Form.Control placeholder="Image URL" required value={newCar.image} onChange={(e) => setNewCar({ ...newCar, image: e.target.value })} /></Col>
          </Row>
          <Row><Col md={{ span: 2, offset: 10 }}><Button type="submit" variant="success" className="w-100">Add Car</Button></Col></Row>
        </Form>
      </Card>

      <h4>📋 All Cars</h4>
      <Table striped bordered hover>
        <thead>
          <tr><th>Name</th><th>Model</th><th>Price/Km</th><th>Seats</th><th>Condition</th><th>Locations</th><th>Action</th></tr>
        </thead>
        <tbody>
          {cars.map((car) => (
            <tr key={car.id}>
              <td>{car.name}</td>
              <td>{car.model}</td>
              <td>₹{car.pricePerKm}</td>
              <td>{car.seats}</td>
              <td>{car.condition}</td>
              <td>{(car.locations || []).join(', ')}</td>
              <td><Button variant="danger" size="sm" onClick={() => handleDeleteCar(car.id)}>Delete</Button></td>
            </tr>
          ))}
        </tbody>
      </Table>

      <h4 className="mt-5">📒 All User Bookings</h4>
      <Table striped bordered hover>
        <thead>
          <tr><th>Name</th><th>Mobile</th><th>Address</th><th>Booking Date</th><th>Passengers</th><th>Car Name</th><th>Action</th></tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td>{b.name}</td>
              <td>{b.mobile}</td>
              <td>{b.address}</td>
              <td>{b.bookingDate}</td>
              <td>{b.passengers}</td>
              <td>{b.carName}</td>
              <td><Button variant="danger" size="sm" onClick={() => handleDeleteBooking(b.id)}>Delete</Button></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default AdminDashboard;
