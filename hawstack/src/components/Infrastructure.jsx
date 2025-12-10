import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
// Ensure you have bootstrap-icons imported in your project (e.g., in index.html or npm)
// If not, the icons <i className="..."> will not show.

export function Infrastructure() {
  return (
    <>
      <style>
        {`
          /* Custom Purple Gradient Text */
          .text-gradient-purple {
            background: linear-gradient(90deg, #a855f7, #ec4899);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-weight: 700;
          }

          /* Dark Card Styling */
          .infra-card {
            background-color: rgba(255, 255, 255, 0.05); /* Glass-like dark bg */
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 16px;
            padding: 1.5rem;
            transition: all 0.3s ease;
            height: 100%;
          }
          .infra-card:hover {
            background-color: rgba(255, 255, 255, 0.08);
            transform: translateY(-5px);
            border-color: rgba(255, 255, 255, 0.2);
          }

          /* Icon Boxes */
          .icon-box-infra {
            width: 50px; height: 50px;
            border-radius: 12px;
            display: flex; align-items: center; justify-content: center;
            font-size: 1.5rem;
            margin-bottom: 1rem;
          }
          .icon-blue { color: #3b82f6; background: rgba(59, 130, 246, 0.1); }
          .icon-red { color: #ef4444; background: rgba(239, 68, 68, 0.1); }
        `}
      </style>

      <section className="py-5" style={{ backgroundColor: '#0b0c15', color: '#fff', minHeight: '80vh' }}>
        <Container>
          
          {/* --- HEADER SECTION --- */}
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">
              Build <span className="text-gradient-purple">Secure & Scalable</span> Infrastructure
            </h2>
            <p className="text-secondary mx-auto" style={{ maxWidth: '700px', fontSize: '1.1rem' }}>
              Enterprise-grade cloud solutions powered by Red Hat technologies
              for modern DevOps teams
            </p>
          </div>

          <Row className="align-items-center">
            
            {/* --- LEFT COLUMN: 2x2 GRID --- */}
            <Col lg={6} className="mb-4 mb-lg-0">
              <Row className="g-4">
                
                {/* Card 1: Hybrid Cloud (Blue) */}
                <Col md={6}>
                  <div className="infra-card">
                    <div className="icon-box-infra icon-blue">
                      <i className="bi bi-diagram-3"></i>
                    </div>
                    <h5 className="fw-bold mb-2">Hybrid Cloud</h5>
                    <p className="text-secondary small mb-0">
                      Multi-cloud architecture and migration strategies
                    </p>
                  </div>
                </Col>

                {/* Card 2: DevOps Solutions (Red) */}
                <Col md={6}>
                  <div className="infra-card">
                    <div className="icon-box-infra icon-red">
                      <i className="bi bi-box-seam"></i>
                    </div>
                    <h5 className="fw-bold mb-2">DevOps Solutions</h5>
                    <p className="text-secondary small mb-0">
                      CI/CD pipelines with OpenShift and Kubernetes
                    </p>
                  </div>
                </Col>

                {/* Card 3: Security First (Blue) */}
                <Col md={6}>
                  <div className="infra-card">
                    <div className="icon-box-infra icon-blue">
                      <i className="bi bi-shield-lock"></i>
                    </div>
                    <h5 className="fw-bold mb-2">Security First</h5>
                    <p className="text-secondary small mb-0">
                      Zero-trust architecture and compliance
                    </p>
                  </div>
                </Col>

                {/* Card 4: AI-Ready Platforms (Red) */}
                <Col md={6}>
                  <div className="infra-card">
                    <div className="icon-box-infra icon-red">
                      <i className="bi bi-lightning-charge"></i>
                    </div>
                    <h5 className="fw-bold mb-2">AI-Ready Platforms</h5>
                    <p className="text-secondary small mb-0">
                      Infrastructure optimized for ML workloads
                    </p>
                  </div>
                </Col>

              </Row>
            </Col>

            {/* --- RIGHT COLUMN: IMAGE --- */}
            <Col lg={6}>
              <div className="ps-lg-4">
                {/* Replace the src below with your actual image path.
                  Example: src={require('../assets/structure.jpg')}
                */}
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
                  alt="Infrastructure Structure" 
                  className="img-fluid rounded-4 shadow-lg w-100"
                  style={{ objectFit: 'cover', minHeight: '400px', opacity: '0.9' }} 
                />
              </div>
            </Col>
              <center>
                <button className='btn btn-danger p-3 mt-4'>Request Consultation</button>
              </center>
          </Row>
        </Container>
      </section>
    </>
  );
}