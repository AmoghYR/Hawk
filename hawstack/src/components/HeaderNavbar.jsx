import React from 'react';
import logo from '../assets/hawklogo.png';
import logo1 from '../assets/redhat.jpg';
import { Navbar, Nav, Button, Container } from 'react-bootstrap';
// Ensure CustomStyles.css is imported
import './HeaderNavbar.css'; 

const HeaderNavbar = () => {
  return (
    // Use the custom class for the exact dark background and data-bs-theme="dark" for light text
    <Navbar expand="lg" className="navbar-custom-dark bg-black" data-bs-theme="dark">
      <Container fluid>
        {/* Brand/Logo section */}
        <Navbar.Brand href="#home">
          {/* HawkStack Logo: Added height, background, rounded corners, and spacing (me-3) */}
          <img 
            src={logo} 
            alt="HawkStack"
            height="50" 
            className="d-inline-block align-middle bg-white rounded p-1 me-3"
          />
          
          {/* Red Hat Logo: Added height, background, and rounded corners */}
          <img 
            src={logo1} 
            alt="Red Hat"
            height="50" 
            className="d-inline-block align-middle bg-white rounded p-1"
          /> 
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          {/* Navigation Links centered with mx-auto */}
          <Nav className="mx-auto"> 
            <Nav.Link href="#home" className="text-white mx-2">Home</Nav.Link>
            <Nav.Link href="#approach" className="text-white mx-2">HawkStack's Approach</Nav.Link>
            <Nav.Link href="#services" className="text-white mx-2">Red Hat Services</Nav.Link>
            <Nav.Link href="#certification" className="text-white mx-2">RHCSA Certification</Nav.Link>
          </Nav>

          {/* Buttons on the right side using custom classes and rounded-pill utility */}
          <div className="d-flex align-items-center">
            {/* Dark button (using custom class) */}
            <Button className="btn-contact-dark rounded-pill px-4 me-3">
              Contact
            </Button>
            
            {/* Blue button (using custom class) */}
            <Button className="btn-talk-blue rounded-pill px-4">
              Talk to Learning Team
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default HeaderNavbar;