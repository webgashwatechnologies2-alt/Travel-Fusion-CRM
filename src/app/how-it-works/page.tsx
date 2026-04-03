'use client';

import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import './how-it-works.css';
import {
    LayoutDashboard,
    Share2,
    Wand2,
    TrendingUp,
    ArrowRight,
    Smartphone,
    Mail,
    Globe,
    Shield,
    CheckCircle2,
    ChevronRight,
    Search,
    Zap,
    Target,
    Layers
} from 'lucide-react';
import Link from 'next/link';

const steps = [
    {
        number: '01',
        title: 'Foundation & Infrastructure',
        description: 'We architect your unique business DNA by defining custom pipelines, lead attributes, and mission-critical permissions in a high-clarity workspace.',
        icon: <Layers size={24} />,
        features: ['Architecture Audit', 'Role Definition', 'Custom CRM Logic'],
        image: '/iteneraryimage.png'
    },
    {
        number: '02',
        title: 'Seamless Data Ingestion',
        description: 'Connect disparate lead sources instantly. Our ingestion engine synchronizes website, email, and API data into a single verified stream.',
        icon: <Share2 size={24} />,
        features: ['API Hub', 'Source Mapping', 'Auto-Cleanup'],
        image: '/leadsimage.png'
    },
    {
        number: '03',
        title: 'Intelligent Automation',
        description: 'Deploy sophisticated trigger-based workflows that automate task assignment and lead nurturing, ensuring 100% operational continuity.',
        icon: <Zap size={24} />,
        features: ['Trigger Engine', 'Smart Routing', 'Drip Logistics'],
        image: '/db.png'
    },
    {
        number: '04',
        title: 'Growth Analytics & Scaling',
        description: 'Identify high-value bottlenecks with predictive intelligence heatmaps. Scale your agency ops with total statistical confidence.',
        icon: <TrendingUp size={24} />,
        features: ['ROI Heatmaps', 'Volume Scaling', 'Predictive Analysis'],
        image: '/fl2.png'
    }
];

const HowItWorks = () => {
    return (
        <div className="how-it-works-v3">
            <Navbar />
            <main>
                
                {/* ══════════════════════════════
                    METHODOLOGY HERO
                ══════════════════════════════ */}
                <section className="hiw-cinematic-hero">
                    <div className="hiw-glow-layer">
                        <div className="hiw-glow g-p" />
                        <div className="hiw-glow g-b" />
                    </div>
                    
                    <div className="container-narrow hiw-hero-content">
                        <div className="hiw-breadcrumb animate-fade-up">
                            <span className="b-dot" />
                            <span>Travel Fusion Strategic Framework</span>
                        </div>
                        <h1 className="animate-fade-up">
                            Architecting <span className="text-grad">Systematic Growth</span>
                        </h1>
                        <p className="hiw-hero-desc animate-fade-up delay-1">
                            A transparent, rigorous methodology engineered to convert fragmented 
                            logistics into a high-performance scalability machine.
                        </p>
                    </div>
                </section>

                {/* ══════════════════════════════
                    VERTICAL PIPELINE JOURNEY
                ══════════════════════════════ */}
                <section className="hiw-pipeline-section">
                    <div className="container-narrow">
                        <div className="hiw-timeline-path" />
                        
                        <div className="hiw-steps-stack">
                            {steps.map((step, index) => (
                                <div 
                                    key={index} 
                                    className={`hiw-step-module animate-fade-up ${index % 2 === 0 ? 'left' : 'right'}`}
                                    style={{ animationDelay: `${index * 80}ms` }}
                                >
                                    <div className="step-content-card glass">
                                        <div className="step-head">
                                            <div className="step-count">{step.number}</div>
                                            <div className="step-icon-inner">{step.icon}</div>
                                        </div>
                                        <h3>{step.title}</h3>
                                        <p>{step.description}</p>
                                        <div className="step-tags">
                                            {step.features.map((tag, tIdx) => (
                                                <span key={tIdx} className="hiw-tag">
                                                    <CheckCircle2 size={10} /> {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="step-visual-module">
                                        <div className="hiw-visual-frame glass-v2">
                                            <div className="frame-top">
                                                <div className="f-dot" /><div className="f-dot" /><div className="f-dot" />
                                            </div>
                                            <img src={step.image} alt={step.title} className="hiw-step-img" />
                                        </div>
                                    </div>
                                    
                                    {/* Connection Node */}
                                    <div className="hiw-node">
                                        <div className="node-glow" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ══════════════════════════════
                    ULTIMATE CTA
                ══════════════════════════════ */}
                <section className="hiw-action-hub">
                    <div className="container">
                        <div className="hiw-cta-v3 glass">
                            <div className="cta-v3-inner">
                                <Search size={48} className="c-pink icon-dec" />
                                <h2>Ready to audit your current ecosystem?</h2>
                                <p>Join 10,000+ businesses who have standardized their operations on our framework.</p>
                                <div className="hiw-cta-actions">
                                    <Link href="/contact" className="hiw-btn primary">
                                        Initiate Setup <ChevronRight size={18} />
                                    </Link>
                                    <Link href="tel:+918894534219" className="hiw-btn secondary glass">
                                        Schedule Consult
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
};

export default HowItWorks;
