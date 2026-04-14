import React from 'react';
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Sections";
import { Camera, Maximize2 } from 'lucide-react';

export default function GalleryPage() {
  const images = [
    { url: "https://images.unsplash.com/photo-1558981806-ec527fa84c39", title: "Sands of Merzouga", size: "tall" },
    { url: "https://images.unsplash.com/photo-1558191053-84142f55a999", title: "High Atlas Pass", size: "wide" },
    { url: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f", title: "Infinite Horizon", size: "square" },
    { url: "https://images.unsplash.com/photo-1558981403-c5f91cb9c0ef", title: "The Blue City Traverse", size: "tall" },
    { url: "https://images.unsplash.com/photo-1614165933022-495573a1152a", title: "Atlantic Mist", size: "square" },
    { url: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838", title: "Route to Zagora", size: "wide" },
    { url: "https://images.unsplash.com/photo-1444852538915-accca5730d14", title: "Gear Testing", size: "tall" },
    { url: "https://images.unsplash.com/photo-1489493585363-d69421e0dee3", title: "Golden Hour Dunes", size: "wide" },
  ];

  return (
    <main>
      <Navbar />
      
      <section className="gallery-layout-hero brutalist-shared">
        <div className="section-backdrop-text">VISUALS</div>
        <div className="container">
          <div className="gallery-header">
            <h1 className="article-title-huge">
              CINEMATIC <span className="p-outline">LENS</span>
            </h1>
            <p className="about-lead">
              Every detail, every shadow, every horizon captured through the iRide Morocco perspective.
            </p>
          </div>
        </div>
      </section>

      <section className="gallery-grid-section brutalist-shared">
        <div className="container">
          <div className="masonry-gallery">
            {images.map((img, i) => (
              <div key={i} className={`gallery-item ${img.size}`}>
                <img src={`${img.url}?q=80&w=1200`} alt={img.title} />
                <div className="gallery-hover-info">
                  <span className="gallery-item-title">{img.title}</span>
                  <Maximize2 size={24} className="gallery-icon" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
