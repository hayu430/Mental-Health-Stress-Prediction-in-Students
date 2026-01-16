import { Link } from 'react-router-dom';
import { Brain, Shield, Zap, Heart, ArrowRight, Activity, Moon, Footprints } from 'lucide-react';
import './Landing.css';

function Landing() {
  const features = [
    {
      icon: <Brain size={32} />,
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning models analyze multiple factors to provide accurate mental health insights.'
    },
    {
      icon: <Shield size={32} />,
      title: 'Private & Secure',
      description: 'Your data stays on your device. We prioritize your privacy and never store personal information.'
    },
    {
      icon: <Zap size={32} />,
      title: 'Instant Results',
      description: 'Get immediate feedback and personalized recommendations based on your assessment.'
    },
    {
      icon: <Heart size={32} />,
      title: 'Student-Focused',
      description: 'Designed specifically for students facing academic pressure and life challenges.'
    }
  ];

  const stats = [
    { value: '96%', label: 'Accuracy Rate' },
    { value: '10+', label: 'Health Factors' },
    { value: '5', label: 'ML Models' },
    { value: '24/7', label: 'Available' }
  ];

  const factors = [
    { icon: <Activity size={24} />, name: 'Stress Level', desc: 'Daily stress assessment' },
    { icon: <Moon size={24} />, name: 'Sleep Quality', desc: 'Hours of rest' },
    { icon: <Footprints size={24} />, name: 'Physical Activity', desc: 'Daily steps count' },
    { icon: <Brain size={24} />, name: 'Mood Tracking', desc: 'Emotional state' }
  ];

  return (
    <div className="landing">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-badge animate-fade-in-up">
            <span className="badge-dot"></span>
            AI-Powered Mental Health Assessment
          </div>
          
          <h1 className="hero-title animate-fade-in-up delay-100">
            Understanding Your
            <span className="gradient-text"> Mental Wellness</span>
            <br />Starts Here
          </h1>
          
          <p className="hero-subtitle animate-fade-in-up delay-200">
            Take control of your mental health journey. Our advanced AI analyzes key factors 
            like stress, sleep, and mood to provide personalized insights for students.
          </p>
          
          <div className="hero-actions animate-fade-in-up delay-300">
            <Link to="/predict" className="btn btn-primary">
              Start Assessment
              <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Learn More
            </Link>
          </div>

          <div className="hero-stats animate-fade-in-up delay-400">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual animate-scale-in delay-300">
          <div className="brain-container">
            <div className="brain-glow"></div>
            <div className="brain-icon">
              <Brain size={120} />
            </div>
            <div className="orbit orbit-1">
              <div className="orbit-dot"></div>
            </div>
            <div className="orbit orbit-2">
              <div className="orbit-dot"></div>
            </div>
            <div className="orbit orbit-3">
              <div className="orbit-dot"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Factors Section */}
      <section className="factors-section">
        <div className="section-container">
          <h2 className="section-title">What We Analyze</h2>
          <p className="section-subtitle">
            Our model considers multiple dimensions of your daily life
          </p>
          
          <div className="factors-grid">
            {factors.map((factor, index) => (
              <div key={index} className="factor-card">
                <div className="factor-icon">{factor.icon}</div>
                <h3>{factor.name}</h3>
                <p>{factor.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-container">
          <h2 className="section-title">Why Choose MindCheck?</h2>
          <p className="section-subtitle">
            Built with care for students who want to understand their mental wellness
          </p>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <div className="cta-content">
            <h2>Ready to Check Your Mental Wellness?</h2>
            <p>Take a quick 2-minute assessment and get personalized insights about your mental health status.</p>
            <Link to="/predict" className="btn btn-primary btn-large">
              Start Free Assessment
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">
              <div className="logo-icon">
                <Brain size={24} color="white" />
              </div>
              <span>MindCheck</span>
            </div>
            <p>AI-powered mental health assessment for students</p>
          </div>
          <div className="footer-note">
            <p>⚠️ This tool is for educational purposes only and is not a substitute for professional medical advice.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
