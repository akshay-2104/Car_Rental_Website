import React, { useState } from 'react';
import { Container, Form, Button, Alert, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function AdminLg() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@gmail.com' && password === 'admin@123') {
      setMsg('✅ Login successful');
      setTimeout(() => navigate('/admin/dashboard'), 1000);
    } else {
      setMsg('❌ Invalid admin credentials');
    }
  };

  return (
    <Container className="my-5 d-flex justify-content-center">
      <Card className="p-4" style={{ width: '30rem' }}>
        <h3 className="mb-3 text-center">Admin Login</h3>
        {msg && <Alert variant={msg.startsWith('✅') ? 'success' : 'danger'}>{msg}</Alert>}
        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </Form.Group>
          <Button type="submit" variant="dark" className="w-100">Login</Button>
        </Form>
      </Card>
    </Container>
  );
}

export default AdminLg;
