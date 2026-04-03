'use client';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import './features.css';
import { 
    Users, 
    Mail, 
    Zap, 
    RefreshCcw, 
    Ticket, 
    Target, 
    Bell, 
    FileText, 
    Database, 
    BarChart3, 
    Hotel, 
    Bus,
    ChevronRight,
    Globe2,
    ShieldCheck,
    Cpu
} from 'lucide-react';
import Link from 'next/link';

const featuresList = [
    {
        icon: <Users size={24} />,
        color: '#4f8ef7',
        bg: 'rgba(79, 142, 247, 0.1)',
        name: 'Unlimited Users',
        desc: 'Unleash the power of unlimited user access with our robust role-based system. Scaling without seat-based limits.',
    },
    {
        icon: <Mail size={24} />,
        color: '#9b59b6',
        bg: 'rgba(155, 89, 182, 0.1)',
        name: 'Email to Query',
        desc: 'Automated ingestion engine that converts inbound stakeholder emails into actionable CRM queries instantly.',
    },
    {
        icon: <Zap size={24} />,
        color: '#e67e22',
        bg: 'rgba(230, 126, 34, 0.1)',
        name: 'Mail Communication',
        desc: 'Advanced tracking with real-time read receipts, open metrics, and integrated response management.',
    },
    {
        icon: <RefreshCcw size={24} />,
        color: '#27ae60',
        bg: 'rgba(39, 174, 96, 0.1)',
        name: 'Multicurrency Engine',
        desc: 'Global quotation engine that handles complex markups and real-time currency conversions automatically.',
    },
    {
        icon: <Ticket size={24} />,
        color: '#e74c3c',
        bg: 'rgba(231, 76, 60, 0.1)',
        name: 'Modular Vouchers',
        desc: 'Flexible service-wise voucher generation. Custom brand templates for individual or bundled travel packages.',
    },
    {
        icon: <Target size={24} />,
        color: '#f39c12',
        bg: 'rgba(243, 156, 18, 0.1)',
        name: 'Lead Pipeline',
        desc: 'Unified ingestion from Facebook, Instagram, and WhatsApp. Centralized management for high-velocity sales.',
    },
    {
        icon: <Bell size={24} />,
        color: '#1abc9c',
        bg: 'rgba(26, 188, 156, 0.1)',
        name: 'Smart Follow-Ups',
        desc: 'Automated alert system for payment cycles and unattended inquiries. Never lose a lead to time decay.',
    },
    {
        icon: <FileText size={24} />,
        color: '#2980b9',
        bg: 'rgba(41, 128, 185, 0.1)',
        name: 'Quotation Builder',
        desc: 'Dynamic master-system for instant quotation generation with automated tax and subtotal calculations.',
    },
    {
        icon: <Database size={24} />,
        color: '#8e44ad',
        bg: 'rgba(142, 68, 173, 0.1)',
        name: 'Master Database',
        desc: 'Enterprise-grade management for destinations, hotel inventories, and localized sightseeing documentation.',
    },
    {
        icon: <BarChart3 size={24} />,
        color: '#16a085',
        bg: 'rgba(22, 160, 133, 0.1)',
        name: 'Insights & ROI',
        desc: 'Deep analytical reporting tailored for agency performance, profitability tracking, and market trends.',
    },
    {
        icon: <Hotel size={24} />,
        color: '#d35400',
        bg: 'rgba(211, 84, 0, 0.1)',
        name: 'Hotel Inventory',
        desc: 'Centralized inventory manager with real-time supplier integration and dynamic pricing capabilities.',
    },
    {
        icon: <Bus size={24} />,
        color: '#2471a3',
        bg: 'rgba(36, 113, 163, 0.1)',
        name: 'Logistics Matrix',
        desc: 'Optimize transfers and transport routes. Automated vehicle assignment and real-time transit confirmation.',
    },
];

const FeaturesPage = () => {
    return (
        <div className="features-page-v2">
            <Navbar />
            <main>

                {/* ══════════════════════════════
                    CINEMATIC HERO
                ══════════════════════════════ */}
                <section className="f-hero-cinematic">
                    <div className="f-hero-glow-layer">
                        <div className="f-glow g-1" />
                        <div className="f-glow g-2" />
                    </div>
                    
                    <div className="feat-container f-hero-layout">
                        <div className="f-hero-text animate-fade-up">
                            <div className="f-badge-glow">
                                <Cpu size={14} className="badge-cpu" />
                                <span>Enterprise Platform V2.0</span>
                            </div>
                            <h1>
                                Industrial-Grade <span className="text-grad">Features</span> <br />
                                Built for Travel Velocity
                            </h1>
                            <p className="f-hero-subtext">
                                A clinical ecosystem engineered to automate complex logistics, 
                                manage high-volume sales funnels, and scale your global travel marketplace.
                            </p>
                            
                            <div className="f-hero-metrics">
                                <div className="f-m-item glass">
                                    <Globe2 size={20} />
                                    <div className="f-m-info">
                                        <strong>10K+</strong>
                                        <span>Active Users</span>
                                    </div>
                                </div>
                                <div className="f-m-item glass">
                                    <ShieldCheck size={20} />
                                    <div className="f-m-info">
                                        <strong>99.9%</strong>
                                        <span>System Uptime</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="f-hero-visual animate-fade-up delay-1">
                            <div className="f-visual-stack">
                                <div className="stack-card glass-v2">
                                    <Target size={24} className="c-pink" />
                                    <h4>Sales Acceleration</h4>
                                    <p>Automated conversion tracking active.</p>
                                </div>
                                <div className="stack-card main glass">
                                    <div className="browser-top">
                                        <div className="b-dots"><span /><span /><span /></div>
                                        <div className="b-url">travelfusion-crm.tech/features</div>
                                    </div>
                                    <img src="/iteneraryimage.png" alt="CRM Intelligence" className="f-hero-img-show" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ══════════════════════════════
                    CAPABILITY GRID
                ══════════════════════════════ */}
                <section className="f-grid-section">
                    <div className="feat-container">
                        <div className="f-grid-head animate-fade-up">
                            <div className="f-pill-v2">Product Core</div>
                            <h2>Unmatched <span>Technical Capabilities</span></h2>
                            <p>Every module is built for speed, accuracy, and operational excellence.</p>
                        </div>

                        <div className="f-capability-grid">
                            {featuresList.map((f, i) => (
                                <div
                                    key={i}
                                    className="f-cap-card animate-fade-up"
                                    style={{ animationDelay: `${i * 60}ms` }}
                                >
                                    <div className="f-cap-icon-box" style={{ background: f.bg, color: f.color }}>
                                        {f.icon}
                                    </div>
                                    <div className="f-cap-content">
                                        <h3>{f.name}</h3>
                                        <p>{f.desc}</p>
                                        <Link href="/contact" className="f-cap-link" style={{ color: f.color }}>
                                            Configure <ChevronRight size={14} />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ══════════════════════════════
                    ULTIMATE CTA
                ══════════════════════════════ */}
                <section className="f-ultimate-cta">
                    <div className="feat-container">
                        <div className="f-cta-hub glass">
                            <div className="f-cta-text">
                                <h3>Ready to automate your agency?</h3>
                                <p>Deploy the Travel Fusion ecosystem in under 24 hours.</p>
                            </div>
                            <Link href="/contact" className="f-btn-primary-v2">
                                Implement Now <ChevronRight size={18} />
                            </Link>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
};

export default FeaturesPage;
