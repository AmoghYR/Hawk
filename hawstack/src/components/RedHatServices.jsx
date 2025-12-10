import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
// 👇 Switched to FontAwesome (fa) which definitely has these icons
import { FaCube, FaServer, FaBrain, FaShareAlt } from "react-icons/fa"; 

export function RedHatServices() {
  
  const services = [
    {
      title: 'Red Hat OpenShift',
      desc: 'Build & deploy at scale',
      icon: <FaCube />, // Cube icon
      iconGradient: 'linear-gradient(135deg, #ff0000 0%, #cc0000 100%)' 
    },
    {
      title: 'Red Hat Enterprise Linux',
      desc: 'Flexible, reliable platform',
      icon: <FaServer />, // Server icon
      iconGradient: 'linear-gradient(135deg, #4d7cfe 0%, #3b5bdb 100%)' 
    },
    {
      title: 'Red Hat AI',
      desc: 'Deliver AI value with your own data',
      icon: <FaBrain />, // Brain icon
      iconGradient: 'linear-gradient(135deg, #42b883 0%, #347474 100%)' 
    },
    {
      title: 'Red Hat Ansible Automation',
      desc: 'Enterprise automation',
      icon: <FaShareAlt />, // Share/Node icon
      iconGradient: 'linear-gradient(135deg, #ff0000 0%, #4d7cfe 100%)' 
    }
  ];

  return (
    <>
      <style>
        {`
          /* Card Styling */
          .service-card-dark {
            background-color: #1c1c21;
            border: 1px solid #333;
            border-radius: 16px;
            padding: 2rem;
            height: 100%;
            transition: all 0.3s ease;
          }
          .service-card-dark:hover {
            transform: translateY(-5px);
            border-color: #555;
            background-color: #25252b;
          }

          /* Icon Box Styling */
          .service-icon-box {
            width: 50px; height: 50px;
            border-radius: 12px;
            display: flex; align-items: center; justify-content: center;
            font-size: 1.6rem;
            color: white;
            margin-bottom: 1.5rem;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
          }

          /* Ambient Background Glow */
          .glow-bg {
             background: radial-gradient(circle at 50% 0%, rgba(60, 20, 80, 0.4) 0%, rgba(11, 11, 15, 1) 70%);
          }
        `}
      </style>

      <section className="glow-bg py-5" style={{ minHeight: '60vh', color: 'white', backgroundColor: '#0b0b0f' }}>
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold">Explore Red Hat Services</h2>
          </div>

          <Row className="g-4">
            {services.map((s, i) => (
              <Col md={6} lg={3} key={i}>
                <div className="service-card-dark">
                  <div 
                    className="service-icon-box" 
                    style={{ background: s.iconGradient }}
                  >
                    {s.icon}
                  </div>
                  
                  <h5 className="fw-bold mb-2" style={{ fontSize: '1.1rem' }}>{s.title}</h5>
                  <p className="text-secondary small mb-0">{s.desc}</p>
                </div>
              </Col>
            ))}
          </Row>

        </Container>
      </section>
    </>
  );
}