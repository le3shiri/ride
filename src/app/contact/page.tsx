import React from 'react';
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Sections";
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      
      <section className="contact-hero brutalist-shared">
        <div className="section-backdrop-text">DISPATCH</div>
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info-side">
              <h1 className="contact-title">
                SEND A <span className="p-outline">SIGNAL</span>
              </h1>
              <p className="contact-lead">
                Whether you're planning an expedition or interested in collaboration, our lines are open.
              </p>

              <div className="contact-methods">
                <div className="method-item">
                  <Mail className="method-icon" />
                  <div>
                    <span className="method-label">EMAIL</span>
                    <a href="mailto:iridemorocco@gmail.com" className="method-val">iridemorocco@gmail.com</a>
                  </div>
                </div>
                <div className="method-item">
                  <Phone className="method-icon" />
                  <div>
                    <span className="method-label">PHONE</span>
                    <a href="tel:+212661796563" className="method-val">+212 661 79 65 63</a>
                  </div>
                </div>
                <div className="method-item">
                  <MapPin className="method-icon" />
                  <div>
                    <span className="method-label">BASE CAMP</span>
                    <span className="method-val">Casablanca / Marrakesh, Morocco</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-side">
              <form className="brutalist-form">
                <div className="form-group">
                  <label>IDENTIFIER / NAME</label>
                  <input type="text" placeholder="Your Name" />
                </div>
                <div className="form-group">
                  <label>RETURN ADDRESS / EMAIL</label>
                  <input type="email" placeholder="email@example.com" />
                </div>
                <div className="form-group">
                  <label>MESSAGE DISPATCH</label>
                  <textarea rows={6} placeholder="How can we help?"></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-full">
                  <span>SEND DISPATCH</span>
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
