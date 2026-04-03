import Link from 'next/link';
import './AboutPage.css';
import { 
    Monitor, 
    Code2, 
    Cloud, 
    CheckCircle2, 
    ChevronRight, 
    Users, 
    TrendingUp, 
    Award, 
    Zap, 
    Globe2, 
    ShieldCheck, 
    Server,
    Target,
    HeartHandshake,
    Plane,
    Compass
} from 'lucide-react';

/* ══════════════════════════════════════════════════════
   1. HERO – High-Fidelity Executive Header
   ══════════════════════════════════════════════════════ */
export const AboutHero = () => (
    <div className="ab-hero-cinematic">
        <div className="ab-hero-glow-layer">
            <div className="glow-p p-1" />
            <div className="glow-b b-1" />
        </div>
        
        <div className="ab-container ab-hero-wrapper">
            <div className="ab-hero-content animate-fade-up">
                <div className="ab-hero-tag glass-v2">
                    <Globe2 size={14} className="c-blue" />
                    <span>Leading The Travel Tech Revolution</span>
                </div>
                <h1 className="ab-hero-title">
                    Digital Excellence In <br />
                    <span className="text-grad">Travel Logistics</span>
                </h1>
                <p className="ab-hero-lead">
                    We aren't just building software; we're architecting the global infrastructure 
                    that allows travel organizations to scale without limits. 
                </p>
                <div className="ab-hero-buttons">
                    <Link href="/contact" className="ab-btn-v3 primary">
                        Join Our Vision <ChevronRight size={18} />
                    </Link>
                    <Link href="/features" className="ab-btn-v3 secondary glass">
                        Our Technology
                    </Link>
                </div>
            </div>

            <div className="ab-hero-visual-hub animate-fade-up delay-1">
                <div className="ab-visual-container">
                    <div className="ab-stats-grid">
                        <div className="ab-mini-stat glass">
                            <strong>10K+</strong>
                            <span>Global Agencies</span>
                        </div>
                        <div className="ab-mini-stat glass">
                            <TrendingUp size={20} className="c-pink" />
                            <strong>98%</strong>
                            <span>Reliability</span>
                        </div>
                    </div>
                    <div className="ab-hero-mockup-v3 glass">
                        <div className="mock-top">
                            <div className="mock-controls"><span /><span /><span /></div>
                            <div className="mock-title">Dashboard.os</div>
                        </div>
                        <img src="/iteneraryimage.png" alt="CRM Dashboard" className="mock-v3-img" />
                    </div>
                </div>
            </div>
        </div>
    </div>
);

/* ══════════════════════════════════════════════════════
   2. ABOUT INTRO – The Visionary Core
   ══════════════════════════════════════════════════════ */
export const AboutIntro = () => (
    <section className="ab-section-v2 ab-white">
        <div className="ab-container ab-split-layout">
            <div className="ab-visual-wrap animate-fade-up">
                <div className="ab-main-image-side">
                    <img src="/payementand.jpg" alt="Travel Professionals" className="ab-rounded-img" />
                    <div className="ab-experience-card glass-v2">
                        <Globe2 size={24} className="exp-icon" />
                        <div className="exp-info">
                            <strong>10+ Years</strong>
                            <span>Industry Engineering</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="ab-content-side animate-fade-up">
                <div className="ab-tag-v2">Our Mission</div>
                <h2 className="ab-title-v2">
                    Seamlessly Connecting Your <br />
                    <span className="text-grad">Business Ecosystem</span>
                </h2>
                <p className="ab-body-v2">
                    At Travel Fusion, we believe the future of travel belongs to organizations that can 
                    pivot with speed and precision. We empower our clients with the agility to 
                    manage complex ticket volumes, secure customer data, and deliver exceptional value 
                    without the infrastructure overhead.
                </p>
                <div className="ab-checklist-v2">
                    <div className="check-item-v2">
                        <CheckCircle2 size={20} className="c-blue" />
                        <span>High-Speed Itinerary Generators</span>
                    </div>
                    <div className="check-item-v2">
                        <CheckCircle2 size={20} className="c-blue" />
                        <span>Social Lead Synchronization</span>
                    </div>
                    <div className="check-item-v2">
                        <CheckCircle2 size={20} className="c-blue" />
                        <span>Multichannel Communication API</span>
                    </div>
                </div>
                <Link href="/contact" className="ab-text-cta">
                    Speak with our Leadership <ChevronRight size={18} />
                </Link>
            </div>
        </div>
    </section>
);

/* ══════════════════════════════════════════════════════
   3. WHY US – Competitive Intelligence
   ══════════════════════════════════════════════════════ */
