import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import {
    AboutHero,
    AboutIntro,
    WhyUs,
    OurServices,
    Philosophy,
    WhyChooseUs,
} from '@/components/AboutPage/AboutComponents';

export const metadata = {
    title: 'About CRMtravel | Travel Fusion CRM',
    description: 'We are a leading software development company dedicated to creating innovative and tailor-made CRM solutions for businesses across travel industries.',
};

export default function AboutPage() {
    return (
        <>
            <Navbar />
            <main className="about-page-wrapper">
                <AboutHero />
                <AboutIntro />
                <WhyUs />
                <OurServices />
                <Philosophy />
                <WhyChooseUs />
            </main>
            <Footer />
        </>
    );
}
