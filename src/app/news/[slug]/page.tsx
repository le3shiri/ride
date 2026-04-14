import React from 'react';
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Sections";
import { ArrowLeft, Clock, Share2, Tag, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ArticleDetail({ params }: { params: { slug: string } }) {
  // In a real app, you would fetch data based on params.slug
  return (
    <main>
      <Navbar />
      
      {/* Article Hero */}
      <section className="article-hero brutalist-shared">
        <div className="section-backdrop-text">REPORT</div>
        <div className="container">
          <Link href="/#news" className="back-link">
            <ArrowLeft size={16} />
            <span>RETURN TO GRID</span>
          </Link>
          
          <div className="article-header-main">
            <div className="article-meta-top">
              <span className="meta-tag-red">EXPEDITION REPORT</span>
              <span className="meta-date">14 . 04 . 24</span>
            </div>
            
            <h1 className="article-title-huge">
              THE HIGH ATLAS <span className="p-outline">CROSSING</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Cinematic Cover */}
      <section className="article-cover">
        <div className="container">
          <div className="cover-frame">
            <img src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=2070" alt="Motorcycle in High Atlas" />
            <div className="cover-technical-overlay">
              <div className="cap-item"><span>LOC:</span> 31.06° N</div>
              <div className="cap-item"><span>ALT:</span> 2,500M</div>
              <div className="cap-item"><span>REF:</span> ATLAS_042</div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content Grid */}
      <section className="article-body-section brutalist-shared">
        <div className="container">
          <div className="article-layout-grid">
            {/* Sidebar Stats */}
            <aside className="article-sidebar">
              <div className="sidebar-stats-box">
                <div className="sidebar-title">TECHNICAL LOG</div>
                <div className="spec-item">
                  <span>DISTANCE</span>
                  <strong>420 KM</strong>
                </div>
                <div className="spec-item">
                  <span>TERRAIN</span>
                  <strong>80% OFF-ROAD</strong>
                </div>
                <div className="spec-item">
                  <span>FUEL TYPE</span>
                  <strong>95 OCTANE</strong>
                </div>
                <div className="spec-item">
                  <span>CLIMATE</span>
                  <strong>ARID / HIGH ALT</strong>
                </div>
              </div>

              <div className="sidebar-author">
                <div className="author-label">DISPATCH BY</div>
                <div className="author-name">ABDELKADER . E</div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="article-main-text">
              <p className="lead-paragraph">
                The High Atlas doesn’t ask for permission. It demands preparation. Our latest 48-hour scouting mission took us through the heart of the Tizi N'Test pass, testing both the grit of our riders and the reliability of our gear.
              </p>
              
              <h3>THE ASCENT</h3>
              <p>
                Leaving Marrakesh at dawn, the transition from urban chaos to mountain silence happens quickly. By the time we hit the first gravel sections, the temperature had dropped 10 degrees. The Royal Enfield Himalayan 450 proved its worth here.
              </p>
              
              <div className="mid-article-visual">
                <img src="https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=2070" alt="Mountain Pass" />
                <div className="img-technical-tag">PHOTO_ENTRY / 01</div>
              </div>

              <p>
                Water crossings were deeper than expected for April. The melt-off from the Oukaïmeden peaks has turned several dry wadis into fast-moving streams. Navigation was handled via a combination of the Garmin Tread and traditional paper maps.
              </p>

              <div className="article-next-dispatch">
                <div className="next-label">NEXT DISPATCH</div>
                <Link href="#" className="next-card">
                  <div className="next-img-mini">
                    <img src="https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=400" alt="Next" />
                  </div>
                  <div className="next-info">
                    <h4>THE RED SILENCE: ERG CHEBBI SOLO</h4>
                    <span className="next-cat">ELITE EXPEDITION</span>
                  </div>
                  <ArrowRight size={24} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
