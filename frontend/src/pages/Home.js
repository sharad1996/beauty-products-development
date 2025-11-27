import React, { useRef } from "react";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ImageSlider from "../components/ImageSlider";

function Home() {
  const aboutRef = useRef(null);
  const contactRef = useRef(null);
  const footerRef = useRef(null);

  const scrollToAbout = () =>
    aboutRef.current?.scrollIntoView({ behavior: "smooth" });
  const scrollToContact = () =>
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
  const scrollToFooter = () =>
    footerRef.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* PASS SCROLL FUNCTIONS TO NAVBAR */}
      <Navbar
        scrollToAbout={scrollToAbout}
        scrollToContact={scrollToContact}
        scrollToFooter={scrollToFooter}
      />

      {/* IMAGE SLIDER Home page*/}
      <ImageSlider />

      {/* ABOUT SECTION */}
      <div ref={aboutRef}>
        <About />
      </div>

      {/* CONTACT SECTION */}
      <div ref={contactRef}>
        <Contact />
      </div>

      {/* FOOTER */}
      <div ref={footerRef}>
        <Footer />
      </div>
    </>
  );
}

export default Home;
