import React from "react";
import "./App.css";

// Components
import { Header, Footer } from "./components/Layout";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import AchievementsSection from "./components/AchievementsSection";
import ContactSection from "./components/ContactSection";

function App() {
  return (
    <div className="relative min-h-screen bg-black">
      {/* Animated Background */}
      <div className="animated-bg" />
      
      {/* Grid Pattern Overlay */}
      <div className="grid-pattern" />
      
      {/* Main Content */}
      <div className="content-wrapper">
        {/* Navigation Header */}
        <Header />
        
        {/* Main Sections */}
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <AchievementsSection />
          <ContactSection />
        </main>
        
        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}

export default App;
