import Link from 'next/link';
import { 
    Users, 
    RefreshCcw, 
    ClipboardList, 
    CreditCard, 
    MessageSquare, 
    BarChart, 
    ArrowRight 
} from 'lucide-react';
import './SolutionsGrid.css';

const SolutionsGrid = () => {
    const solutions = [
        { 
            icon: <Users size={28} />, 
            title: 'Lead Management', 
            desc: 'Capture, assign, and track leads from multiple sources. Never miss a follow-up with automated reminders.' 
        },
        { 
            icon: <RefreshCcw size={28} />, 
            title: 'Follow-Ups Automation', 
            desc: 'Schedule calls, WhatsApp messages, and emails automatically based on lead stage and behavior.' 
        },
        { 
            icon: <ClipboardList size={28} />, 
            title: 'Itineraries & Packages', 
            desc: 'Create detailed day-wise itineraries, attach hotels, transfers, and activities in minutes.' 
        },
        { 
            icon: <CreditCard size={28} />, 
            title: 'Payments Tracking', 
            desc: 'Monitor advance, pending, and full payments with real-time booking value and margin insights.' 
        },
        { 
            icon: <MessageSquare size={28} />, 
            title: 'Multichannel Sync', 
            desc: 'Send quotes, confirmations, and follow-ups directly through integrated Email & WhatsApp.' 
        },
        { 
            icon: <BarChart size={28} />, 
            title: 'Reports & Analytics', 
            desc: 'Get deep insights on sales performance, team productivity, and conversion rates at a glance.' 
        },
    ];

    return (
        <section className="solutions-modern">
            <div className="container">
                <div className="modern-header">
                    <span className="modern-badge">Robust Platform Features</span>
                    <h2 className="modern-title">Next-Gen Solutions for <span className="gradient-accent">Travel Professionals</span></h2>
                    <p className="modern-desc">Empower your agency with the technology used by industry leaders worldwide.</p>
                </div>
                
                <div className="modern-grid">
                    {solutions.map((sol, index) => (
                        <div key={index} className="modern-card">
                            <div className="card-top">
                                <div className="icon-wrapper">{sol.icon}</div>
                                <div className="card-number">{String(index + 1).padStart(2, '0')}</div>
                            </div>
                            <div className="card-content">
                                <h3>{sol.title}</h3>
                                <p>{sol.desc}</p>
                            </div>
                            <Link href="/features" className="card-cta">
                                View Details <ArrowRight size={16} />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SolutionsGrid;
