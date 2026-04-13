import React from 'react';
import { ArrowRight } from 'lucide-react';

export const FeaturedArticle = () => (
    <section className="featured-gallery">
      <div className="gallery-layout">
        <div className="gallery-text-side">
          <div className="gallery-meta">
            <span className="gallery-no">01</span>
            <div className="gallery-line"></div>
            <span className="gallery-cat">FEATURED REPORT</span>
          </div>
          
          <h2 className="gallery-title slide-up">
            SAHARA<br/>
            <span className="accent-red">DREAMS</span>
          </h2>
          
          <p className="gallery-excerpt fade-in">
            Following the spine of the High Atlas toward the red horizons of Merzouga. An exploration of silence, sand, and the spirit of the GS.
          </p>
          
          <div className="gallery-footer">
            <button className="btn btn-primary btn-glow">
              <span>Read Manuscript</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
        
        <div className="gallery-image-side">
          <div className="image-frame">
            <img 
              src="https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=2070" 
              alt="Epic Moroccan Road" 
              className="gallery-img"
            />
            <div className="image-technical-border"></div>
          </div>
        </div>
      </div>
    </section>
);
