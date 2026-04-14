import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const FeaturedArticle = () => (
    <section className="featured-panorama brutalist-shared">
      
      <div className="container">
        <div className="panorama-frame">
          <div className="panorama-image-wrapper">
            {/* Technical HUD Marker */}
            <div className="p-hud-marker">
              <span className="p-hud-label">EXP_ID / MERZ_01</span>
              <span className="p-hud-val">COORD: 31.08° N</span>
            </div>

            <img 
              src="https://images.unsplash.com/photo-1489493585363-d69421e0dee3?q=80&w=2070" 
              alt="Deep Sahara Dunes near Merzouga" 
              className="panorama-img"
            />
            <div className="panorama-overlay"></div>
          </div>
          
          <div className="panorama-content">
            <div className="f-content-main">
              <Link href="/news/high-atlas-expedition" className="btn btn-primary">
                <span>READ REPORT</span>
                <ArrowRight size={18} />
              </Link>
              <div className="f-secondary-meta">
                <span>EST READ: 12 MIN</span>
                <span>/</span>
                <span>4,000 WORDS</span>
              </div>
            </div>
            <div className="panorama-meta">
              <span className="p-tag">ELITE EXPEDITION</span>
              <span className="p-date">APRIL 2024</span>
            </div>
            
            <h2 className="panorama-title">
              THE <span className="p-outline">RED</span> SILENCE
            </h2>
            
            <p className="panorama-desc">
              A 72-hour solo immersion into the Erg Chebbi dunes. We test the limits of navigation, endurance, and the spirit of the modern adventurer in the shifting sands of the Maghreb.
            </p>
            
            <Link href="#" className="panorama-link">
              <span>EXPLORE THE MANUSCRIPT</span>
              <ArrowRight size={24} />
            </Link>
          </div>
        </div>
      </div>
    </section>
);
