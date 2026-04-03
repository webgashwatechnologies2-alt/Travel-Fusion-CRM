import Link from 'next/link';
import { ArrowRight, Globe, ShieldCheck, Zap } from 'lucide-react';
import './Banner.css';

const bannerBg = "/fl2.png"; // Reverting to the requested background image

const Banner = () => {
    return (
        <section className="ultimate-banner">
            <div className="banner-bg-container">
                <div className="banner-blur-overlay" />
                <img src={bannerBg} alt="CRM Dashboard Background" className="banner-bg-img" />
            </div>

            <div className="container relative-z">
                <div className="banner-floating-hub animate-fade-up">
                    <div className="hub-header">
                        <div className="hub-badge">
                            <Zap size={14} fill="#c8327f" stroke="#c8327f" />
                            <span>Empower Your Agency</span>
                        </div>
                    </div>

                    <div className="hub-main-content">
                        <h2 className="hub-title">
                            Start Your <span className="hub-gradient">Travel Tech Journey</span> with Us Today
                        </h2>
                        
                        <p className="hub-description">
                            Experience the power of precise automation, data-driven insights, and seamless multichannel communication—all in one place.
                        </p>

                        <div className="hub-action-row">
                            <Link href="/contact" className="hub-btn-primary">
                                Get Started <ArrowRight size={18} />
                            </Link>

                            <div className="hub-mini-stats">
                                <div className="mini-stat">
                                    <Globe size={16} />
                                    <span>25k Global Users</span>
                                </div>
                                <div className="mini-stat">
                                    <ShieldCheck size={16} />
                                    <span>99.9% Secure</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
