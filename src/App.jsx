import React from "react";
import AppNavbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CardsSection from "./components/CardsSection";
import AddYourOwn from "./components/AddYourOwn";
import Testimonial from "./components/Testimonial";
import Footer from "./components/Footer";
import GetStartedSection from "./components/GetStartedSection";

function App() {
  return (
    <>
      <AppNavbar />
      <HeroSection />  
      <CardsSection />
      <AddYourOwn />
      <Testimonial />
      <GetStartedSection />
      <Footer />
    </>
  );
}

export default App;



