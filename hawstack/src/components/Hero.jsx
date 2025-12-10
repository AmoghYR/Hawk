import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
// Ideally, import icons if you have them (e.g., react-icons or bootstrap-icons)
// import { ShieldCheck, Activity } from 'react-bootstrap-icons'; 

export const Hero = () => {
  return (
    <>
      <style>
        {`
          /* Custom Gradients and Glows */
          .text-gradient-pink {
            background: linear-gradient(90deg, #ff4b5c, #ff416c);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-weight: 700;
          }
          
          .btn-glow-blue {
            background: linear-gradient(90deg, #4d7cfe, #3b5bdb);
            border: none;
            box-shadow: 0 0 20px rgba(77, 124, 254, 0.6); /* The blue glow */
            transition: transform 0.2s;
          }
          .btn-glow-blue:hover {
            transform: scale(1.05);
          }

          /* Glassmorphism Cards for the Right Side */
          .glass-card {
            background: rgba(22, 22, 24, 0.8); /* Dark semi-transparent */
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 16px;
            color: white;
            z-index: 2;
          }

          .icon-box-green {
            width: 40px; height: 40px;
            background: linear-gradient(135deg, #2af598 0%, #009efd 100%);
            display: flex; align-items: center; justify-content: center;
            border-radius: 10px;
            color: white;
          }

          .badge-red-hat {
             border: 2px solid #e00;
             background: #000;
             box-shadow: 0 0 15px rgba(220, 0, 0, 0.5);
          }
        `}
      </style>

      <section className="position-relative overflow-hidden py-5" style={{ backgroundColor: '#000000', color: '#fff' }}>
        <Container className="py-5">
          <Row className="align-items-center">
            
            {/* --- LEFT COLUMN: CONTENT --- */}
            <Col lg={6} className="mb-5 mb-lg-0 text-start">
              
              {/* 1. Top Pill Badge */}
              <div className="d-inline-block border border-secondary rounded-pill px-3 py-1 mb-4" 
                   style={{ backgroundColor: 'rgba(255,255,255,0.05)', fontSize: '0.85rem' }}>
                <span className="text-primary me-2">★</span> Red Hat Certified Training
              </div>

              {/* 2. Main Headline */}
              <h1 className="display-4 fw-bold mb-3" style={{ lineHeight: '1.1' }}>
                <span style={{ color: '#4d7cfe' }}>RHCSA</span> <span className="text-gradient-pink">Certification &</span>
                <br />
                Enterprise Cloud Solutions
              </h1>

              {/* 3. Description Paragraph */}
              <p className="text-secondary mb-5" style={{ fontSize: '1.1rem', maxWidth: '550px' }}>
                Master Red Hat Enterprise Linux and accelerate your career with industry-recognized certifications and hands-on cloud training.
              </p>

              {/* 4. Action Buttons */}
              <div className="d-flex flex-wrap gap-3 mb-5">
                <Button className="btn-glow-blue rounded-pill px-4 py-2 fw-bold">
                  Enroll for RHCSA / Training
                </Button>
                
                <Button variant="dark" className="rounded-pill px-4 py-2 border border-secondary bg-transparent">
                  View Courses
                </Button>
              </div>

              {/* 5. Statistics Row */}
              <div className="d-flex gap-5 border-top border-secondary pt-4" style={{ borderColor: 'rgba(255,255,255,0.1) !important' }}>
                <div>
                  <h3 className="fw-bold mb-0 text-primary">99.9%</h3>
                  <small className="text-white">Uptime SLA</small>
                </div>
                <div>
                  <h3 className="fw-bold mb-0 text-danger">500K+</h3>
                  <small className="text-white">Threats Blocked</small>
                </div>
                <div>
                  <h3 className="fw-bold mb-0 text-success">24/7</h3>
                  <small className="text-white">Monitoring</small>
                </div>
              </div>
            </Col>


            {/* --- RIGHT COLUMN: FLOATING ELEMENTS --- */}
            <Col lg={6} className="position-relative" style={{ minHeight: '400px' }}>
              
              {/* Note: I am simulating the layout. Replace the empty <img> src below with your actual "Cloud Lock" 3D PNG */}
              
              {/* Main Center Image Placeholder (The 3D Cubes/Lock) */}
              <div className="position-absolute top-50 start-50 translate-middle" style={{ width: '80%', zIndex: 1 }}>
                 {/* <img src="assets/cloud-lock-3d.png" className="img-fluid" alt="Main Graphic" /> */}
                 {/* Temporary visualization circle if no image: */}
                 <div style={{width:'300px', height:'300px', background: 'radial-gradient(circle, #333 0%, #000 70%)', borderRadius:'50%'}}></div>
              </div>


              {/* Floating Card 1: Security Status (Top Right) */}
              <div className="glass-card position-absolute p-3 d-flex align-items-center gap-3" 
                   style={{ top: '10%', right: '0', width: '240px' }}>
                <div className="icon-box-green">
                  <span>🛡️</span> 
                </div>
                <div style={{ lineHeight: '1.2' }}>
                  <small className="text-secondary d-block" style={{fontSize: '0.75rem'}}>Security Status</small>
                  <span className="fw-bold" style={{fontSize: '0.9rem'}}>All Systems Protected</span>
                </div>
              </div>

              {/* Floating Card 2: Response Metrics (Bottom Right) */}
              <div className="glass-card position-absolute p-3" 
                   style={{ bottom: '10%', right: '0', width: '220px' }}>
                <div className="d-flex justify-content-between mb-2">
                   <div>
                     <div className="fw-bold text-primary fs-5">10M+</div>
                     <small className="text-secondary" style={{fontSize: '0.7rem'}}>Events/Day</small>
                   </div>
                   <div className="border-start border-secondary mx-2"></div>
                   <div>
                     <div className="fw-bold text-danger fs-5">50ms</div>
                     <small className="text-secondary" style={{fontSize: '0.7rem'}}>Response</small>
                   </div>
                </div>
              </div>

              {/* Floating Card 3: Red Hat Badge (Bottom Left) */}
              <div className="position-absolute" style={{ bottom: '0', left: '10%', zIndex: 3 }}>
                <div className="bg-black p-3 rounded-3 badge-red-hat text-center" style={{ width: '140px' }}>
                   <div className="fw-bold text-white fs-4">RHCSA</div>
                   <small className="text-secondary d-block" style={{fontSize: '0.6rem'}}>( EX200 )</small>
                   <hr className="my-1 border-secondary"/>
                   <div className="fw-bold text-danger">Red Hat</div>
                </div>
              </div>

            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

