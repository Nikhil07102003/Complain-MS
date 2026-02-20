import React from 'react';
import { motion } from 'framer-motion';
import { 
  Ticket, 
  Users, 
  Zap, 
  ArrowRight, 
  Shield, 
  MessageSquare,
  Clock
} from 'lucide-react';
import { Link } from 'react-router-dom';
import './LandingPage.css'; // Import manual CSS

const LandingPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const features = [
    {
      icon: <Ticket size={24} color="#2563eb" />,
      title: "Smart Ticketing",
      description: "Automated ticket categorization and priority leveling for faster resolution."
    },
    {
      icon: <Users size={24} color="#4f46e5" />,
      title: "Team Collaboration",
      description: "Seamless coordination between agents and managers with internal comments."
    },
    {
      icon: <Zap size={24} color="#f59e0b" />,
      title: "Real-time Updates",
      description: "Live notifications and status tracking for both users and staff."
    },
    {
      icon: <Shield size={24} color="#10b981" />,
      title: "Enterprise Security",
      description: "Role-based access control and secure data handling with JWT."
    },
    {
      icon: <MessageSquare size={24} color="#8b5cf6" />,
      title: "Direct Feedback",
      description: "Integrated feedback loops to improve service quality continuously."
    },
    {
      icon: <Clock size={24} color="#f43f5e" />,
      title: "SLA Management",
      description: "Track and maintain service level agreements with ease."
    }
  ];

  return (
    <div className="landing-container">
      {/* Navbar */}
      <nav className="landing-navbar">
        <div className="navbar-content">
          <div className="logo-section">
            <div className="logo-icon">
              <Ticket size={24} color="white" />
            </div>
            <span className="logo-text">Ticketer<span className="logo-accent">Pro</span></span>
          </div>
          
          <div className="nav-links">
            <a href="#features" className="nav-link">Features</a>
            <a href="#how-it-works" className="nav-link">How it Works</a>
            <a href="#pricing" className="nav-link">Pricing</a>
          </div>

          <div className="nav-auth">
            <Link to="/login" className="btn-signin">Sign In</Link>
            <Link to="/signup" className="btn-getstarted">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-accent-1" />
        <div className="hero-bg-accent-2" />

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-content"
          style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}
        >
          <motion.div variants={itemVariants} className="hero-badge">
            <span className="badge-dot">
              <span className="badge-dot-animate"></span>
            </span>
            Next-Gen Support System
          </motion.div>

          <motion.h1 variants={itemVariants} className="hero-title">
            Manage support <br />
            <span className="text-gradient">without the chaos.</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-subtitle">
            Empower your support team with a modern ticketing system designed for speed, clarity, and delight. Built for teams that care about results.
          </motion.p>

          <motion.div variants={itemVariants} className="hero-actions">
            <Link to="/signup" className="btn-primary-lg">
              Start Your Free Trial
              <ArrowRight size={20} />
            </Link>
            <button className="btn-secondary-lg">
              Watch Demo
            </button>
          </motion.div>

          {/* Social Proof */}
          <motion.div variants={itemVariants} className="social-proof">
            <p className="social-title">Trusted by industry leaders</p>
            <div className="social-logos">
              <div className="logo-placeholder">TECHFLOW</div>
              <div className="logo-placeholder">NEXUS</div>
              <div className="logo-placeholder">CLOUDCORE</div>
              <div className="logo-placeholder">PRISM</div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="section-header">
          <h2 className="section-title">Everything you need to scale support</h2>
          <p className="section-subtitle">Powerful tools designed to help your team resolve issues faster and keep customers happy.</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cta Section */}
      <section className="cta-section">
        <div className="cta-banner">
          <div className="cta-bg-1" />
          <div className="cta-bg-2" />

          <h2 className="cta-title">Ready to transform your <br />customer experience?</h2>
          <p className="cta-subtitle">
            Join thousands of teams using TicketerPro to deliver world-class support. No hidden fees.
          </p>
          <div className="cta-buttons">
            <Link to="/signup" className="btn-cta-main">
              Start Free Trial
            </Link>
            <button className="btn-cta-sales">
              Speak to Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-logo">
            <Ticket size={24} color="#2563eb" />
            <span className="logo-text">Ticketer<span className="logo-accent">Pro</span></span>
          </div>
          
          <div className="footer-links">
            <a href="#" className="footer-link">Privacy</a>
            <a href="#" className="footer-link">Terms</a>
            <a href="#" className="footer-link">Contact</a>
          </div>

          <p className="footer-copy">
            &copy; {new Date().getFullYear()} TicketerPro Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
