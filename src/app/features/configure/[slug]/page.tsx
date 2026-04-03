export async function generateStaticParams() {
  return [
    { slug: "lead-acquisition" },
    { slug: "data-portability" },
    { slug: "priority-followups" },
    { slug: "revenue-management" },
    { slug: "package-engineering" },
    { slug: "vendor-ecosystem" },
    { slug: "global-destinations" },
    { slug: "omnichannel-bridge" },
    { slug: "journey-itineraries" },
    { slug: "experience-curation" },
    { slug: "logistical-transfers" },
    { slug: "strategic-suppliers" },
    { slug: "brand-templates" },
  ];
}
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import {
    Users, FileDown, Clock, CreditCard, Map as MapIcon,
    ListTodo, Hotel, Compass, Bus, Handshake, Globe,
    Mail, MessageCircle, Send, BarChart4, FileText,
    PieChart, ArrowLeft, Settings, ShieldCheck, Zap, Activity
} from 'lucide-react';

import Link from 'next/link';
import '@/app/features/features.css';

const featureDetails: Record<string, any> = {
    'lead-acquisition': {
        name: 'Lead Acquisition',
        Icon: Users,
        longDesc: 'Our Lead Acquisition module is engineered for high-velocity sales environments. It provides deep visibility into your pipeline, allowing you to track every interaction from first touch to conversion.',
        capabilities: ['Automated Lead Scoring', 'Multi-channel Source Tracking', 'Team Performance Dashboards', 'AI-Powered Forecasts'],
        metrics: { uptime: '99.99%', latency: '< 50ms', processed: '1.2M+ leads' }
    },
    'data-portability': {
        name: 'Data Portability',
        Icon: FileDown,
        longDesc: 'Never be locked in. Our Data Portability suite ensures your customer data remains agile, with seamless import/export capabilities and automated reconciliation.',
        capabilities: ['Bi-directional CSV Sync', 'Excel Automation', 'Legacy Database Migration', 'Global Format Support'],
        metrics: { speed: '10GB/min', accuracy: '100%', integrity: 'Verified' }
    },
    'priority-followups': {
        name: 'Priority Followups',
        Icon: Clock,
        longDesc: 'Timing is everything in sales. This module uses intelligent scheduling logic to ensure your team reaches out at the exact moment a lead is most likely to convert.',
        capabilities: ['Smart Notification Engine', 'Calendar Integration', 'Time-zone Aware Alerts', 'Follow-up Sequences'],
        metrics: { conversion: '+40%', response: '-60% time', joy: 'High' }
    },
    'revenue-management': {
        name: 'Revenue Management',
        Icon: CreditCard,
        longDesc: 'Full financial oversight within your CRM. Track invoices, payments, and revenue lifecycles without leaving the platform.',
        capabilities: ['Automated Invoicing', 'Payment Gateway Integration', 'Revenue Recognition', 'Financial Reporting'],
        metrics: { secured: '$500M+', tax: 'Auto-calculated', audit: 'Ready' }
    },
    'package-engineering': {
        name: 'Package Engineering',
        Icon: MapIcon,
        longDesc: 'Design complex travel packages with architectural precision. Manage multi-day itineraries, pricing tiers, and vendor allocations effortlessly.',
        capabilities: ['Dynamic Pricing Engine', 'Inventory Locking', 'Route Optimization', 'B2B/B2C Tiers'],
        metrics: { variations: 'Unlimited', build: '2min avg', complexity: 'Handled' }
    },
    'vendor-ecosystem': {
        name: 'Vendor Ecosystem',
        Icon: Hotel,
        longDesc: 'Centralize your global supplier network. Manage hotel allotments, transport contracts, and activity providers in a unified architectural core.',
        capabilities: ['Allotment Management', 'Contract Versioning', 'Payout Automation', 'Supplier Portal'],
        metrics: { vendors: '15K+', latency: '12ms', reliability: '99.9%' }
    },
    'global-destinations': {
        name: 'Global Destinations',
        Icon: Globe,
        longDesc: 'Expand your reach across borders. Handle multi-currency, multi-language, and regional compliance for a truly global travel operation.',
        capabilities: ['Multi-currency Core', 'Regional Compliance', 'Localization Engine', 'Tax Automation'],
        metrics: { countries: '190+', currencies: '45+', scale: 'Global' }
    },
    'omnichannel-bridge': {
        name: 'Omnichannel Bridge',
        Icon: MessageCircle,
        longDesc: 'Unify client communications across WhatsApp, Email, and SMS. Our bridge ensures every message is captured and logged within the lead lifecycle.',
        capabilities: ['WhatsApp Direct Sync', 'Email Threading', 'SMS Blast Engine', 'Agent Handover'],
        metrics: { messages: '1M/day', delivery: '99.9%', latency: '< 1s' }
    },
    'journey-itineraries': {
        name: 'Journey Itineraries',
        Icon: ListTodo,
        longDesc: 'Visualize the traveler journey with granular precision. Create beautiful, shareable itineraries that excite customers and streamline logistics.',
        capabilities: ['Real-time Updates', 'PDF Generation', 'Mobile View Optimization', 'Client Collaboration'],
        metrics: { satisfaction: '98%', creation: '5min', mobile: '100%' }
    },
    'experience-curation': {
        name: 'Experience Curation',
        Icon: Compass,
        longDesc: 'Deliver unforgettable adventures. Our curation engine allows you to hand-pick and optimize activities with dynamic rate management and availability tracking.',
        capabilities: ['Real-time Availability', 'Dynamic Markup Engine', 'Multi-supplier Sourcing', 'Activity Bundling'],
        metrics: { packages: '50K+', margin: '+15%', speed: 'Instant' }
    },
    'logistical-transfers': {
        name: 'Logistical Transfers',
        Icon: Bus,
        longDesc: 'Master the complex logic of ground transport. Coordinate airport pickups, inter-city transfers, and private chauffeurs with deep-level route integration.',
        capabilities: ['Fleet Management', 'Driver Dispatch Sync', 'Real-time GPS Tracking', 'Route Optimization'],
        metrics: { routes: '100K+', delay: '< 2min', coverage: 'Global' }
    },
    'strategic-suppliers': {
        name: 'Strategic Suppliers',
        Icon: Handshake,
        longDesc: 'Build stronger partnerships. This module manages your B2B supplier relationships, tracking performance benchmarks and strategic contract renewals.',
        capabilities: ['SLA Monitoring', 'Performance Rating', 'Renewal Alerts', 'Conflict Resolution'],
        metrics: { vendors: '2.5K', quality: '98%', loyalty: 'High' }
    },
    'brand-templates': {
        name: 'Brand Templates',
        Icon: Mail,
        longDesc: 'Maintain identity at scale. Create high-conversion email and document templates that stay consistent across your entire global sales force.',
        capabilities: ['Visual Template Builder', 'Brand Asset Library', 'A/B Testing Content', 'Merge Field Logic'],
        metrics: { templates: '200+', conversion: '+25%', consistency: '100%' }
    }
};

