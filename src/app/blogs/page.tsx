'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import { Calendar, ArrowRight, Search, Clock, Mic, Share2, TrendingUp, BookOpen, User, ChevronRight } from 'lucide-react';
import './blogs.css';
import Link from 'next/link';

const BlogsPage = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    const filters = ['All', 'Strategy', 'Innovation', 'Automation', 'Remote Work', 'Sales'];

    const featuredPost = {
        title: 'The Future of Sales: How AI is Revolutionizing Modern CRM Infrastructure',
        date: 'Feb 24, 2026',
        author: 'Rahul Sharma',
        category: 'Innovation',
        readTime: '8 min read',
        image: '/fullsectionn.jpg',
        desc: 'Artificial intelligence is no longer a buzzword. From predictive lead scoring to automated sentiment analysis, explore how AI is reshaping the entire customer lifecycle with statistical precision.'
    };

    const blogs = [
        { title: 'Boosting Lead Conversion Rates Through Data Mastery', category: 'Strategy', date: 'Feb 20, 2026', readTime: '5 min read', image: '/abtimg.png' },
        { title: 'Managing Global Remote Teams in Gashwa Networks', category: 'Remote Work', date: 'Feb 15, 2026', readTime: '6 min read', image: '/flnew.png' },
        { title: 'Top 5 Workflow Automations for 2026 Operational Speed', category: 'Automation', date: 'Feb 10, 2026', readTime: '4 min read', image: '/leadsimage.png' },
        { title: 'Why Data Integrity is Your Most Valuable Business Asset', category: 'Innovation', date: 'Feb 05, 2026', readTime: '7 min read', image: '/db.png' },
        { title: 'Mastering the Art of Digital Prospecting for Agencies', category: 'Sales', date: 'Jan 30, 2026', readTime: '5 min read', image: '/iteneraryimage.png' },
        { title: 'The Psychology of Customer Retention in Travel SaaS', category: 'Strategy', date: 'Jan 25, 2026', readTime: '9 min read', image: '/abtimg.png' },
    ];

    const filteredBlogs = activeFilter === 'All' ? blogs : blogs.filter(b => b.category === activeFilter);

    return (
        <div className="blogs-page-v3">
            <Navbar />

            <main>
                {/* ══════════════════════════════
                    INSIGHTS COMMAND HERO
                ══════════════════════════════ */}
                <section className="blogs-cinematic-hero">
                    <div className="blogs-glow-layer">
                        <div className="b-glow g-1" />
                        <div className="b-glow g-2" />
                    </div>
                    
                    <div className="container-narrow blogs-hero-content">
                        <div className="blogs-breadcrumb animate-fade-up">
                            <span className="dot-pulse" />
                            <span>Travel Fusion Intelligence Hub</span>
                        </div>
                        <h1 className="animate-fade-up">
                            Insights for the <br />
                            <span className="text-grad">Next Era</span> of Business
                        </h1>
                        <p className="blogs-hero-lead animate-fade-up delay-1">
                            Stay ahead of the curve with architectural deep dives into CRM, 
                            sales automation, and the global future of work.
                        </p>

                        <div className="blogs-search-hub animate-fade-up delay-2">
                            <div className="search-box-v3 glass">
                                <Search size={20} className="search-icon" />
                                <input type="text" placeholder="Search operational insights..." />
                            </div>
                            <div className="filter-nav-v3">
                                {filters.map(f => (
                                    <button
                                        key={f}
                                        className={`filter-btn ${activeFilter === f ? 'active' : ''}`}
                                        onClick={() => setActiveFilter(f)}
                                    >
                                        {f}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="blogs-archive-section">
                    <div className="container">
                        
                        {/* ══════════════════════════════
                            FEATURED SPOTLIGHT
                        ══════════════════════════════ */}
                        {activeFilter === 'All' && (
                            <div className="blogs-spotlight-v3 animate-fade-up">
                                <div className="spotlight-card glass-v2">
                                    <div className="spotlight-visual">
                                        <img src={featuredPost.image} alt={featuredPost.title} />
                                        <div className="spot-tag glass">{featuredPost.category}</div>
                                    </div>
                                    <div className="spotlight-content">
                                        <div className="spot-meta">
                                            <span><Clock size={16} /> {featuredPost.readTime}</span>
                                            <span><TrendingUp size={16} /> Priority Insight</span>
                                        </div>
                                        <h2>{featuredPost.title}</h2>
                                        <p>{featuredPost.desc}</p>
                                        <div className="spot-footer">
                                            <div className="spot-author">
                                                <div className="author-circle glass-v2"><User size={20} /></div>
                                                <div className="author-info">
                                                    <strong>{featuredPost.author}</strong>
                                                    <span>Principal Consultant</span>
                                                </div>
                                            </div>
                                            <Link href="/contact" className="read-spot-btn">
                                                Full Case Study <ArrowRight size={18} />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ══════════════════════════════
                            KNOWLEDGE ARCHIVE GRID
                        ══════════════════════════════ */}
                        <div className="blogs-grid-header animate-fade-up">
                            <div className="h-left">
                                <BookOpen size={20} className="c-pink" />
                                <h3>{activeFilter === 'All' ? 'Latest Perspectives' : `${activeFilter} Reports`}</h3>
                            </div>
                            <div className="h-divider" />
                        </div>

                        <div className="blogs-archive-grid">
                            {filteredBlogs.map((blog, index) => (
                                <div 
                                    key={index} 
                                    className="insight-tile animate-fade-up" 
                                    style={{ animationDelay: `${(index + 1) * 80}ms` }}
                                >
                                    <div className="tile-visual">
                                        <img src={blog.image} alt={blog.title} />
                                        <div className="tile-category">{blog.category}</div>
                                    </div>
                                    <div className="tile-body">
                                        <div className="tile-meta">
                                            <Clock size={14} /> {blog.readTime}
                                        </div>
                                        <h4>{blog.title}</h4>
                                        <Link href="/contact" className="tile-link">
                                            View Insight <ChevronRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default BlogsPage;
