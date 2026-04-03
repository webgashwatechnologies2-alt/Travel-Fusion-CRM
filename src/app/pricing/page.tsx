import Navbar from '@/components/Navbar/Navbar';
import Pricing from '@/components/Pricing/Pricing';
import Footer from '@/components/Footer/Footer';

export default function PricingPage() {
    return (
        <div className="pricing-page-v4">
            <Navbar />
            <main style={{ paddingTop: '160px', paddingBottom: '140px', background: '#ffffff' }}>
                <Pricing />
            </main>
            <Footer />
        </div>
    );
}
