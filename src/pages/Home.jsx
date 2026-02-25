import Hero from "../components/Hero";
import Ticker from "../components/Ticker";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import About from "../components/About";
import HowWeStarted from "../components/HowWeStarted";
import WebDesignService from "../components/WebDesignService";
import OurWork from "../components/OurWork";
import DigitalMarketingService from "../components/DigitalMarketingService";
import WebDesignDevelopment from "../components/WebDesignDevelopment";



function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Services />
       <About />  
       <HowWeStarted /> 
       <WebDesignService />
        <OurWork />
        <DigitalMarketingService />
        <WebDesignDevelopment />
      <WhyChooseUs />
    
      <Testimonials />
      <Contact />
    </>
  );
}

export default Home;
