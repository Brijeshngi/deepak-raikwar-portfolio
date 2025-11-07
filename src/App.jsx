import React from "react";
import { ThemeProvider, CssBaseline, Container, Box } from "@mui/material";
import { Element } from "react-scroll";
import theme from "./theme";

import Navbar from "./components/Navbar";
import Hero from "./components/HeroSection";
import Research from "./components/ResearchSection";
import Experience from "./components/ExperienceSection";
import Education from "./components/EducationSection";
import Publications from "./components/PublicationsSection";
import BookChapters from "./components/BookChaptersSection";
import Awards from "./components/AwardsSection";
import References from "./components/ReferencesSection";
import Contact from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar />
      <Container maxWidth="lg" sx={{ pb: 8 }}>
        <Element name="hero">
          <Hero />
        </Element>
        <Box sx={{ height: 20 }} />
        <Element name="research">
          <Research />
        </Element>
        <Element name="experience">
          <Experience />
        </Element>
        <Element name="education">
          <Education />
        </Element>
        <Element name="publications">
          <Publications />
        </Element>
        <Element name="book">
          <BookChapters />
        </Element>
        <Element name="awards">
          <Awards />
        </Element>
        <Element name="references">
          <References />
        </Element>
        <Element name="contact">
          <Contact />
        </Element>
      </Container>
      <Footer />
    </ThemeProvider>
  );
}
