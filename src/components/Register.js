import React, { useState } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';

function RegisterUser() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    aadhar: '',
    license: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage("❌ Passwords do not match");
      return;
    }

    try {
      const resp = await fetch('http://localhost:5001/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          aadhar: formData.aadhar,
          license: formData.license
        })
      });
    

      const data = await resp.json();

      if (!resp.ok) throw new Error(data.msg || 'Something went wrong');

      setMessage("✅ Registration successful! You can now login.");
    } catch (error) {
      setMessage(`❌ ${error.message}`);
    }
  };

  return (
    <Container className="my-5">
      <Card className="p-4 shadow">
        <h3 className="mb-4 text-center">User Registration</h3>

        {message && (
          <Alert variant={message.startsWith("✅") ? "success" : "danger"}>
            {message}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Aadhar Number</Form.Label>
            <Form.Control type="text" name="aadhar" value={formData.aadhar} onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>License Number</Form.Label>
            <Form.Control type="text" name="license" value={formData.license} onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" name="password" value={formData.password} onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Confirm Password</Form.Label>
            <Form.Control type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />
          </Form.Group>

          <Button type="submit" variant="success" className="w-100">
            Register
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default RegisterUser;
