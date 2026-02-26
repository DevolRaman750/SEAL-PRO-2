import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import HeroAnimation from './components/HeroAnimation/HeroAnimation';
import Stats from './components/Stats/Stats';
import OurProduct from './components/OurProduct/OurProduct';
import ExploreProducts from './components/ExploreProducts/ExploreProducts';
import WhySealPro from './components/WhySealPro/WhySealPro';
import Gallery from './components/Gallery/Gallery';
import TrustedBy from './components/TrustedBy/TrustedBy';
import Sectors from './components/Sectors/Sectors';
import LeadForm from './components/LeadForm/LeadForm';
import Reviews from './components/Reviews/Reviews';
import Footer from './components/Footer/Footer';

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <HeroAnimation />
      <Stats />
      <OurProduct />
      <ExploreProducts />
      <WhySealPro />
      <Gallery />
      <TrustedBy />
      <Sectors />
      <LeadForm />
      <Reviews />
      <Footer />
    </>
  );
};

export default App;
