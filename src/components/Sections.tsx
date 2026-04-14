import React from 'react';
import Link from 'next/link';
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
  <section className="news-technical brutalist-shared">
    <div className="section-backdrop-text">NEWS</div>
    <div className="container">
      <div className="section-header-technical">
        <div className="tech-line"></div>
        <span className="section-tag-red">GLOBAL DISPATCHES</span>
      </div>
      <div className="news-layout-technical">
        {[
          { 
            cat: "EXPEDITION", 
            title: "Himalayan 450: The High Atlas Stress Test", 
            img: "https://images.unsplash.com/photo-1558981806-ec527fa84c39",
            slug: "himalayan-450-atlas-test"
          },
          { 
            cat: "EQUIPMENT", 
            title: "The Desert Gear Lab: 2024 Essentials", 
            img: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256",
            slug: "desert-gear-2024"
          },
          { 
            cat: "GUIDE", 
            title: "Anti-Atlas: Mapping the Hidden Passes", 
            img: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838",
            slug: "anti-atlas-hidden-passes"
          }
        ].map((news, i) => (
          <Link href={`/news/${news.slug}`} key={i} className="news-card-technical">
            <div className="news-img-wrapper">
              <img src={`${news.img}?q=80&w=800`} alt={news.title} />
              <div className="news-tag-overlay">{news.cat}</div>
            </div>
            <div className="news-content-technical">
              <h3 className="news-title-technical">{news.title}</h3>
              <div className="news-action-technical">
                <span>VIEW FULL MANUSCRIPT</span>
                <ArrowRight size={16} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export const Reviews = () => (
  <section className="reviews-boutique brutalist-shared">
    <div className="section-backdrop-text">REVIEW</div>
    <div className="container">
      <div className="section-header-technical">
        <div className="tech-line"></div>
        <span className="section-tag-red">TECHNICAL EVALUATIONS</span>
      </div>
      <div className="reviews-featured-split">
        <Link href="/reviews/bmw-r1300-gs" className="review-main-card">
          <div className="review-img-box">
            <img src="https://images.unsplash.com/photo-1558981403-c5f91cb9c0ef?q=80&w=1200" alt="BMW R1300 GS" />
            <div className="review-score-badge">9.6</div>
          </div>
          <div className="review-info-box">
            <span className="review-brand">BMW MOTORRAD</span>
            <h3 className="review-name">R1300 GS: THE MASTER OF SHIFTING SANDS</h3>
            <p className="review-excerpt">A deep dive into the most anticipated adventure bike of the year, tested in the heart of the Sahara.</p>
            <div className="btn-technical">
              <span>EXPLORE DATA SHEET</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </Link>
        <div className="review-mini-stack">
          {[
            { name: "Honda Transalp 750", score: "8.9", slug: "honda-transalp-750" },
            { name: "Ducati DesertX", score: "9.2", slug: "ducati-desertx" }
          ].map((item, i) => (
            <Link href={`/reviews/${item.slug}`} key={i} className="review-mini-card">
              <div className="mini-score">{item.score}</div>
              <div className="mini-info">
                <h4>{item.name}</h4>
                <span>VIEW EVALUATION</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export const Comparison = () => (
  <section className="arena-brutalist brutalist-shared">
    <div className="section-backdrop-text">ARENA</div>
    <div className="container">
      <div className="section-header-technical">
        <div className="tech-line"></div>
        <span className="section-tag-red">HEAD TO HEAD</span>
      </div>
      <div className="arena-grid">
        <div className="arena-side">
          <div className="arena-img-wrapper">
            <img src="https://images.unsplash.com/photo-1558981403-c5f91cb9c0ef?q=80&w=1000" alt="BMW R1300 GS" />
          </div>
          <h3 className="arena-bike-name">BMW R1300 GS</h3>
          <p className="arena-bike-desc">The engineering titan of the industry.</p>
          <Link href="/reviews/bmw-r1300-gs" className="btn btn-outline btn-full-width">VIEW SPECS</Link>
        </div>
        <div className="arena-center">
          <div className="vs-logo">VS</div>
        </div>
        <div className="arena-side">
          <div className="arena-img-wrapper">
            <img src="https://images.unsplash.com/photo-1558191053-84142f55a999?q=80&w=1000" alt="KTM 1290 SAR" />
          </div>
          <h3 className="arena-bike-name">KTM 1290 SAR</h3>
          <p className="arena-bike-desc">The uncompromising off-road beast.</p>
          <Link href="/reviews/ktm-1290-sar" className="btn btn-outline btn-full-width">VIEW SPECS</Link>
        </div>
      </div>
    </div>
  </section>
);

export const Guides = () => (
  <section className="guides-modern brutalist-shared">
    <div className="section-backdrop-text">GUIDE</div>
    <div className="container">
      <div className="section-header-technical">
        <div className="tech-line"></div>
        <span className="section-tag-red">ADVENTURE HANDBOOK</span>
      </div>
      <div className="guides-grid-technical">
        {[
          { icon: <Map />, title: 'GPS MASTERCLASS', desc: 'Decoding the pistes of the Orient. From Garmin to paper maps.', img: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff', slug: "gps-masterclass" },
          { icon: <Wrench />, title: 'DESERT REPAIRS', desc: 'Essential survival mechanics for Solo riders in the dunes.', img: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e', slug: "desert-repairs" },
          { icon: <ShieldCheck />, title: 'SAFETY PROTOCOLS', desc: 'Personal protection and emergency communications in the wild.', img: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256', slug: "safety-protocols" },
          { icon: <Camera />, title: 'ADVENTURE CREATIVE', desc: 'Capturing cinematic memories in harsh, high-contrast light.', img: 'https://images.unsplash.com/photo-1452147670004-1241df8bd507', slug: "adventure-creative" }
        ].map((guide, i) => (
          <Link href={`/news/${guide.slug}`} key={i} className="guide-card-technical">
            <div className="guide-bg-img" style={{ backgroundImage: `url(${guide.img}?q=40&w=600)` }}></div>
            <div className="guide-content-overlay">
              <div className="guide-icon-red">{guide.icon}</div>
              <h4 className="guide-title-technical">{guide.title}</h4>
              <p className="guide-desc-technical">{guide.desc}</p>
              <div className="guide-link-technical">OPEN CHAPTER</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export const Trending = () => (
  <section className="trending-brutalist brutalist-shared">
    <div className="section-backdrop-text">TREND</div>
    <div className="container">
      <div className="trending-header">
        <span className="trending-label">TRENDING DISPATCHES</span>
      </div>
      <div className="trending-list-premium">
        {[
          { title: "The 48-Hour Sahara Crossing: A Test of Sanity", reads: "15K", loc: "MERZOUGA", img: "https://images.unsplash.com/photo-1506466010722-395ee2bef877", slug: "sahara-crossing" },
          { title: "Why the Honda Transalp is the Best Value for Morocco", reads: "12K", loc: "EQUIPMENT", img: "https://images.unsplash.com/photo-1558981403-c5f91cb9c0ef", slug: "honda-transalp-best-value" },
          { title: "Solo Through the High Atlas: A Cinematic Journey", reads: "10K", loc: "EXPEDITION", img: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750", slug: "solo-high-atlas" },
          { title: "Brembo vs Galfer: The Best Brake Upgrade for Adv", reads: "8K", loc: "TECH", img: "https://images.unsplash.com/photo-1444852538915-accca5730d14", slug: "brembo-vs-galfer" }
        ].map((item, i) => (
          <Link href={`/news/${item.slug}`} key={i} className="trending-row">
            <div className="trending-num">{i + 1}</div>
            <div className="trending-img-mini">
              <img src={`${item.img}?q=60&w=400`} alt={item.title} />
            </div>
            <div className="trending-content-main">
              <span className="trending-category">REPORT</span>
              <h4 className="trending-text">{item.title}</h4>
              <div className="trending-meta">{item.reads} READS • {item.loc}</div>
            </div>
            <div className="trending-action">
              <ArrowRight size={20} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

const TikTokIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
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
            <a href="https://www.instagram.com/iride_morocco?igsh=MTZtaGV5bDY0YndkMQ==" target="_blank" rel="noopener noreferrer"><InstagramIcon /></a>
            <a href="https://youtube.com/@iridemorocco?si=FEmwtskipf4mM9wI" target="_blank" rel="noopener noreferrer"><YoutubeIcon /></a>
            <a href="https://www.facebook.com/share/14ZRDPTwFGL/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer"><FacebookIcon /></a>
            <a href="https://www.tiktok.com/@iride.morocco?_r=1&_t=ZS-95SNnrKrwQf" target="_blank" rel="noopener noreferrer"><TikTokIcon /></a>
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
          <h5>CONTACT</h5>
          <a href="mailto:iridemorocco@gmail.com">iridemorocco@gmail.com</a>
          <a href="tel:+212661796563">+212 661 79 65 63</a>
          <p className="legal-small">© 2026 iRide.ma</p>
        </div>
      </div>
    </div>
  </footer>
);
