import Navbar from '@/components/Navbar/Navbar';
import Hero from '@/components/Hero/Hero';
import AboutCRM from '@/components/AboutCRM/AboutCRM';
import SolutionsGrid from '@/components/Solutions/SolutionsGrid';
import Banner from '@/components/Banner/Banner';
import LeadManagement from '@/components/LeadManagement/LeadManagement';
import RealResults from '@/components/RealResults/RealResults';
import Pricing from '@/components/Pricing/Pricing';
import Contact from '@/components/Contact/Contact';
import Blogs from '@/components/Blogs/Blogs';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutCRM />
        <SolutionsGrid />
        <LeadManagement />
        <Banner />
        <RealResults />
        <Pricing />
        <Contact />
        <Blogs />
      </main>
      <Footer />
    </>
  );
}
