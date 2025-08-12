import React, { useState } from 'react';
import { Container, Form, Button, Row, Col, Card, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function UserLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const resp = await fetch('http://localhost:5001/users');
      const users = await resp.json();

      const matchedUser = users.find(
        (u) => u.email === email && u.password === password
      );

      if (matchedUser) {
        setMessage("✅ Login successful!");
        localStorage.setItem('loggedInUser', JSON.stringify(matchedUser));
        setTimeout(() => navigate('/dashboard'), 1000);
      } else {
        setMessage("❌ Invalid email or password");
      }
    } catch (error) {
      setMessage("❌ Login failed. Try again later.");
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '90vh' }}>
      <Row className="w-100">
        <Col md={{ span: 6, offset: 3 }}>
          <Card className="p-4 shadow">
            <h3 className="text-center mb-4">User Login</h3>

            {message && (
              <Alert variant={message.startsWith("✅") ? "success" : "danger"}>
                {message}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </Form.Group>

              <div className="d-grid">
                <Button variant="primary" type="submit">Login</Button>
              </div>

              <div className="mt-3 text-end">
                <a href="/forgot-password/user">Forgot Password?</a>
              </div>
            </Form>

            <div className="mt-3 text-center">
              <span>New user? <a href="/register">Register here</a></span>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default UserLogin;
