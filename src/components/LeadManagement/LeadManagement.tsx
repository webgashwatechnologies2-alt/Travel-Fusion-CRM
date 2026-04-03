import Link from 'next/link';
import { Play, CheckCircle2, LayoutDashboard, Zap, Target, ArrowRight, Globe2, Compass, Plane } from 'lucide-react';
import './LeadManagement.css';

const LeadManagement = () => {
    return (
        <section className="lead-modern-polished">
            {/* Soft Ambient Background Globes */}
            <div className="lead-bg-blobs">
                <div className="blob-p" />
                <div className="blob-b" />
            </div>

            <div className="container relative-z">
                <div className="modern-lead-flex">
                    {/* Left: Visual Side with Floating Emblems */}
                    <div className="lead-visual-side">
                        <div className="lead-badge animate-fade-up">
                            <Target size={14} className="badge-icon" />
                            <span>Efficiency Driven Result</span>
                        </div>
                        
                        <h2 className="lead-headline animate-fade-up">
                            Convert Leads into <span className="text-grad">Booked Travelers</span> Faster
                        </h2>
                        
                        <p className="lead-subline animate-fade-up">
                            Eliminate the friction between lead capture and conversion. Experience the first CRM built specifically to handle complex travel itineraries with localized automation.
                        </p>

                        <div className="lead-showcase-window animate-fade-up delay-1">
                            {/* Decorative Floating Emblems */}
                            <div className="emblem emb-plane"><Plane size={16} /></div>
                            <div className="emblem emb-globe"><Globe2 size={16} /></div>
                            <div className="emblem emb-compass"><Compass size={16} /></div>

                            <div className="window-bar">
                                <div className="dots"><span /><span /><span /></div>
                                <div className="tab-indicator">Next-Gen CRM</div>
                            </div>
                            <div className="window-inner">
                                <img src="/leadsimage.png" alt="Lead Management Dashboard" className="showcase-img" />
                            </div>
                        </div>
                    </div>

                    {/* Right: Premium Glass Cards */}
                    <div className="lead-feature-side">
                        <div className="feature-stack-polished">
                            <div className="frosted-card animate-fade-up delay-1">
                                <div className="card-accent accent-pink" />
                                <div className="cap-icon-box pink">
                                    <Zap size={22} />
                                </div>
                                <div className="cap-text">
                                    <h3>Tailored for Travel Specialists</h3>
                                    <p>Proprietary workflows designed for tour operators to manage multi-city bookings and complex supplier payments.</p>
                                </div>
                            </div>

                            <div className="frosted-card animate-fade-up delay-2">
                                <div className="card-accent accent-blue" />
                                <div className="cap-icon-box blue">
                                    <LayoutDashboard size={22} />
                                </div>
                                <div className="cap-text">
                                    <h3>Omnichannel Automation</h3>
                                    <p>Smart nurture sequences that bridge WhatsApp, Email, and SMS based on real-time traveler behavior.</p>
                                </div>
                            </div>

                            <div className="frosted-card animate-fade-up delay-3">
                                <div className="card-accent accent-green" />
                                <div className="cap-icon-box green">
                                    <CheckCircle2 size={22} />
                                </div>
                                <div className="cap-text">
                                    <h3>Total Sales Visibility</h3>
                                    <p>Live leaderboards and conversion metrics that give you a birds-eye view of your agency's performance.</p>
                                </div>
                            </div>

                            <div className="lead-cta-block-polished animate-fade-up delay-3">
                                <Link href="/contact" className="modern-lead-btn-v2">
                                    Scale My Agency <ArrowRight size={18} />
                                </Link>
                                <div className="cta-trust">
                                    <span>No credit card required</span>
                                    <div className="dot-sep" />
                                    <span>Cancel anytime</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LeadManagement;
