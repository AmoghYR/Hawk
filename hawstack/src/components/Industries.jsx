import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
// Importing icons from FontAwesome (react-icons/fa)
import { FaUniversity, FaShoppingCart, FaWifi, FaIndustry, FaHeartbeat } from "react-icons/fa";

export function Industries() {
  
  const industries = [
    {
      title: 'Banking & Insurance',
      desc: 'Secure, compliant infrastructure',
      icon: <FaUniversity />,
      color: 'linear-gradient(135deg, #d60000 0%, #aa0000 100%)' // Red
    },
    {
      title: 'E-commerce & Retail',
      desc: 'Scalable customer experiences',
      icon: <FaShoppingCart />,
      color: 'linear-gradient(135deg, #4d7cfe 0%, #3b5bdb 100%)' // Blue
    },
    {
      title: 'Telecom',
      desc: 'High-performance networks',
      icon: <FaWifi />,
      color: 'linear-gradient(135deg, #42b883 0%, #347474 100%)' // Green
    },
    {
      title: 'Manufacturing',
      desc: 'Digital transformation',
      icon: <FaIndustry />,
      color: 'linear-gradient(135deg, #dc3545 0%, #6f42c1 100%)' // Red-Purple
    },
    {
      title: 'Healthcare & Technology',
      desc: 'Innovation & reliability',
      icon: <FaHeartbeat />,
      color: 'linear-gradient(135deg, #4d7cfe 0%, #42b883 100%)' // Blue-Green
    }
  ];

  return (
    <>
      <style>
        {`
          /* Custom Industry Card */
          .ind-card {
            border: 1px solid #f3f4f6;
            border-radius: 20px;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            height: 100%;
            background-color: #fff;
          }
          .ind-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 30px rgba(0,0,0,0.05);
          }

          /* Icon Box */
          .ind-icon-box {
            width: 60px; height: 60px;
            border-radius: 16px;
            display: flex; align-items: center; justify-content: center;
            font-size: 1.8rem;
            color: white;
            margin: 0 auto 1.5rem auto; /* Centered */
            box-shadow: 0 8px 15px rgba(0,0,0,0.1);
          }

          /* Gradient Button */
          .btn-gradient-main {
            background: linear-gradient(90deg, #dc3545 0%, #6610f2 100%);
            border: none;
            color: white;
            font-weight: 500;
            padding: 12px 30px;
            transition: opacity 0.2s;
          }
          .btn-gradient-main:hover {
            opacity: 0.9;
            color: white;
          }
        `}
      </style>

      <section className="py-5 bg-white">
        <Container>
          
          {/* --- HEADER --- */}
          <div className="text-center mb-5">
            <Badge 
              pill 
              className="px-3 py-2 mb-3" 
              style={{ backgroundColor: '#f3e8ff', color: '#6f42c1', fontWeight: '500' }}
            >
              Industry Solutions
            </Badge>
            <h2 className="display-4 fw-bold mb-3" style={{ color: '#2c3e50' }}>Powering Industries</h2>
            <p className="text-secondary" style={{ fontSize: '1.1rem' }}>
              Delivering Red Hat consulting excellence across diverse sectors
            </p>
          </div>

          {/* --- CARDS ROW --- */}
          <Row className="justify-content-center g-4 mb-5">
            {industries.map((item, idx) => (
              <Col key={idx} md={6} lg={2} style={{ minWidth: '220px' }}> {/* 5 cols logic */}
                <Card className="ind-card border-0 p-3 text-center">
                  <Card.Body>
                    {/* Colored Icon */}
                    <div 
                      className="ind-icon-box" 
                      style={{ background: item.color }}
                    >
                      {item.icon}
                    </div>
                    
                    {/* Text */}
                    <h5 className="fw-bold mb-3" style={{ fontSize: '1rem' }}>{item.title}</h5>
                    <p className="text-secondary small mb-0" style={{ lineHeight: '1.5' }}>
                      {item.desc}
                    </p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* --- BOTTOM CTA --- */}
          <div className="text-center">
            <Button className="btn-gradient-main rounded-3 shadow">
              Discuss Your Industry Needs
            </Button>
          </div>

        </Container>
      </section>
    </>
  );
}