export const WhyUs = () => (
    <section className="ab-section-v2 ab-bg-soft">
        <div className="ab-container ab-split-layout ab-reverse">
            <div className="ab-visual-wrap animate-fade-up">
                <div className="ab-momentum-visual">
                    <div className="momentum-main">
                        <img src="/customer.jpg" alt="Client Interaction" className="momentum-img" />
                        <div className="momentum-overlay-card glass">
                            <Target size={20} className="c-pink" />
                            <div>
                                <strong>Precision Engine</strong>
                                <span>99.9% Data Integrity</span>
                            </div>
                        </div>
                    </div>
                    <div className="momentum-secondary glass-v2">
                        <TrendingUp size={24} className="c-blue" />
                        <h4>Global Growth</h4>
                        <p>Scaling agencies across 50+ countries.</p>
                    </div>
                </div>
            </div>

            <div className="ab-content-side animate-fade-up">
                <div className="ab-tag-v2 pink">The Competitive Edge</div>
                <h2 className="ab-title-v2">
                    Why Choose <br />
                    <span className="text-grad">Travel Fusion?</span>
                </h2>
                <p className="ab-body-v2">
                    The travel industry is built on trust and follow-ups. Our proprietary 
                    engagement modules ensure you stay top-of-mind for every traveler, 
                    transforming casual inquiries into loyal customers.
                </p>
                
                <div className="ab-momentum-cards">
                    <div className="m-step-card">
                        <div className="m-step-num">01</div>
                        <div className="m-step-content">
                            <h4>Domain Mastery</h4>
                            <p>Decades of combined travel logistics and architectural expertise.</p>
                        </div>
                    </div>
                    <div className="m-step-card">
                        <div className="m-step-num">02</div>
                        <div className="m-step-content">
                            <h4>Enterprise Velocity</h4>
                            <p>Cloud-native architecture that grows with your booking volume.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

/* ══════════════════════════════════════════════════════
   4. OUR SERVICES – Strategic Solutions
   ══════════════════════════════════════════════════════ */
export const OurServices = () => {
    const services = [
        { 
            icon: <Monitor size={24} />, 
            title: 'Digital IT Strategy', 
            desc: 'Helping organizations navigate the digital landscape with high-impact technology choices.',
            accent: '#4f8ef7'
        },
        { 
            icon: <Code2 size={24} />, 
            title: 'Custom Engineering', 
            desc: 'Full-stack development tailored to tour operators and complex supplier logistics.',
            accent: '#c8327f'
        },
        { 
            icon: <Server size={24} />, 
            title: 'Secure Cloud Matrix', 
            desc: 'Industrial-grade cloud hosting with localized performance and global uptime.',
            accent: '#2e3191'
        },
    ];

    return (
        <section className="ab-section-v2 ab-white">
            <div className="ab-container">
                <div className="ab-head-centered animate-fade-up">
                    <div className="ab-tag-v2 centered">Strategic Pillars</div>
                    <h2 className="ab-title-v2">Solutions Built for <span className="text-grad">Modern Enterprises</span></h2>
                </div>
                
                <div className="ab-services-grid-v2">
                    {services.map((s, i) => (
                        <div key={i} className="ab-svc-card-v2 animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                            <div className="svc-icon-box" style={{ background: `${s.accent}15`, color: s.accent }}>
                                {s.icon}
                            </div>
                            <h3>{s.title}</h3>
                            <p>{s.desc}</p>
                            <Link href="/features" className="svc-learn">
                                Explore Capabilities <ChevronRight size={14} />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

/* ══════════════════════════════════════════════════════
   5. PHILOSOPHY – The Growth Soul
   ══════════════════════════════════════════════════════ */
export const Philosophy = () => (
    <section className="ab-section-v2 ab-dark-hub">
        <div className="ab-container ab-split-layout">
            <div className="ab-content-side animate-fade-up">
                <div className="ab-tag-v2 light">Brand Core</div>
                <h2 className="ab-title-v2 white">
                    The Travel Fusion <br />
                    <span className="text-grad">Growth Philosophy</span>
                </h2>
                <p className="ab-body-v2 muted">
                    Our approach is simple: Your travelers' happiness is our engine. 
                    We stay entrepreneurial, cultivating success through iterative innovation 
                    and a relentless focus on client ROI.
                </p>
                <div className="ab-metrics-row">
                    <div className="m-card glass">
                        <TrendingUp size={20} className="c-pink" />
                        <strong>10+</strong>
                        <span>Years Mastery</span>
                    </div>
                    <div className="m-card glass">
                        <Award size={20} className="c-blue" />
                        <strong>500+</strong>
                        <span>Global Ships</span>
                    </div>
                </div>
            </div>
            
            <div className="ab-visual-wrap animate-fade-up delay-1">
                <div className="ab-img-portal">
                    <img src="/aboutheo.jpg" alt="Global Philosophy" className="portal-img" />
                    <div className="portal-badge">
                        <Zap size={20} />
                        <span>Innovate Fast</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

/* ══════════════════════════════════════════════════════
   6. WHY CHOOSE – Velocity Proof
   ══════════════════════════════════════════════════════ */
export const WhyChooseUs = () => {
    const stats = [
        { icon: <Zap size={24} />, title: 'Hyper Customizable', desc: 'Workflows that adapt to your team, not the other way around.' },
        { icon: <HeartHandshake size={24} />, title: 'Executive Support', desc: 'Round-the-clock resolution centers for critical operations.' },
        { icon: <Globe2 size={24} />, title: 'Market Leader', desc: 'Recognized as the premier CRM for growing travel agencies.' },
        { icon: <Target size={24} />, title: 'Sales Velocity', desc: 'Advanced funnel modules that double conversion rates.' },
        { icon: <Monitor size={24} />, title: 'UI Excellence', desc: 'Zero-friction design that your sales team will actually love.' },
        { icon: <ShieldCheck size={24} />, title: 'Fixed Scaling', desc: 'Simple, transparent pricing with no hidden seat-based traps.' },
    ];

    return (
        <section className="ab-section-v2 ab-bg-soft">
            <div className="ab-container">
                <div className="ab-head-centered animate-fade-up">
                    <div className="ab-tag-v2 centered pink">Validation</div>
                    <h2 className="ab-title-v2">Why Industry Leaders <span className="text-grad">Choose Us</span></h2>
                </div>

                <div className="ab-velocity-grid">
                    {stats.map((s, i) => (
                        <div key={i} className="ab-velocity-card animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                            <div className="v-icon-wrap">{s.icon}</div>
                            <h4>{s.title}</h4>
                            <p>{s.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="ab-ultimate-cta animate-fade-up">
                    <div className="cta-v2-glass">
                        <div className="cta-v2-text">
                            <h3>Ready to scaling your travel business?</h3>
                            <p>Join 10,000+ businesses redefining growth.</p>
                        </div>
                        <Link href="/contact" className="ab-btn-v2 primary lg">
                            Get Started Now <ChevronRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

/* ══════════════════════════════════════════════════════
   7. TRUST CENTER – Logo Cloud
   ══════════════════════════════════════════════════════ */
export const LogoCloud = () => {
    const partners = [
        { name: 'Global Travel', icon: <Globe2 size={24} /> },
        { name: 'Sky High', icon: <Plane size={24} /> },
        { name: 'Voyager', icon: <Compass size={24} /> },
        { name: 'Tour Master', icon: <Users size={24} /> },
        { name: 'Destinations', icon: <Target size={24} /> },
    ];

    return (
        <div className="ab-logo-cloud">
            <div className="ab-container">
                <p className="logo-trust-text">Trusted by Industry Leaders Worldwide</p>
                <div className="logo-flex">
                    {partners.map((p, i) => (
                        <div key={i} className="partner-logo">
                            {p.icon}
                            <span>{p.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

/* ══════════════════════════════════════════════════════
   8. CORE VALUES – Strategic Foundation
   ══════════════════════════════════════════════════════ */
export const CoreValues = () => {
    const values = [
        { 
            title: 'Radical Transparency', 
            desc: 'No hidden layers. Just raw, actionable data and clear pricing structures built on trust.',
            icon: <ShieldCheck size={28} />
        },
        { 
            title: 'Dynamic Innovation', 
            desc: 'We ship production-ready updates weekly, keeping your agency at the cutting edge.',
            icon: <Zap size={28} />
        },
        { 
            title: 'Human-First Support', 
            desc: 'Our engineers are your partners. Real people, resolving real complexities, 24/7.',
            icon: <HeartHandshake size={28} />
        }
    ];

    return (
        <section className="ab-section-v2 ab-white">
            <div className="ab-container">
                <div className="ab-head-centered">
                    <div className="ab-tag-v2 centered">Strategic Foundation</div>
                    <h2 className="ab-title-v2">Our <span className="text-grad">Core Values</span></h2>
                </div>
                <div className="ab-values-hub">
                    {values.map((v, i) => (
                        <div key={i} className="val-card-v2 animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                            <div className="val-icon-v2">{v.icon}</div>
                            <h4>{v.title}</h4>
                            <p>{v.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

/* legacy compat */
export const MissionVision = () => null;
export const Timeline = () => null;
export const Team = () => null;
