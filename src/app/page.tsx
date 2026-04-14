import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { FeaturedArticle } from "@/components/FeaturedArticle";
import { NewsGrid, Reviews, Comparison, Guides, Trending, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <main>
      <Navbar />
      <section id="home"><Hero /></section>
      <FeaturedArticle />
      <section id="news"><NewsGrid /></section>
      <section id="reviews"><Reviews /></section>
      <section id="comparisons"><Comparison /></section>
      <section id="guides"><Guides /></section>
      <Trending />
      <section id="contact"><Footer /></section>
    </main>
  );
}
