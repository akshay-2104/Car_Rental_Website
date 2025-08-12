import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';

function ForgotPasswordAdmin() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User password reset link sent to:", email);
    setSubmitted(true);
  };

  return (
    <Container className="my-5">
      <h2>Admin Password Reset</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="formBasicEmail" className="mb-3">
          <Form.Label>Enter your registered email</Form.Label>
          <Form.Control
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Form.Group>
        <Button variant="primary" type="submit">Send Reset Link</Button>
        {submitted && <Alert className="mt-3" variant="success">Reset link sent to your email!</Alert>}
      </Form>
    </Container>
  );
}

export default ForgotPasswordAdmin;
