import { Link } from 'react-router-dom';
import { 
  Brain, 
  Heart, 
  Shield, 
  TrendingUp, 
  Users, 
  Sparkles,
  ArrowRight,
  CheckCircle,
  Activity,
  Moon,
  Footprints,
  Smile
} from 'lucide-react';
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
      description: 'Your data stays confidential. We prioritize your privacy with secure, anonymous assessments.'
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Actionable Insights',
      description: 'Get personalized recommendations based on your assessment results to improve wellbeing.'
    },
    {
      icon: <Heart size={32} />,
      title: 'Student-Focused',
      description: 'Designed specifically for students facing academic pressure and life transitions.'
    }
  ];

  const stats = [
    { value: '96%', label: 'Prediction Accuracy' },
    { value: '10+', label: 'Health Factors Analyzed' },
    { value: '5', label: 'ML Models Available' },
    { value: '24/7', label: 'Always Available' }
  ];

  const factors = [
    { icon: <Activity size={24} />, label: 'Stress Level' },
    { icon: <Brain size={24} />, label: 'Anxiety Score' },
    { icon: <Heart size={24} />, label: 'Depression Score' },
    { icon: <Moon size={24} />, label: 'Sleep Quality' },
    { icon: <Footprints size={24} />, label: 'Physical Activity' },
    { icon: <Smile size={24} />, label: 'Mood Patterns' }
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
            <Sparkles size={16} />
            <span>AI-Powered Mental Health Assessment</span>
          </div>
          
          <h1 className="hero-title animate-fade-in-up delay-100">
            Understanding Your
            <span className="gradient-text"> Mental Wellness</span>
            <br />Starts Here
          </h1>
          
          <p className="hero-subtitle animate-fade-in-up delay-200">
            Take control of your mental health journey. Our advanced AI analyzes 
            multiple factors to provide personalized insights and help you thrive 
            during your academic journey.
          </p>
          
          <div className="hero-actions animate-fade-in-up delay-300">
            <Link to="/predict" className="btn btn-primary">
              <span>Start Free Assessment</span>
              <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Learn More
            </Link>
          </div>

          <div className="hero-trust animate-fade-in-up delay-400">
            <div className="trust-item">
              <CheckCircle size={18} className="check-icon" />
              <span>No account required</span>
            </div>
            <div className="trust-item">
              <CheckCircle size={18} className="check-icon" />
              <span>Results in seconds</span>
            </div>
            <div className="trust-item">
              <CheckCircle size={18} className="check-icon" />
              <span>100% confidential</span>
            </div>
          </div>
        </div>

        <div className="hero-visual animate-scale-in delay-300">
          <div className="visual-card">
            <div className="visual-header">
              <div className="visual-dots">
                <span></span><span></span><span></span>
              </div>
              <span>Mental Health Analysis</span>
            </div>
            <div className="visual-content">
              <div className="analysis-ring">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" className="ring-bg" />
                  <circle cx="50" cy="50" r="45" className="ring-progress" />
                </svg>
                <div className="ring-center">
                  <Brain size={32} />
                  <span>Analyzing</span>
                </div>
              </div>
              <div className="analysis-factors">
                {factors.map((factor, index) => (
                  <div key={index} className="factor-item" style={{ animationDelay: `${index * 0.1}s` }}>
                    {factor.icon}
                    <span>{factor.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">
            Why Choose <span className="gradient-text">MindCare</span>?
          </h2>
          <p className="section-subtitle">
            Built with cutting-edge technology and designed with students in mind
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="how-section">
        <div className="section-header">
          <h2 className="section-title">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="section-subtitle">
            Get your mental health assessment in three simple steps
          </p>
        </div>

        <div className="steps-container">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Enter Your Information</h3>
            <p>Fill out a quick questionnaire about your lifestyle, sleep, stress levels, and daily habits.</p>
          </div>
          <div className="step-connector"></div>
          <div className="step-card">
            <div className="step-number">2</div>
            <h3>AI Analysis</h3>
            <p>Our machine learning model processes your data using multiple health indicators.</p>
          </div>
          <div className="step-connector"></div>
          <div className="step-card">
            <div className="step-number">3</div>
            <h3>Get Results</h3>
            <p>Receive instant insights about your mental health status with personalized recommendations.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <div className="cta-bg">
            <div className="cta-orb"></div>
          </div>
          <Users size={48} className="cta-icon" />
          <h2>Ready to Take the First Step?</h2>
          <p>Join thousands of students who have gained valuable insights into their mental wellness.</p>
          <Link to="/predict" className="btn btn-primary btn-large">
            <span>Start Your Assessment Now</span>
            <ArrowRight size={24} />
          </Link>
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
              <span>MindCare</span>
            </div>
            <p>Empowering students with AI-driven mental health insights.</p>
          </div>
          <div className="footer-links">
            <div className="footer-column">
              <h4>Quick Links</h4>
              <Link to="/">Home</Link>
              <Link to="/predict">Assessment</Link>
              <Link to="/about">About</Link>
            </div>
            <div className="footer-column">
              <h4>Resources</h4>
              <a href="#">Mental Health Tips</a>
              <a href="#">Student Support</a>
              <a href="#">FAQ</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 MindCare. Built with ❤️ for student wellbeing.</p>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
