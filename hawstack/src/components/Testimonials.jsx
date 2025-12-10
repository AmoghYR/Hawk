import React from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';
// Import Quote and Star icons
import { FaQuoteLeft, FaStar, FaArrowRight } from "react-icons/fa";

export function Testimonials() {
  
  const testimonials = [
    {
      company: 'Kyndryl',
      badgeColor: 'danger', // Bootstrap red
      text: "HawkStack delivered exceptional results in our cloud migration project. Their Red Hat expertise was invaluable.",
      name: 'Technology Director',
      role: 'Global Technology Services',
      theme: 'red', // Custom theme key
      stars: 5
    },
    {
      company: 'HCL',
      badgeColor: 'primary', // Bootstrap blue
      text: "Professional team with deep technical knowledge. They helped us modernize our infrastructure with confidence.",
      name: 'IT Operations Manager',
      role: 'Enterprise Infrastructure',
      theme: 'blue',
      stars: 5
    }
  ];

  return (
    <>
      <style>
        {`
          /* Custom Dark Section Background */
          .section-dark-gradient {
            background-color: #0b0c15; /* Deep dark base */
            background-image: 
              radial-gradient(circle at 10% 20%, rgba(220, 53, 69, 0.15) 0%, transparent 20%),
              radial-gradient(circle at 90% 20%, rgba(13, 110, 253, 0.15) 0%, transparent 20%);
          }

          /* Testimonial Card Styling */
          .testi-card {
            background: linear-gradient(145deg, #16161a 0%, #1e1e24 100%);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 16px;
            padding: 2rem;
            position: relative;
            height: 100%;
          }

          /* Quote Icon Container */
          .quote-icon-box {
            width: 50px; height: 50px;
            border-radius: 12px;
            display: flex; align-items: center; justify-content: center;
            font-size: 1.5rem;
            color: white;
            margin-bottom: 1rem;
          }
          .quote-red { background: linear-gradient(135deg, #dc3545 0%, #a71d2a 100%); box-shadow: 0 5px 15px rgba(220,53,69,0.3); }
          .quote-blue { background: linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%); box-shadow: 0 5px 15px rgba(13,110,253,0.3); }

          /* Bottom CTA Card */
          .cta-card {
            background: linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 20px;
            text-align: center;
          }
          
          /* Gradient Button */
          .btn-gradient-cta {
             background: linear-gradient(90deg, #dc3545 0%, #6610f2 100%);
             border: none;
             padding: 12px 30px;
             font-weight: 600;
             transition: transform 0.2s;
          }
          .btn-gradient-cta:hover { transform: scale(1.02); color: white; }
        `}
      </style>

      <section className="section-dark-gradient py-5 text-white">
        <Container>
          
          {/* --- HEADER --- */}
          <div className="text-center mb-5">
            <div className="d-inline-block px-3 py-1 mb-3 rounded-pill border border-secondary" 
                 style={{ backgroundColor: 'rgba(255,255,255,0.05)', fontSize: '0.85rem' }}>
               Client Success Stories
            </div>
            <h2 className="display-4 fw-bold">Client Testimonials</h2>
            <p className="text-secondary mt-2">Real results from enterprise leaders who trust HawkStack</p>
          </div>

          {/* --- TESTIMONIAL CARDS --- */}
          <Row className="justify-content-center g-4 mb-5">
            {testimonials.map((t, i) => (
              <Col md={6} key={i}>
                <div className="testi-card">
                  {/* Quote Icon */}
                  <div className={`quote-icon-box ${t.theme === 'red' ? 'quote-red' : 'quote-blue'}`}>
                    <FaQuoteLeft />
                  </div>

                  {/* Stars */}
                  <div className="mb-3 text-danger">
                    {[...Array(t.stars)].map((_, idx) => (
                       <FaStar key={idx} className="me-1" style={{color: '#ff4b4b'}} />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="fst-italic mb-4" style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
                    "{t.text}"
                  </p>

                  {/* Bottom: Badge + Author */}
                  <div className="mt-auto">
                    <Badge bg={t.badgeColor} className="px-3 py-2 mb-2 rounded-2">
                      {t.company}
                    </Badge>
                    <h6 className="fw-bold mb-0 mt-2">{t.name}</h6>
                    <small className="text-secondary">{t.role}</small>
                  </div>
                </div>
              </Col>
            ))}
          </Row>

          {/* --- BOTTOM CTA SECTION --- */}
          <div className="cta-card p-5 mt-5 mx-auto" style={{ maxWidth: '900px' }}>
             <h2 className="fw-bold mb-3">Ready to transform your infrastructure?</h2>
             <p className="text-secondary mb-4">
               Join the ranks of successful enterprises powered by HawkStack
             </p>
             <Button className="btn-gradient-cta rounded-3 shadow-lg">
               Get Started with HawkStack <FaArrowRight className="ms-2" />
             </Button>
          </div>

        </Container>
      </section>
    </>
  );
}