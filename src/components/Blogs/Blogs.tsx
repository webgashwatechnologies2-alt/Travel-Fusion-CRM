import Link from 'next/link';
import { Clock, ArrowRight, User, Zap, TrendingUp, Target } from 'lucide-react';
import './Blogs.css';

const Blogs = () => {
    const posts = [
        {
            category: "Sales Strategy",
            icon: <Target size={14} />,
            title: "How CRM Helps You Close More Deals Faster",
            author: "Rahul Sharma",
            readTime: "5 min read",
            image: "/lead-leadership-management.jpg",
            accent: "pink"
        },
        {
            category: "Automation",
            icon: <Zap size={14} />,
            title: "5 Ways to Automate Follow-Ups Using CRM",
            author: "Sara Khan",
            readTime: "4 min read",
            image: "/modern-automation.jpg",
            accent: "blue"
        },
        {
            category: "Business Growth",
            icon: <TrendingUp size={14} />,
            title: "Data Management: The Key to Business Scale",
            author: "Alex Vikas",
            readTime: "6 min read",
            image: "/Itinerary-&-Quotation.jpg",
            accent: "green"
        }
    ];

    return (
        <section className="blogs-modern-section" id="blogs">
            <div className="container">
                <div className="blogs-header animate-fade-up">
                    <div className="blogs-badge">
                        <span className="dot-pulse" />
                        Latest Industry Insights
                    </div>
                    <h2 className="blogs-headline">
                        Resources for <span className="text-grad">Hyper-Growth</span>
                    </h2>
                    <p className="blogs-subline text-slate-600">
                        Stay ahead of the curve with expert strategies on CRM automation, travel logistics, and global sales.
                    </p>
                </div>

                <div className="blogs-grid-polished">
                    {posts.map((post, index) => (
                        <div key={index} className="blog-card-v2 animate-fade-up" style={{ animationDelay: `${index * 0.15}s` }}>
                            <div className="blog-media-wrap">
                                <img src={post.image} alt={post.title} className="blog-img-main" />
                                <div className={`blog-category-tag ${post.accent}`}>
                                    {post.icon}
                                    <span>{post.category}</span>
                                </div>
                            </div>
                            
                            <div className="blog-content-polished">
                                <div className="blog-author-row">
                                    <div className="author-box">
                                        <div className="author-avatar-mini" />
                                        <span>{post.author}</span>
                                    </div>
                                    <div className="read-time">
                                        <Clock size={12} />
                                        <span>{post.readTime}</span>
                                    </div>
                                </div>
                                
                                <h3 className="blog-title-polished">{post.title}</h3>
                                
                                <div className="blog-footer-polished">
                                    <Link href="/blogs" className="read-more-btn-v2">
                                        Read Article <ArrowRight size={16} />
                                    </Link>
                                    <div className="hover-accent-line" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="blogs-cta-bottom animate-fade-up">
                    <Link href="/blogs" className="view-all-resources">
                        Explore Full Resource Library <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Blogs;
