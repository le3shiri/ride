import React from 'react';
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Sections";
import { ArrowRight, MapPin, Users, Zap } from 'lucide-react';

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      
      {/* Editorial Header */}
      <section className="about-hero brutalist-shared">
        <div className="section-backdrop-text">MENA</div>
        <div className="container">
          <div className="about-header-grid">
            <h1 className="about-title">
              EVERY RIDE HAS A <span className="p-outline">PULSE</span>.
            </h1>
            <p className="about-lead">
              iRide Morocco isn’t just about the machines; it’s about the moments they create. We celebrate the raw, unfiltered beauty of motorcycling across Morocco and the wider MENA region.
            </p>
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="about-narrative brutalist-shared">
        <div className="container">
          <div className="narrative-grid">
            <div className="narrative-content">
              <h2 className="narrative-subtitle">OUR STORY</h2>
              <p>
                What started as a personal journey to capture the landscapes of our home has evolved into a platform for riders who value both performance and passion. We’ve traded the polished floors of showrooms for the dust of the Atlas Mountains and the salt air of the Mediterranean.
              </p>
              <div className="quote-block">
                "We believe that the best way to see the world is through a helmet visor, and the best way to remember it is through a cinematic lens."
              </div>
            </div>
            <div className="narrative-visual">
              <img src="https://images.unsplash.com/photo-1558981403-c5f91cb9c0ef?q=80&w=2070" alt="Cinematic motorcycle shot" />
              <div className="visual-caption">CINEMATIC VISION / EXP_001</div>
            </div>
          </div>
        </div>
      </section>

      {/* The iRide Standard */}
      <section className="values-grid-section brutalist-shared">
        <div className="container">
          <div className="section-header-technical">
            <div className="tech-line"></div>
            <span className="section-tag-red">THE IRIDE STANDARD</span>
          </div>
          <div className="values-list">
            <div className="value-card">
              <Zap className="value-icon" />
              <h3>CINEMATIC VISION</h3>
              <p>We use professional photography and videography to capture the grit, the light, and the spirit of every journey.</p>
            </div>
            <div className="value-card">
              <Users className="value-icon" />
              <h3>MENA IDENTITY</h3>
              <p>We are proud to represent the riding culture of the MENA region, showcasing our unique landscapes and hospitable roads.</p>
            </div>
            <div className="value-card">
              <MapPin className="value-icon" />
              <h3>THE COMMUNITY</h3>
              <p>Whether you're a technical enthusiast or a weekend wanderer, iRide is your home for inspiration and shared love.</p>
            </div>
          </div>
        </div>
      </section>

      {/* More Than a Vlog */}
      <section className="vlog-closing brutalist-shared">
        <div className="container">
          <div className="closing-content">
            <h2 className="closing-subtitle">MORE THAN A VLOG</h2>
            <p className="closing-text">
              iRide Morocco is a tribute to the freedom of two wheels. From technical specs to the sunset at the end of a long day’s ride, we document the culture, the gear, and the people that make this life worth living.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
