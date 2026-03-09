import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductsSection from './components/ProductsSection';
import StorySection from './components/StorySection';
import BenefitsSection from './components/BenefitsSection';
import GallerySection from './components/GallerySection';
import WhereToBuySection from './components/WhereToBuySection';
import FAQSection from './components/FAQSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProductsSection />
      <StorySection />
      <BenefitsSection />
      <GallerySection />
      <WhereToBuySection />
      <FAQSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
