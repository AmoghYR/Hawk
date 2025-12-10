import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import Teaching from "../assets/Teaching.jpg";

export function Training() {
  return (
    <>
      <style>
        {`
          /* Custom styling for the background blobs behind the image */
          .blob-shape {
            position: absolute;
            z-index: 0;
            border-radius: 40px;
          }
          .blob-blue {
            top: -20px; left: -20px;
            width: 150px; height: 150px;
            background-color: #eef2ff;
          }
          .blob-pink {
            bottom: -20px; right: -20px;
            width: 150px; height: 150px;
            background-color: #ffeef2;
          }
          
          /* Floating 'Pass Rate' Card */
          .floating-stat-card {
            position: absolute;
            bottom: 30px;
            right: -20px;
            z-index: 2;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          }
          
          /* Icon Boxes */
          .icon-box {
            width: 50px; height: 50px;
            display: flex; align-items: center; justify-content: center;
            border-radius: 12px;
            font-size: 1.5rem;
          }
        `}
      </style>

      <section id="training" className="py-5 bg-white">
        <Container className="py-5">
          <Row className="align-items-center">
            
            {/* --- LEFT COLUMN: IMAGE & DECORATION --- */}
            <Col lg={6} className="position-relative mb-5 mb-lg-0">
              {/* Decorative Background Blobs */}
              <div className="blob-shape blob-blue"></div>
              <div className="blob-shape blob-pink"></div>

              {/* Main Image */}
              <div className="position-relative" style={{ zIndex: 1 }}>
                <img 
                  src={Teaching} // Replace with your classroom image
                  alt="Classroom Training" 
                  className="img-fluid rounded-4 w-100 shadow-sm" 
                  style={{ objectFit: 'cover' }}
                />

                {/* Floating '98% Pass Rate' Card */}
                <Card className="floating-stat-card border-0 rounded-4 p-2">
                  <Card.Body className="d-flex align-items-center gap-3 p-2">
                    <div className="icon-box bg-danger text-white rounded-3">
                      🏆
                    </div>
                    <div>
                      <h4 className="fw-bold mb-0">98%</h4>
                      <small className="text-muted">Pass Rate</small>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </Col>

            {/* --- RIGHT COLUMN: TEXT CONTENT --- */}
            <Col lg={6} className="ps-lg-5">
              
              {/* Top Badge */}
              <div className="d-inline-block px-3 py-1 mb-3 rounded-pill" 
                   style={{ backgroundColor: '#eef2ff', color: '#4f46e5', fontWeight: '500', fontSize: '0.9rem' }}>
                📖 About Our Training
              </div>

              {/* Headline with Colors */}
              <h2 className="display-5 fw-bold mb-4 text-dark">
                Hands-On <span style={{ color: '#6f42c1' }}>Enterprise</span> <br />
                <span style={{ color: '#d63384' }}>Training</span> for Real-World Success
              </h2>

              <p className="text-secondary mb-5" style={{ fontSize: '1.1rem', lineHeight: '1.7' }}>
                Our expert instructors bring years of enterprise experience to deliver 
                comprehensive Red Hat training. From foundational Linux skills to 
                advanced cloud architecture, we prepare you for industry certification 
                and career advancement.
              </p>

              {/* Feature Grid */}
              <Row className="mb-5 g-4">
                <Col md={6}>
                  <div className="d-flex gap-3">
                    <div className="icon-box" style={{ backgroundColor: '#eef2ff', color: '#4f46e5' }}>
                      👥
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1 text-dark">Expert Mentors</h6>
                      <small className="text-secondary">Industry veterans guide your learning journey</small>
                    </div>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="d-flex gap-3">
                    <div className="icon-box" style={{ backgroundColor: '#ffeef2', color: '#d63384' }}>
                      💡
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1 text-dark">Practical Labs</h6>
                      <small className="text-secondary">Real cloud environments for hands-on practice</small>
                    </div>
                  </div>
                </Col>
              </Row>

              {/* CTA Button */}
              <Button className="btn btn-primary btn-lg rounded-3 px-4 py-2" 
                      style={{ backgroundColor: '#2563eb', border: 'none' }}>
                Explore Programs
              </Button>
            </Col>

          </Row>
        </Container>
      </section>
    </>
  );
}