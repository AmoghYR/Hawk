import React from 'react';
import HeaderNavbar from './components/HeaderNavbar.jsx';
import { Hero } from './components/Hero.jsx';
import { Training } from './components/Training.jsx';
import { RHCSAInfo } from './components/RHCSAInfo.jsx';
import { Approach } from './components/Approach.jsx';
import { Infrastructure } from './components/Infrastructure.jsx';
import { CertificationDetails } from './components/CertificationDetails.jsx';
import { RedHatServices } from './components/RedHatServices.jsx';
import { Industries } from './components/Industries.jsx';
import { Testimonials } from './components/Testimonials.jsx';
import FooterComponent from './components/FooterComponent.jsx';


export default function App() {
return (
      <div>
        <HeaderNavbar/>
        <Hero />
        <Training />
        <RHCSAInfo />
        <Approach />
        <Infrastructure />
        <CertificationDetails />
        <RedHatServices />
        <Industries />
        <Testimonials />
        <FooterComponent/>
      </div>
);
}