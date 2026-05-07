import React from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { StorySection, MissionSection, SourcingSection, TeamSection, SustainabilitySection } from "../components/about/AboutSections";

const AboutPage = () => (
  <div data-testid="about-page">
    <Header />
    <section className="bg-[#F5F2EA] py-24 border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="cw-overline">About</div>
        <h1 className="font-serif text-7xl sm:text-9xl text-[#1A3626] tracking-tighter leading-none">Chai Wala</h1>
      </div>
    </section>
    <StorySection />
    <MissionSection />
    <SourcingSection />
    <TeamSection />
    <SustainabilitySection />
    <Footer />
  </div>
);

export default AboutPage;
