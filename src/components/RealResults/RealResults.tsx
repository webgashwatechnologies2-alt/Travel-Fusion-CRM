import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import './RealResults.css';

const RealResults = () => {
    const cases = [
        {
            category: "RETAIL & E-COMMERCE",
            title: "Lead Management",
            description: "Captured leads from website, WhatsApp, and Facebook in one dashboard and assigned them instantly to sales agents.",
            image: "/leadsimage.png",
            highlights: ["Instant Distribution", "Unified Dashboard", "Social Media Integration"]
        },
        {
            category: "FINANCIAL SERVICES",
            title: "Follow-up Automation",
            description: "Automated reminders, email sequences, and WhatsApp follow-ups helped convert hot leads without manual tracking.",
            image: "/modern-automation.jpg",
            highlights: ["Smart Nurture", "24/7 Availability", "Increased Conversions"]
        },
        {
            category: "MANUFACTURING",
            title: "Itinerary & Quotation",
            description: "Built day-wise itineraries and sent professional quotations directly from CRM, reducing turnaround time.",
            image: "/iteneraryimage.png",
            highlights: ["120s Quotation", "Digital Itineraries", "SLA Fulfillment"]
        },
        {
            category: "LOGISTICS",
            title: "Payments & Reports",
            description: "Managed advance payments, pending balances, and generated real-time sales reports from one system.",
            image: "/atnew.jpg",
            highlights: ["End-to-end Ledger", "Real-time Audits", "Pending Balance Alerts"]
        }
    ];

    return (
        <section className="results-alternate-showcase">
            <div className="container">
                <div className="showcase-head animate-fade-up">
                    <span className="sc-subtitle">Impact Assessment</span>
                    <h2 className="sc-title">
                        Real Results From <span className="text-grad">Our Global Users</span>
                    </h2>
                    <p className="sc-desc">
                        Explore how industry leaders are leveraging Travel Fusion CRM to redefine their sales operations and customer lifecycle.
                    </p>
                </div>

                <div className="showcase-items-stack">
                    {cases.map((item, index) => (
                        <div key={index} className={`showcase-row animate-fade-up ${index % 2 !== 0 ? 'row-reverse' : ''}`}>
                            <div className="showcase-content">
                                <div className="sc-tag-row">
                                    <span className="sc-tag">{item.category}</span>
                                    <div className="sc-tag-line" />
                                </div>
                                <h3>{item.title}</h3>
                                <p className="sc-main-desc">{item.description}</p>
                                
                                <ul className="sc-highlights">
                                    {item.highlights.map((h, i) => (
                                        <li key={i}><CheckCircle2 size={16} className="h-check" /> {h}</li>
                                    ))}
                                </ul>

                                <Link href="/blogs" className="sc-action-btn">
                                    Case Details <ArrowRight size={16} />
                                </Link>
                            </div>

                            <div className="showcase-visual">
                                <div className="visual-browser-mockup">
                                    <div className="mockup-bar">
                                        <div className="m-dots"><span /><span /><span /></div>
                                        <div className="m-address">travel-fusion-crm.cloud/success-case</div>
                                    </div>
                                    <div className="m-content">
                                        <img src={item.image} alt={item.title} className="m-img" />
                                    </div>
                                </div>
                                <div className="visual-decoration-glow" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RealResults;
