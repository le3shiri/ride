import React from 'react';
import { ArrowRight, Map, Wrench, ShieldCheck, Camera } from 'lucide-react';

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

const YoutubeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.94C18.88 4 12 4 12 4s-6.88 0-8.6.48a2.78 2.78 0 0 0-1.94 1.94C1 8.14 1 12 1 12s0 3.86.48 5.58a2.78 2.78 0 0 0 1.94 1.94c1.72.48 8.6.48 8.6.48s6.88 0 8.6-.48a2.78 2.78 0 0 0 1.94-1.94C23 15.86 23 12 23 12s0-3.86-.48-5.58z"></path><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon></svg>
);

const TwitterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
);

export const NewsGrid = () => (
  <section className="news-section-journal">
    <div className="container">
      <div className="section-header-technical">
        <div className="tech-line"></div>
        <span className="section-tag-red">LATEST DISPATCHES</span>
      </div>
      
      <div className="news-grid-minimal">
        {[
          { date: '12 MAR', title: 'BMW M 1000 XR: The 200HP Cross-Continent Weapon', cat: 'REVIEWS' },
          { date: '10 MAR', title: 'Route 66: The Forgotten Atlas Passage Rediscovered', cat: 'GUIDES' },
          { date: '08 MAR', title: 'Gear Lab: The Best Summer Enduro Jackets for 2026', cat: 'EQUIPMENT' }
        ].map((item, i) => (
          <article key={i} className="news-item-minimal">
            <div className="news-img-wrapper-technical">
              <img 
                src={`https://images.unsplash.com/photo-${i === 0 ? '1558981806-ec527fa84c39' : i === 1 ? '1558981403-c5f91cb9c0ef' : '1558981427-4ef694500ae4'}?q=80&w=2070`} 
                alt={item.title} 
              />
              <div className="news-overlay-red"></div>
            </div>
            <div className="news-content-technical">
              <div className="news-meta-row">
                <span className="news-date-box">{item.date}</span>
                <span className="news-cat-label">{item.cat}</span>
              </div>
              <h4 className="news-title-technical">{item.title}</h4>
              <div className="news-footer-link">
                <span>READ REPORT</span>
                <ArrowRight size={14} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const Reviews = () => (
  <section className="reviews-journal">
    <div className="container">
      <div className="section-header-technical">
        <div className="tech-line"></div>
        <span className="section-tag-red">TECHNICAL REVIEWS</span>
      </div>
      
      <div className="reviews-display">
        <div className="featured-review">
          <div className="review-main-img">
            <img src="https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=2070" alt="Review" />
            <div className="review-score-huge">9.5</div>
          </div>
          <div className="review-main-info">
            <h3 className="review-title-big">BMW R1300 GS Adventure: The New Paradigm</h3>
            <p className="review-excerpt-big">Exhaustive desert testing over 2,500km. Is this still the king of the dirt?</p>
            <div className="review-stats-grid">
              <div className="stat-pill">POWER: 145 HP</div>
              <div className="stat-pill">WEIGHT: 237 KG</div>
              <div className="stat-pill">RANGE: 600 KM</div>
            </div>
            <button className="btn btn-primary btn-glow">Full Data Sheet</button>
          </div>
        </div>
        
        <div className="review-sidebar">
          {[1, 2].map((i) => (
            <div key={i} className="review-mini-card">
              <div className="mini-score">{i === 1 ? "8.8" : "9.2"}</div>
              <div className="mini-info">
                <h4>{i === 1 ? "Tenere 700 World Raid" : "KTM 890 Adventure R"}</h4>
                <span>JOURNAL REPORT</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export const Comparison = () => (
  <section className="comparison-arena">
    <div className="container">
      <div className="arena-header">
        <span className="arena-tag">BATTLE ARENA</span>
        <h2 className="arena-title">HEAD TO HEAD</h2>
      </div>
      
      <div className="battle-card-premium">
        <div className="battle-side left">
          <img src="https://images.unsplash.com/photo-1614165933022-495573a1152a?q=80&w=2070" alt="Competitor 1" />
          <div className="competitor-overlay">
            <span className="comp-brand">BMW</span>
            <span className="comp-name">R1300 GS</span>
          </div>
        </div>
        
        <div className="vs-emblem">VS</div>
        
        <div className="battle-side right">
          <img src="https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=2070" alt="Competitor 2" />
          <div className="competitor-overlay">
            <span className="comp-brand">KTM</span>
            <span className="comp-name">1290 SAR</span>
          </div>
        </div>
        
        <div className="battle-stats-minimal">
          <div className="battle-stat-row">
            <span>237 KG</span>
            <div className="stat-label">WEIGHT</div>
            <span>245 KG</span>
          </div>
          <div className="battle-stat-row">
            <span>145 HP</span>
            <div className="stat-label">POWER</div>
            <span>160 HP</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const Guides = () => (
  <section className="guides-modern">
    <div className="container">
      <div className="section-header-technical">
        <div className="tech-line"></div>
        <span className="section-tag-red">ADVENTURE HANDBOOK</span>
      </div>
      <div className="guides-grid-technical">
        {[
          { icon: <Map />, title: 'GPS NAVIGATION', desc: 'Mastering the digital and paper trails of the Sahara.' },
          { icon: <Wrench />, title: 'FIELD REPAIRS', desc: 'Essential toolkits for trans-continental survival.' },
          { icon: <ShieldCheck />, title: 'RIDER SAFETY', desc: 'Armor and mindset for high-speed desert crossings.' },
          { icon: <Camera />, title: 'CINEMATOGRAPHY', desc: 'Capturing the golden hour in the red dunes.' }
        ].map((guide, i) => (
          <div key={i} className="guide-card-technical">
            <div className="guide-icon-red">{guide.icon}</div>
            <h4 className="guide-title-technical">{guide.title}</h4>
            <p className="guide-desc-technical">{guide.desc}</p>
            <div className="guide-link-technical">Open Chapter</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const Trending = () => (
  <section className="trending-brutalist">
    <div className="container">
      <div className="trending-header">
        <span className="trending-label">TRENDING DISPATCHES</span>
      </div>
      <div className="trending-list-premium">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="trending-row">
            <div className="trending-num">{i}</div>
            <div className="trending-content-main">
              <span className="trending-category">REPORT</span>
              <h4 className="trending-text">The 48-Hour Sahara Crossing: A Test of Sanity and Steel</h4>
              <div className="trending-meta">12K READS • HIGH ATLAS</div>
            </div>
            <div className="trending-action">
              <ArrowRight size={20} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="footer-boutique">
    <div className="container">
      <div className="footer-flex">
        <div className="footer-branding">
          <img src="/iride.ma logo White.svg" alt="iRide Morocco" className="footer-logo-small" />
          <p className="footer-manifesto">
            Exploring the limits of freedom and landscape across the Moroccan Maghreb. Follow the pulse of adventure.
          </p>
          <div className="footer-social-minimal">
            <InstagramIcon />
            <YoutubeIcon />
            <TwitterIcon />
          </div>
        </div>
        
        <div className="footer-nav-col">
          <h5>JOURNAL</h5>
          <a href="#">Expeditions</a>
          <a href="#">Reviews</a>
          <a href="#">News</a>
        </div>
        
        <div className="footer-nav-col">
          <h5>RESOURCES</h5>
          <a href="#">Handbook</a>
          <a href="#">Comparison</a>
          <a href="#">Maps</a>
        </div>
        
        <div className="footer-nav-col">
          <h5>EST. 2018</h5>
          <a href="#">Contact</a>
          <a href="#">About</a>
          <p className="legal-small">© 2026 iRide.ma</p>
        </div>
      </div>
    </div>
  </footer>
);
