import Navbar from '@/components/Navbar/Navbar';
import Contact from '@/components/Contact/Contact';
import Footer from '@/components/Footer/Footer';
import '@/components/Contact/ContactHero.css';

export default function ContactPage() {
    const contactBg = '/contactus.png';

    return (
        <div className="contact-page-wrapper">
            <Navbar />

            <section
                className="contact-hero"
                style={{
                    backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.7)), url(${contactBg})`
                }}
            >
                <div className="container">
                    <div className="contact-hero-content animate-fade-up">
                        <h1>Get in <span style={{color : '#c62679'}}>Touch</span></h1>
                        <p>Have questions about Travel Fusion CRM? Our team of experts is here to help you scale your business.</p>
                    </div>
                </div>
            </section>

            <main>
                <Contact />
            </main>

            <Footer />
        </div>
    );
}
