'use client';
import Link from 'next/link';
import { Check } from 'lucide-react';
import './Pricing.css';

const Pricing = () => {
    const plans = [
        {
            name: 'Starter Plan',
            price: 'Coming Soon',
            description: 'Perfect for small travel agents getting started with CRM.',
            features: ['Lead Management', 'Basic Follow-ups', 'Itinerary Builder', 'Quotation Generator'],
            btnText: 'Get Started',
            theme: 'light'
        },
        {
            name: 'Professional Plan',
            price: 'Coming Soon',
            description: 'For growing travel agencies that want automation.',
            features: ['Everything in Starter', 'WhatsApp Integration', 'Email Campaigns', 'Payment Tracking', 'Reports & Analytics'],
            popular: true,
            btnText: 'Start Free Trial',
            theme: 'dark'
        },
        {
            name: 'Enterprise Plan',
            price: 'Coming Soon',
            description: 'Advanced CRM for large travel companies.',
            features: ['Everything in Professional', 'Marketing Automation', 'Custom Roles & Permissions', 'API Access', 'White Label CRM', 'Priority Support'],
            btnText: 'Contact Sales',
            theme: 'light'
        },
    ];

    return (
        <section className="pricing-v4" id="pricing">
            <div className="container">
                {/* Clean, Surgical Header (No Hero) */}
                <div className="pricing-head-v4 animate-fade-up">
                    <span className="p-badge-v4">Pricing Plans</span>
                    <h2>Simple, Transparent Pricing</h2>
                    <p>Choose the perfect plan to scale your travel business.</p>
                </div>

                <div className="pricing-grid-v4">
                    {plans.map((plan, index) => (
                        <div key={index} className={`pricing-card-v4 ${plan.theme} animate-fade-up`} style={{ animationDelay: `${index * 0.1}s` }}>
                            {plan.popular && <div className="pop-badge-v4">Most Popular</div>}

                            <div className="card-top-v4">
                                <h3 className="plan-title-v4">{plan.name}</h3>
                                <div className="price-box-v4">
                                    <span className="p-curr">₹</span>
                                    <span className="p-amt">{plan.price}</span>
                                </div>
                                <p className="plan-lead-v4">{plan.description}</p>
                            </div>

                            <div className="card-middle-v4">
                                <div className="feat-group-title">Features included:</div>
                                <ul className="feat-list-v4">
                                    {plan.features.map((f, i) => (
                                        <li key={i}>
                                            <div className="feat-check">
                                                <Check size={14} strokeWidth={3} />
                                            </div>
                                            <span>{f}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="card-action-v4">
                                <Link href="/contact" className={`p-btn-v4 ${plan.theme === 'dark' ? 'primary' : 'outline'}`}>
                                    {plan.btnText}
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
