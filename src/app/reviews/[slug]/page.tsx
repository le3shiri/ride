import React from 'react';
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Sections";
import { ArrowLeft, CheckCircle, XCircle, Gauge, Shield, Zap } from 'lucide-react';
import Link from 'next/link';

export default function ReviewDetail({ params }: { params: { slug: string } }) {
  return (
    <main>
      <Navbar />
      
      {/* Review Hero */}
      <section className="review-detail-hero brutalist-shared">
        <div className="section-backdrop-text">DATA</div>
        <div className="container">
          <Link href="/#reviews" className="back-link">
            <ArrowLeft size={16} />
            <span>BACK TO REVIEWS</span>
          </Link>
          
          <div className="review-header-flex">
            <div className="review-info-main">
              <span className="meta-tag-red">TECHNICAL EVALUATION</span>
              <h1 className="review-title-huge">
                BMW R1300 GS <span className="p-outline">ADVENTURE</span>
              </h1>
              <p className="review-summary">
                Does the most anticipated adventure bike of the decade live up to the legacy? 3,000 kilometers of desert testing provides the answer.
              </p>
            </div>
            <div className="review-score-box-huge">
              <span className="score-num">9.6</span>
              <span className="score-label">IRIDE RATING</span>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Image Full */}
      <section className="review-hero-img">
        <img src="https://images.unsplash.com/photo-1558981403-c5f91cb9c0ef?q=80&w=2070" alt="BMW R1300 GS" />
      </section>

      {/* Review Content */}
      <section className="review-body-section brutalist-shared">
        <div className="container">
          <div className="review-layout-grid">
            <div className="review-stats-sidebar">
              <div className="spec-card-technical">
                <div className="spec-row">
                  <Gauge size={20} />
                  <div>
                    <label>POWER</label>
                    <strong>145 HP @ 7,750 RPM</strong>
                  </div>
                </div>
                <div className="spec-row">
                  <Zap size={20} />
                  <div>
                    <label>TORQUE</label>
                    <strong>149 NM @ 6,500 RPM</strong>
                  </div>
                </div>
                <div className="spec-row">
                  <Shield size={20} />
                  <div>
                    <label>WEIGHT</label>
                    <strong>237 KG (WET)</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="review-text-main">
              <h3>THE SHIFT IN PARADIGM</h3>
              <p>
                The R1300 GS isn't just an evolution; it's a complete architectural reboot. Moving the gearbox under the engine has lowered the center of mass significantly, making the bike feel almost lightweight compared to its predecessor. In the slow-speed technical sections of the High Atlas, this change is revolutionary.
              </p>

              <div className="pro-con-grid">
                <div className="pro-con-box pro">
                  <h4><CheckCircle size={18} /> THE GOOD</h4>
                  <ul>
                    <li>Incredible low-end torque for desert riding</li>
                    <li>Significant weight reduction you can feel</li>
                    <li>Intuitive adaptive height control</li>
                    <li>World-class lighting for night expeditions</li>
                  </ul>
                </div>
                <div className="pro-con-box con">
                  <h4><XCircle size={18} /> THE BAD</h4>
                  <ul>
                    <li>Complex electronics can be daunting</li>
                    <li>Premium pricing puts it out of reach for many</li>
                    <li>Stock tires struggle in deep sand</li>
                  </ul>
                </div>
              </div>

              <h3>DESERT PERFORMANCE</h3>
              <p>
                In the Erg Chebbi dunes, the R1300 GS exhibits a level of poise that is startling for a machine of this displacement. The new frame stiffness allows for precise line-holding even when the sand gets soft. We recommend the "Enduro Pro" mode for anyone serious about Moroccan exploration.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
