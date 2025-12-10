import React, { useState } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
// Importing icons for the tabs and checkmarks
import { BiBookOpen, BiGroup, BiFile, BiCertification, BiCheck } from "react-icons/bi";

export function CertificationDetails() {
  // State to manage the active tab
  const [activeTab, setActiveTab] = useState('skills');

  // Data object to hold content for each tab
  const tabData = {
    skills: {
      color: '#e00', // Red Hat Red
      themeClass: 'theme-red',
      items: [
        { title: 'Essential Tools', desc: 'Command-line environments & file management' },
        { title: 'Shell Scripts', desc: 'Automate tasks with bash scripting' },
        { title: 'System Operations', desc: 'Booting, processes, services, VMs' },
        { title: 'Storage Management', desc: 'Partitions, LVM, and file systems' },
        { title: 'Security', desc: 'Firewall & SELinux configuration' },
        { title: 'Containers', desc: 'Basic container management' }
      ]
    },
    audience: {
      color: '#4d7cfe', // Blue
      themeClass: 'theme-blue',
      items: [
        { title: 'System Administrators', desc: 'Managing enterprise Linux systems' },
        { title: 'Linux Administrators', desc: 'Validating core competencies' },
        { title: 'DevOps Engineers', desc: 'Foundation for automation pipelines' },
        { title: 'IT Professionals', desc: 'Career advancement opportunity' },
        { title: 'Cloud Engineers', desc: 'Infrastructure management skills' },
        { title: 'Tech Support', desc: 'Enhanced troubleshooting abilities' }
      ]
    },
    exams: {
      color: '#198754', // Green
      themeClass: 'theme-green',
      items: [
        { title: 'Exam Code', desc: 'EX200 - RHCSA Exam' },
        { title: 'Duration', desc: '3 hours performance-based' },
        { title: 'Passing Score', desc: '210 out of 300 points' },
        { title: 'Prerequisites', desc: 'None required (training recommended)' },
        { title: 'Validity', desc: '3 years from certification date' },
        { title: 'Remote Option', desc: 'Available via Red Hat Remote Exams' }
      ]
    },
    training: {
      color: 'linear-gradient(90deg, #6610f2, #dc3545)', // Purple-Red Gradient
      themeClass: 'theme-gradient',
      items: [
        { title: 'RHEL Courses', desc: 'Comprehensive training programs' },
        { title: 'Hands-on Labs', desc: 'Practical skill development' },
        { title: 'Virtual Classes', desc: 'Flexible learning options' },
        { title: 'Self-paced', desc: 'Learn at your own speed' },
        { title: 'Instructor-led', desc: 'Expert guidance available' },
        { title: 'Practice Exams', desc: 'Test readiness assessments' }
      ]
    }
  };

  const currentData = tabData[activeTab];

  return (
    <>
      <style>
        {`
          /* Navigation Buttons */
          .nav-btn {
            border: none;
            background-color: #f3f4f6;
            color: #6c757d;
            font-weight: 500;
            padding: 10px 25px;
            border-radius: 8px;
            transition: all 0.3s ease;
          }
          .nav-btn:hover {
            background-color: #e9ecef;
          }

          /* Active States for Buttons */
          .nav-btn.active.theme-red { background-color: #e00; color: white; box-shadow: 0 4px 12px rgba(220, 0, 0, 0.3); }
          .nav-btn.active.theme-blue { background-color: #4d7cfe; color: white; box-shadow: 0 4px 12px rgba(77, 124, 254, 0.3); }
          .nav-btn.active.theme-green { background-color: #198754; color: white; box-shadow: 0 4px 12px rgba(25, 135, 84, 0.3); }
          .nav-btn.active.theme-gradient { 
            background: linear-gradient(90deg, #6610f2, #dc3545); 
            color: white; 
            box-shadow: 0 4px 12px rgba(102, 16, 242, 0.3); 
          }

          /* Card & Checkmark Styling */
          .detail-card {
            border: 1px solid #f0f0f0;
            border-radius: 12px;
            transition: transform 0.2s;
            height: 100%;
          }
          .detail-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.05);
          }
          
          /* The colored checkmark circle */
          .check-circle {
            width: 32px; height: 32px;
            border-radius: 8px;
            display: flex; align-items: center; justify-content: center;
            color: white;
            font-size: 1.2rem;
            flex-shrink: 0;
          }
        `}
      </style>

      <section className="py-5" style={{ backgroundColor: '#fff' }}>
        <Container>
          
          {/* --- HEADER --- */}
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold" style={{ color: '#2c3e50' }}>Certification Details</h2>
            <p className="text-secondary mt-2">Everything you need to know about RHCSA certification</p>
          </div>

          {/* --- TAB NAVIGATION --- */}
          <div className="d-flex justify-content-center gap-3 mb-5 flex-wrap">
            <button 
              className={`nav-btn theme-red ${activeTab === 'skills' ? 'active' : ''}`} 
              onClick={() => setActiveTab('skills')}
            >
              <BiBookOpen className="me-2" /> Skills
            </button>
            
            <button 
              className={`nav-btn theme-blue ${activeTab === 'audience' ? 'active' : ''}`} 
              onClick={() => setActiveTab('audience')}
            >
              <BiGroup className="me-2" /> Audience
            </button>
            
            <button 
              className={`nav-btn theme-green ${activeTab === 'exams' ? 'active' : ''}`} 
              onClick={() => setActiveTab('exams')}
            >
              <BiFile className="me-2" /> Exams
            </button>
            
            <button 
              className={`nav-btn theme-gradient ${activeTab === 'training' ? 'active' : ''}`} 
              onClick={() => setActiveTab('training')}
            >
              <BiCertification className="me-2" /> Training
            </button>
          </div>

          {/* --- CONTENT AREA (White Box) --- */}
          <div className="bg-light p-4 p-md-5 rounded-4" style={{ backgroundColor: '#f8f9fa' }}>
            <Row className="g-4">
              {currentData.items.map((item, index) => (
                <Col md={6} lg={4} key={index}>
                  <Card className="detail-card border-0 shadow-sm p-3">
                    <Card.Body className="d-flex align-items-start gap-3">
                      
                      {/* Colored Checkmark Icon */}
                      <div 
                        className="check-circle" 
                        style={{ background: currentData.color.includes('gradient') ? currentData.color : currentData.color }}
                      >
                        <BiCheck />
                      </div>
                      
                      {/* Text Content */}
                      <div>
                        <h5 className="fw-bold mb-1" style={{ fontSize: '1.1rem' }}>{item.title}</h5>
                        <p className="text-secondary small mb-0">{item.desc}</p>
                      </div>

                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>

        </Container>
      </section>
    </>
  );
}