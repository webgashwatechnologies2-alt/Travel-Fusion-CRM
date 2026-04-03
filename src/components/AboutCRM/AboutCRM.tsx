import React from 'react';
import Link from 'next/link';
import { Shield, Zap, TrendingUp, Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import './AboutCRM.css';

const AboutCRM = () => {
  return (
    <section className="about-crm-fresh">
      <div className="container">
        <div className="crm-flex-layout">
          {/* Left Content */}
          <div className="crm-content-side">
            <div className="badge-wrapper">
              <span className="premium-badge">Next-Gen CRM Solution</span>
            </div>
            
            <h2 className="crm-main-headline">
              Elevate Your Travel Business with <span className="text-gradient">Intelligent Automation</span>
            </h2>
            
            <p className="crm-main-desc">
              Connect your entire ecosystem with our robust dashboard. Designed for travel professionals who demand precision, security, and scalability in their daily operations.
            </p>

            <div className="crm-feature-row">
              <div className="mini-feat">
                <CheckCircle2 size={18} className="feat-icon" />
                <span>Enterprise Security</span>
              </div>
              <div className="mini-feat">
                <CheckCircle2 size={18} className="feat-icon" />
                <span>Real-time Analytics</span>
              </div>
            </div>

            <Link href="/about" className="crm-action-btn">
              Explore Our Vision <ArrowRight size={18} />
            </Link>
          </div>

          {/* Right Visuals */}
          <div className="crm-visual-side">
            <div className="visual-container">
              <div className="dashboard-window">
                <div className="window-dots">
                  <span /> <span /> <span />
                </div>
                <img src="/db.png" alt="Travel Fusion CRM Dashboard" className="dashboard-img" />
              </div>

              {/* Floating Metrics */}
              <div className="floating-metric-card top-float">
                <div className="icon-circle pink">
                  <TrendingUp size={20} />
                </div>
                <div className="metric-info">
                  <span className="m-val">10K+</span>
                  <span className="m-lbl">Leads Managed</span>
                </div>
              </div>

              <div className="floating-metric-card bottom-float">
                <div className="icon-circle blue">
                  <Shield size={20} />
                </div>
                <div className="metric-info">
                  <span className="m-val">99.9%</span>
                  <span className="m-lbl">Uptime Secured</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stat Strip */}
        <div className="crm-stats-strip">
          <div className="stat-card-modern">
            <div className="stat-num-row">
              <h4>10</h4>
              <span className="plus">+</span>
            </div>
            <p>Years of industry excellence and innovation</p>
          </div>
          
          <div className="stat-card-modern active">
            <div className="stat-num-row">
              <h4>25K</h4>
              <span className="plus">+</span>
            </div>
            <p>Global agencies trusting our unified platform</p>
          </div>

          <div className="stat-card-modern">
            <div className="stat-num-row">
              <h4>5M</h4>
              <span className="m-mark">M</span>
            </div>
            <p>Customer relationships nurtured successfully</p>
          </div>
          
          <div className="stat-info-box">
            <Zap size={24} className="zap-icon" />
            <span>Built for the future of travel.</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCRM;