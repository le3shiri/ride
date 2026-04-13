import React from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero cinematic">
      <div className="hero-video-bg">
        <img 
          src="/Abdelkader on gs.jpg (1).jpeg" 
          alt="Abdelkader riding a BMW GS motorcycle" 
          className="hero-img" 
        />
      </div>
      <div className="hero-overlay"></div>
      
      {/* Real-time/GPS Metadata HUD (Right Side) */}
      <div className="hero-hud">
        <div className="hud-item fade-in">
          <span className="hud-label">LOCATION</span>
          <span className="hud-value">HIGH ATLAS, MOROCCO</span>
        </div>
        <div className="hud-item fade-in" style={{ animationDelay: '0.2s' }}>
          <span className="hud-label">COORDINATES</span>
          <span className="hud-value">31.06° N, 7.13° W</span>
        </div>
        <div className="hud-item fade-in" style={{ animationDelay: '0.4s' }}>
          <span className="hud-label">ALTITUDE</span>
          <span className="hud-value">2,500m ASL</span>
        </div>
      </div>

      <div className="hero-content-journal">
        <div className="journal-entry">
          <div className="journal-meta">
            <span className="entry-no">ENTRY No. 042</span>
            <div className="meta-line"></div>
            <span className="entry-date">SPRING 2026</span>
          </div>
          
          <h1 className="hero-title-journal slide-up">
            THE<br/>
            <span className="pulse-text">PULSE</span><br/>
            OF MOROCCO
          </h1>
          
          <p className="hero-description-journal fade-in">
            A deep exploration into the untamed landscapes of the Maghreb. Following the dust trails where the road ends and the journey truly begins.
          </p>
          
          <div className="hero-cta-group slide-up-delayed">
            <a href="#" className="btn btn-primary btn-glow">
              <span>Read Manuscript</span>
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span className="scroll-text">SCROLL</span>
      </div>
    </section>
  );
};

export default Hero;