export default function FeatureConfigPage({ params }: { params: { slug: string } }) {
    const { slug } = params;
    const feature = featureDetails[slug] || {
        name: 'Advanced Module',
        Icon: Settings,
        longDesc: 'This enterprise core module provides advanced systemic controls for your CRM architecture. Detailed documentation and configuration settings are available below.',
        capabilities: ['Core Integration', 'API Access', 'Permission Controls', 'Cloud Synchronization'],
        metrics: { status: 'Optimal', tier: 'Enterprise', safety: 'Military Grade' }
    };

    const Icon = feature.Icon;

    return (
        <>
            <Navbar />
            <main className="feature-detail-page">
                {/* Profile Hero Banner */}
                <section
                    className="feature-inner-hero"
                    style={{
                        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.7)), url('/fhero.jpg')`,
                        height: '350px',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundAttachment: 'fixed',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        textAlign: 'center',
                        paddingTop: '100px'
                    }}
                >
                    <div className="container">
                        <div className="inner-hero-content animate-fade-up">
                            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', opacity: 0.8, marginBottom: '1rem', display: 'block' }}>Module Specification</span>
                            <h1 style={{ fontSize: '3.5rem', fontWeight: 900, marginBottom: '0', letterSpacing: '-0.04em' }}>
                                {feature.name}
                            </h1>
                        </div>
                    </div>
                </section>

                <div className="container" style={{ paddingTop: '50px' }}>
                    <Link href="/features" className="back-link" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#2e3191', fontWeight: 700, marginBottom: '50px', textDecoration: 'none' }}>
                        <ArrowLeft size={18} /> BACK TO ARCHITECTURE
                    </Link>

                    <div className="detail-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '60px', alignItems: 'start' }}>
                        {/* Left Side: Visual & Identity */}
                        <div className="detail-visual-side animate-fade-left">
                            <div className="detail-icon-box">
                                <Icon size={64} />
                            </div>
                            <div className="detail-badge" style={{ display: 'inline-block', padding: '6px 16px', background: '#eef2ff', color: '#2e3191', borderRadius: '100px', fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '20px' }}>
                                SYSTEM MODULE V2.4
                            </div>
                            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0f172a', lineHeight: 1.1, marginBottom: '20px', letterSpacing: '-0.04em' }}>
                                Deep Dive: {feature.name}
                            </h2>
                            <p style={{ fontSize: '1.2rem', color: '#64748b', lineHeight: 1.6, fontWeight: 500 }}>
                                {feature.longDesc}
                            </p>
                        </div>

                        {/* Right Side: Capabilities & Stats */}
                        <div className="detail-config-side animate-fade-right">
                            <div className="config-card" style={{ background: 'white', padding: '50px', borderRadius: '40px', border: '1px solid #f1f5f9', boxShadow: '0 40px 100px -20px rgba(0,0,0,0.05)' }}>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <ShieldCheck style={{ color: '#2e3191' }} /> System Capabilities
                                </h3>
                                <div className="capabilities-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '50px' }}>
                                    {feature.capabilities.map((cap: string, i: number) => (
                                        <div key={i} className="capability-item" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '16px', background: '#f8fafc', borderRadius: '16px', fontWeight: 700, color: '#1e293b', fontSize: '0.9rem' }}>
                                            <Zap size={16} fill="#2e3191" color="#2e3191" /> {cap}
                                        </div>
                                    ))}
                                </div>

                                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <Activity style={{ color: '#2e3191' }} /> Performance Metrics
                                </h3>
                                <div className="metrics-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                                    {Object.entries(feature.metrics).map(([key, val]: [string, any], i) => (
                                        <div key={i} className="metric-card" style={{ textAlign: 'center', padding: '20px', background: '#ffffff', border: '1px solid #f1f5f9', borderRadius: '24px' }}>
                                            <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: 900, color: '#0f172a' }}>{val}</span>
                                            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>{key}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
