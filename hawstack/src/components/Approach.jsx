import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaBullseye } from "react-icons/fa";
import { BiTargetLock } from "react-icons/bi";
import { MdCenterFocusStrong } from "react-icons/md";

// Reusable Card Component
const ApproachCard = ({ title, desc, icon, colorClass }) => (
  <Col md={4} className="mb-4">
    <Card className="h-100 border p-4 shadow-sm" style={{ borderRadius: '16px', borderColor: '#f0f0f0' }}>
      <Card.Body className="text-start">
        {/* Colored Icon Box */}
        <div 
          className={`d-flex align-items-center justify-content-center mb-4 rounded-3 text-white ${colorClass}`}
          style={{ width: '60px', height: '60px', fontSize: '1.8rem' }}
        >
          {icon}
        </div>
        
        {/* Title & Description */}
        <h4 className="fw-bold mb-3">{title}</h4>
        <p className="text-secondary mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
          {desc}
        </p>
      </Card.Body>
    </Card>
  </Col>
);

export function Approach() {
  return (
    <section className="py-5 bg-white">
      <Container>
        
        {/* --- HEADER SECTION --- */}
        <div className="text-center mb-5 mx-auto" style={{ maxWidth: '900px' }}>
          <h2 className="display-5 fw-bold mb-3">
            <span style={{ color: '#8a4baf' }}>HawkStack's</span> <span>Approach</span>
          </h2>
          <p className="text-secondary" style={{ fontSize: '1.1rem' }}>
            HawkStack Technologies accelerates digital evolution with DevOps, Cloud, Automation, 
            and Security expertise—driving innovation and faster time-to-market.
          </p>
        </div>

        {/* --- CARDS ROW --- */}
        <Row>
          {/* Card 1: Red */}
          <ApproachCard 
            colorClass="bg-danger"
            icon={<FaBullseye />} // Use a Bootstrap Icon or Emoji below
            // icon="📦" // Fallback if you don't have icons installed
            title="Logic's Framework" 
            desc="Precision-engineered structures & analytics" 
          />

          {/* Card 2: Blue */}
          <ApproachCard 
            colorClass="bg-primary"
            icon={<BiTargetLock />} 
            // icon="🚀"
            title="Innovation's Leap" 
            desc="Data-driven, agile methodologies" 
          />

          {/* Card 3: Green */}
          <ApproachCard 
            colorClass="bg-success"
            icon={<MdCenterFocusStrong />} 
            // icon="🎯"
            title="Insight's Depth" 
            desc="Predictive modeling & deep analytics" 
          />
        </Row>

      </Container>
    </section>
  );
}

// NOTE: 
// For the icons to appear exactly as white outlines, ensure you have 
// Bootstrap Icons installed (npm i bootstrap-icons) and imported. 
// Otherwise, uncomment the emoji lines above for a quick fix.