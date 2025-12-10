import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

export function RHCSAInfo() {
  return (
    <>
      <style>
        {`
          /* Custom Gradient for the Title */
          .text-gradient-red-purple {
            background: linear-gradient(90deg, #6610f2, #dc3545);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-weight: 800;
          }

          /* Top Red Icon Box with Glow */
          .icon-box-top {
            width: 80px; height: 80px;
            background: linear-gradient(135deg, #dc3545 0%, #a71d2a 100%);
            border-radius: 20px;
            display: inline-flex; align-items: center; justify-content: center;
            box-shadow: 0 0 40px rgba(220, 53, 69, 0.4);
            margin-bottom: 2rem;
            color: white;
            font-size: 2rem;
          }

          /* Bottom Feature Cards */
          .feature-card-dark {
            background-color: #16161a;
            border: 1px solid #2c2c30;
            border-radius: 12px;
            padding: 2rem;
            transition: transform 0.2s;
          }
          .feature-card-dark:hover {
            border-color: #444;
            transform: translateY(-5px);
          }
        `}
      </style>

      <section className="py-5" style={{ backgroundColor: '#0b0b0f', color: '#fff' }}>
        <Container className="text-center py-4">
          
          {/* 1. Top Icon (Red Badge) */}
          <div className="icon-box-top">
            {/* Simple Medal/Ribbon SVG Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="bi bi-award" viewBox="0 0 16 16">
              <path d="M9.669.864 8 0 6.331.864l-1.858.282-.842 1.68-1.337 1.32L2.6 6l-.306 1.854 1.337 1.32.842 1.68 1.858.282L8 12l1.669-.864 1.858-.282.842-1.68 1.337-1.32L13.4 6l.306-1.854-1.337-1.32-.842-1.68L9.669.864zm1.196 1.193.684 1.365 1.086 1.072L12.387 6l.248 1.506-1.086 1.072-.684 1.365-1.51.229L8 10.874l-1.355-.702-1.51-.229-.684-1.365-1.086-1.072L3.614 6l-.25-1.506 1.087-1.072.684-1.365 1.51-.229L8 1.126l1.356.702 1.509.229z"/>
              <path d="M4 11.794V16l4-1 4 1v-4.206l-2.018.306L8 13.126 6.018 12.1 4 11.794z"/>
            </svg>
          </div>

          {/* 2. Main Title */}
          <h2 className="display-4 fw-bold mb-2">
            <span className="text-gradient-red-purple">Red Hat Certified System</span>
          </h2>
          <h2 className="display-4 fw-bold text-white mb-4">
            Administrator (RHCSA®)
          </h2>

          {/* 3. Description Text */}
          <p className="text-secondary mx-auto mb-5" style={{ maxWidth: '700px', fontSize: '1.1rem', lineHeight: '1.6' }}>
            An IT professional who can perform core system administration on Red Hat Enterprise 
            Linux. Credential earned after passing RHCSA Exam (EX200).
          </p>

          {/* 4. Bottom Cards Row */}
          <Row className="justify-content-center g-4">
            {/* Card 1: Red Check */}
            <Col md={4}>
              <div className="feature-card-dark">
                <div className="mb-3 text-danger" style={{ fontSize: '2rem' }}>
                  <i className="bi bi-check-circle"></i> 
                  {/* Fallback Check SVG if no icons installed */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                    <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z"/>
                  </svg>
                </div>
                <h5 className="text-light mb-0">Performance-Based Exam</h5>
              </div>
            </Col>

            {/* Card 2: Blue Check */}
            <Col md={4}>
              <div className="feature-card-dark">
                <div className="mb-3 text-primary" style={{ fontSize: '2rem' }}>
                   <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                    <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z"/>
                  </svg>
                </div>
                <h5 className="text-light mb-0">Industry Recognized</h5>
              </div>
            </Col>

            {/* Card 3: Green Check */}
            <Col md={4}>
              <div className="feature-card-dark">
                <div className="mb-3 text-success" style={{ fontSize: '2rem' }}>
                   <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                    <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z"/>
                  </svg>
                </div>
                <h5 className="text-light mb-0">Career Advancement</h5>
              </div>
            </Col>
          </Row>

        </Container>
      </section>
    </>
  );
}