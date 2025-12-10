import React from 'react';
import { Container, Row, Col, Stack } from 'react-bootstrap';
import { BsLinkedin, BsTwitter, BsGithub } from 'react-icons/bs'; 

const FooterComponent = () => {
  return (
    <footer className="bg-black text-white pt-5 pb-4">
      <Container>
        <Row className="mb-4">
          
          <Col md={3} sm={12} className="mb-4">
            <Stack direction="horizontal" gap={2} className="align-items-center mb-3">
              <div style={{ width: '40px', height: '40px', backgroundColor: '#4a90e2', borderRadius: '8px' }}></div>
              <h5 className="text-white mb-0">HawkStack</h5>
            </Stack>
            <p className="text-secondary" style={{ fontSize: '0.9rem' }}>
              Enterprise AI & Cloud Security Solutions for modern businesses.
            </p>
          </Col>

          <Col md={3} sm={4} xs={6} className="mb-4">
            <h6 className="text-white mb-3">Product</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-secondary text-decoration-none">Features</a></li>
              <li><a href="#" className="text-secondary text-decoration-none">Pricing</a></li>
              <li><a href="#" className="text-secondary text-decoration-none">Documentation</a></li>
              <li><a href="#" className="text-secondary text-decoration-none">API Reference</a></li>
            </ul>
          </Col>
          <Col md={3} sm={4} xs={6} className="mb-4">
            <h6 className="text-white mb-3">Company</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-secondary text-decoration-none">About Us</a></li>
              <li><a href="#" className="text-secondary text-decoration-none">Careers</a></li>
              <li><a href="#" className="text-secondary text-decoration-none">Blog</a></li>
              <li><a href="#" className="text-secondary text-decoration-none">Contact</a></li>
            </ul>
          </Col>

          <Col md={3} sm={4} xs={12} className="mb-4">
            <h6 className="text-white mb-3">Legal</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-secondary text-decoration-none">Privacy Policy</a></li>
              <li><a href="#" className="text-secondary text-decoration-none">Terms of Service</a></li>
              <li><a href="#" className="text-secondary text-decoration-none">Security</a></li>
              <li><a href="#" className="text-secondary text-decoration-none">Compliance</a></li>
            </ul>
          </Col>
        </Row>
        <hr className="bg-secondary" />

        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start mb-3 mb-md-0">
            <p className="text-secondary mb-0" style={{ fontSize: '0.8rem' }}>
              &copy;{new Date().getFullYear()} HawkStack • RedHat. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <Stack direction="horizontal" gap={3} className="justify-content-center justify-content-md-end">
              <a href="#" className="text-info"><BsLinkedin size={20} /></a>
              <a href="#" className="text-info"><BsTwitter size={20} /></a>
              <a href="#" className="text-info"><BsGithub size={20} /></a>
            </Stack>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default FooterComponent;
