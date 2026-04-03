import { Mail, Phone, MapPin, CheckCircle2, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section className="contact-v2" id="contact">
            <div className="container">
                <div className="contact-grid-v2">
                    {/* Left Side: Info */}
                    <div className="contact-info-v2 animate-fade-up">
                        <div className="info-header-v2">
                            <span className="info-subtitle-v2">Contact Us</span>
                            <h2 className="info-title-v2">Let's Discuss Your <span>Growth</span></h2>
                            <p className="info-text-v2">
                                Ready to transform your sales process? Join 10,000+ businesses using Travel Fusion CRM to automate and scale.
                            </p>
                        </div>

                        <div className="benefits-list-v2">
                            <div className="benefit-item-v2">
                                <CheckCircle2 size={20} className="check-icon-v2" />
                                <span>Personalized CRM Walkthrough</span>
                            </div>
                            <div className="benefit-item-v2">
                                <CheckCircle2 size={20} className="check-icon-v2" />
                                <span>Custom Integration Roadmap</span>
                            </div>
                            <div className="benefit-item-v2">
                                <CheckCircle2 size={20} className="check-icon-v2" />
                                <span>Flexible Pricing Options</span>
                            </div>
                        </div>

                        <div className="contact-details-v2">
                            {/* <div className="detail-card-v2">
                                <div className="detail-icon-v2"><MapPin size={24} /></div>
                                <div className="detail-info-v2">
                                    <h4>Our HQ</h4>
                                    <p>BhattaKufer, Shimla, Himachal Pradesh</p>
                                </div>
                            </div> */}
                            <div className="detail-card-v2">
                                <div className="detail-icon-v2"><Mail size={24} /></div>
                                <div className="detail-info-v2">
                                    <h4>Email Us</h4>
                                    <p>info@travelfusioncrm.com</p>
                                </div>
                            </div>
                            <div className="detail-card-v2">
                                <div className="detail-icon-v2"><Phone size={24} /></div>
                                <div className="detail-info-v2">
                                    <h4>Call Us</h4>
                                    <p>+91-88945-34219</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="contact-form-container-v2 animate-fade-up">
                        <form className="clean-form-v2">
                            <div className="form-group-v2">
                                <label>Full Name</label>
                                <input type="text" placeholder="Full Name" required />
                            </div>
                            <div className="form-group-v2">
                                <label>Work Email</label>
                                <input type="email" placeholder="Enter Your Email" required />
                            </div>
                            <div className="form-group-v2">
                                <label>What can we help you with?</label>
                                <select required>
                                    <option value="">Select an option</option>
                                    <option value="demo">Request a Demo</option>
                                    <option value="pricing">Get a Quote</option>
                                    <option value="support">Technical Support</option>
                                </select>
                            </div>
                            <div className="form-group-v2">
                                <label>Message</label>
                                <textarea placeholder="Tell us about your business needs..." rows={5} required></textarea>
                            </div>
                            <button type="submit" className="submit-btn-v2">
                                Send Message <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
