import { Link } from 'react-router-dom';
import { 
  Calendar, Building2, MessageCircle, FileText, 
  Users, ArrowRight, CheckCircle, Star, Zap,
  Globe, Shield, Clock
} from 'lucide-react';
import './Landing.css';

const Landing = () => {
  const features = [
    {
      icon: Building2,
      title: 'Virtual Company Booths',
      desc: 'Explore interactive booths from top companies, view open positions, and learn about company culture.'
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      desc: 'Connect directly with recruiters through real-time chat. Ask questions and get instant responses.'
    },
    {
      icon: FileText,
      title: 'Easy Applications',
      desc: 'Submit your resume and apply to positions with one click. Track all your applications in one place.'
    },
    {
      icon: Calendar,
      title: 'Event Scheduling',
      desc: 'Register for career fairs, attend live sessions, and never miss important events.'
    }
  ];

  const stats = [
    { number: '50+', label: 'Career Fairs Hosted' },
    { number: '500+', label: 'Partner Companies' },
    { number: '25K+', label: 'Students Connected' },
    { number: '10K+', label: 'Jobs Filled' }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Software Engineer at Google',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      text: 'CareerNexus helped me land my dream job! The virtual career fair was seamless and I connected with amazing companies.'
    },
    {
      name: 'Michael Rodriguez',
      role: 'Product Manager at Meta',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
      text: 'The chat feature is game-changing. I was able to talk to recruiters in real-time and get my questions answered instantly.'
    },
    {
      name: 'Emily Watson',
      role: 'Data Scientist at Netflix',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
      text: 'Found multiple opportunities through the platform. The resume submission process was so easy!'
    }
  ];

  return (
    <div className="landing">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient"></div>
          <div className="hero-pattern"></div>
        </div>
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <Zap size={14} />
              <span>Virtual Career Fairs Reimagined</span>
            </div>
            <h1 className="hero-title">
              Connect with Your
              <span className="gradient-text"> Dream Career </span>
              From Anywhere
            </h1>
            <p className="hero-desc">
              Experience the future of career networking. Join virtual career fairs, 
              explore company booths, and chat with recruiters – all in one platform.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-lg">
                Get Started Free
                <ArrowRight size={20} />
              </Link>
              <Link to="/fairs" className="btn btn-secondary btn-lg">
                Browse Career Fairs
              </Link>
            </div>
            <div className="hero-stats">
              {stats.map((stat, index) => (
                <div key={index} className="hero-stat">
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card card-1">
              <div className="card-icon"><Building2 size={24} /></div>
              <div className="card-content">
                <h4>TechCorp Solutions</h4>
                <p>12 Open Positions</p>
              </div>
            </div>
            <div className="hero-card card-2">
              <div className="card-icon chat"><MessageCircle size={24} /></div>
              <div className="card-content">
                <h4>New Message</h4>
                <p>Global Finance Bank</p>
              </div>
            </div>
            <div className="hero-card card-3">
              <div className="card-icon success"><CheckCircle size={24} /></div>
              <div className="card-content">
                <h4>Application Sent!</h4>
                <p>Data Scientist Position</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>Everything You Need to Land Your Dream Job</h2>
            <p>Powerful features designed to help students and job seekers connect with top employers</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="feature-icon">
                  <feature.icon size={28} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Get started in three simple steps</p>
          </div>
          <div className="steps">
            <div className="step">
              <div className="step-number">01</div>
              <h3>Create Your Profile</h3>
              <p>Sign up and build your professional profile. Upload your resume to get started.</p>
            </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-number">02</div>
              <h3>Explore Career Fairs</h3>
              <p>Browse upcoming virtual career fairs and register for events that interest you.</p>
            </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-number">03</div>
              <h3>Connect & Apply</h3>
              <p>Visit company booths, chat with recruiters, and submit applications instantly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2>Success Stories</h2>
            <p>Hear from students who found their dream jobs through CareerNexus</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#F59E0B" color="#F59E0B" />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <img src={testimonial.avatar} alt={testimonial.name} />
                  <div>
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-item">
              <Globe size={32} />
              <h4>Global Reach</h4>
              <p>Connect with companies worldwide from anywhere</p>
            </div>
            <div className="trust-item">
              <Shield size={32} />
              <h4>Secure Platform</h4>
              <p>Your data is protected with enterprise-grade security</p>
            </div>
            <div className="trust-item">
              <Clock size={32} />
              <h4>24/7 Access</h4>
              <p>Browse opportunities anytime, anywhere</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Kickstart Your Career?</h2>
            <p>Join thousands of students who have found their dream jobs through CareerNexus</p>
            <Link to="/register" className="btn btn-primary btn-lg">
              Get Started Now
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
