import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';

function ContactUs() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div style={{ backgroundColor: '#e3f2fd', minHeight: '100vh', padding: '50px 0' }}>
      <Container>
        <Row className="justify-content-center">
          <Col md={10}>
            <Card className="p-4 shadow-sm">
              <Row>
                <Col md={6}>
                  <h2 className="mb-4 text-primary">Contact Us</h2>
                  <p className="text-muted">Have questions? We'd love to hear from you!</p>

                  <Form onSubmit={handleSubmit}>
                    <Form.Group controlId="formName" className="mb-3">
                      <Form.Label>Name</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter your name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group controlId="formEmail" className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="Enter your email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group controlId="formMessage" className="mb-3">
                      <Form.Label>Message</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        placeholder="Your message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Button variant="primary" type="submit">
                      Send Message
                    </Button>

                    {submitted && (
                      <Alert variant="success" className="mt-3">
                        ✅ Thank you! We’ll get back to you soon.
                      </Alert>
                    )}
                  </Form>
                </Col>

                <Col md={6} className="bg-light p-4 rounded">
                  <h4 className="text-success mb-3">📍 Our Office</h4>
                  <p><strong>CarRental HQ</strong></p>
                  <p>Lane 2, Dhandekar Nagar, Yewalewadi</p>
                  <p><strong>📞</strong> 9322398554</p>
                  <p><strong>📧</strong> akshaypatil@gmail.com</p>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default ContactUs;
