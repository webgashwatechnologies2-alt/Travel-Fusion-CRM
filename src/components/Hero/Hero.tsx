import Link from 'next/link';
import { Play, CheckCircle2, BarChart, Bell, Users } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero-modern-v2">
            {/* Patterned Background */}
            <div
                className="hero-pattern-bg"
                style={{
                    backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.75), rgba(15, 23, 42, 0.65)), url('/heroimage.png')`
                }}
            >
            </div>

            <div className="container hero-content-v2">
                <div className="hero-header animate-fade-up">
                    <div className="welcome-badge">
                        Hello Everyone 👋
                    </div>
                    <h1>Boost Your Business Growth with Travel Fusion CRM</h1>
                    <p>
                        A comprehensive platform engineered to automate lead tracking, manage
                        customer relationships, and scale your revenue globally.
                    </p>

                        <div className="hero-actions">
                            <Link href="/contact" className="btn-get-started">Get Started</Link>
                            <Link href="/contact" className="btn-watch-demo">
                                <Play size={18} fill="currentColor" /> Watch Demo
                            </Link>
                        </div>
                </div>

                {/* Floating UI Showcase */}
                <div className="hero-showcase animate-fade-up delay-2">
                    {/* Sales Pipeline Card */}
                    <div className="showcase-card management-card">
                        <div className="hero-card-top">Sales Pipeline</div>
                        <div className="card-viz">
                            <div className="circular-progress-v2">
                                <div className="progress-value-v2">78%</div>
                            </div>
                        </div>
                        <div className="card-footer-text">Win Rate Target</div>
                    </div>

                    {/* Leads Captured Card */}
                    <div className="showcase-card employment-card">
                        <div className="hero-card-top">
                            <span>Leads Captured</span>
                            <BarChart size={14} className="viz-icon" />
                        </div>
                        <div className="checklist-v2">
                            <div className="check-row-v2">
                                <CheckCircle2 size={12} className="check-icon-v2" />
                                <span className="check-text-v2">Web Forms</span>
                            </div>
                            <div className="check-row-v2">
                                <CheckCircle2 size={12} className="check-icon-v2" />
                                <span className="check-text-v2">Email Sync</span>
                            </div>
                            <div className="check-row-v2">
                                <CheckCircle2 size={12} className="check-icon-v2" />
                                <span className="check-text-v2">Manual Entry</span>
                            </div>
                        </div>
                    </div>

                    {/* Testimonial Card */}
                    <div className="showcase-card testimonial-card">
                        <div className="profile-row-v2">
                            <div className="avatar-v2"></div>
                            <div className="profile-info-v2">
                                <div className="profile-name-v2">Pankaj Sharma</div>
                                <div className="profile-title-v2">Sales Director</div>
                            </div>
                        </div>
                        <p className="testimonial-quote-v2">"Travel Fusion transformed our entire sales cycle efficiency."</p>
                    </div>

                    {/* Campaign Performance Card */}
                    <div className="showcase-card job-ads-card">
                        <div className="hero-card-top">Campaigns</div>
                        <div className="ads-list-v2">
                            <div className="ad-row-v2">
                                <div className="status-dot online"></div>
                                <span className="ad-text-v2">Active: 12</span>
                                <Bell size={12} className="card-small-icon-v2" />
                            </div>
                            <div className="ad-row-v2">
                                <div className="status-dot paused"></div>
                                <span className="ad-text-v2">Paused: 4</span>
                            </div>
                            <div className="ad-row-v2">
                                <div className="status-dot pending"></div>
                                <span className="ad-text-v2">Pending: 2</span>
                            </div>
                        </div>
                    </div>

                    {/* Revenue Growth Card */}
                    <div className="showcase-card analytics-card">
                        <div className="hero-card-top">
                            <span>Revenue</span>
                        </div>
                        <div className="date-badge-v2">Monthly Growth</div>
                        <div className="chart-viz-v2">
                            <div className="chart-bars-v2">
                                <div className="c-bar h-40"></div>
                                <div className="c-bar h-60"></div>
                                <div className="c-bar h-50"></div>
                                <div className="c-bar h-80 highlight"></div>
                                <div className="c-bar h-70"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
