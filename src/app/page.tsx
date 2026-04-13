import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { FeaturedArticle } from "@/components/FeaturedArticle";
import { NewsGrid, Reviews, Comparison, Guides, Trending, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturedArticle />
      <NewsGrid />
      <Reviews />
      <Comparison />
      <Guides />
      <Trending />
      <Footer />
    </main>
  );
}
