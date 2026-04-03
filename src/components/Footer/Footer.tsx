import Link from 'next/link';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                {/* Top CTA Banner */}
                <div className="footer-cta-banner">
                    <div className="cta-content">
                        <h2>Join 10,000+ Businesses <br />Growing with Our CRM</h2>
                    </div>
                        <div className="cta-form">
                        <div className="cta-input-group">
                            <span className="mail-icon">✉️</span>
                            <input type="email" placeholder="Enter your business email" />
                        </div>
                        <Link href="/contact" className="cta-btn" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            Get CRM Updates
                        </Link>
                    </div>
                </div>

                {/* Main Footer Content */}
                <div className="footer-main">
                    <div className="footer-column brand-col">
                        <div className="footer-logo">
                            Travel Fusion CRM
                        </div>
                        <p className="brand-desc">
                            Travel Fusion CRM helps businesses manage leads, automate sales processes, and strengthen customer relationships through a powerful, user-friendly, and scalable platform.
                        </p>
                        <div className="brand-contact">
                            <a href="tel:+918894534219" className="contact-link">📞 +91-88945-34219</a>
                            <a href="mailto:info@travelfusioncrm.com" className="contact-link">✉️ info@travelfusioncrm.com</a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <h4>Other Pages</h4>
                        <ul>
                            <li><Link href="/about">About CRM</Link></li>
                            <li><Link href="/features">Features</Link></li>
                            <li><Link href="/pricing">Pricing</Link></li>
                            <li><Link href="/blogs">Blogs</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Support</h4>
                        <ul>
                            <li><Link href="/contact">Help Center</Link></li>
                            <li><Link href="/contact">Privacy Policy</Link></li>
                            <li><Link href="/contact">Terms & Conditions</Link></li>
                            <li><Link href="/contact">Contact Support</Link></li>
                            <li><Link href="/contact">API Documentation</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column newsletter-col">
                        <p className="newsletter-info">
                            Travel Fusion CRM is a smart and scalable customer relationship management solution designed to help businesses efficiently manage leads, track sales pipelines, automate follow-ups, and enhance customer engagement.
                        </p>
                        <div className="newsletter-box">
                            <h4>Subscribe to our newsletter</h4>
                            <div className="newsletter-input-group">
                                <input type="email" placeholder="Your Email Address" />
                                <Link href="/contact" className="newsletter-btn" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    Get CRM Updates
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom">
                    <p className="copyright">
                        Copyright © 2026

                        Travel Fusion CRM. All Rights Reserved.
                    </p>
                    <img
                        src="/gashwa-logo.gif"
                        alt="Travel Fusion Logo"
                        style={{
                            height: "50px",
                            margin: "0 8px",
                            verticalAlign: "middle"
                        }}
                    />
                    <div className="social-links">
                        <a href="#" className="social-icon">𝕏</a>
                        <a href="#" className="social-icon">f</a>
                        <a href="#" className="social-icon">in</a>
                        <a href="#" className="social-icon">▶</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
