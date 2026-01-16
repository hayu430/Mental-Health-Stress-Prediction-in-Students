import { Link } from 'react-router-dom';
import { 
  Brain, Shield, Zap, Heart, Users, TrendingUp, 
  ArrowRight, Sparkles, Activity, BookOpen 
} from 'lucide-react';
import './Landing.css';

function Landing() {
  const features = [
    {
      icon: <Brain size={32} />,
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning models trained on student mental health data for accurate predictions.'
    },
    {
      icon: <Shield size={32} />,
      title: 'Private & Secure',
      description: 'Your data stays on your device. We prioritize your privacy and confidentiality.'
    },
    {
      icon: <Zap size={32} />,
      title: 'Instant Results',
      description: 'Get immediate insights about your mental health status with detailed recommendations.'
    },
    {
      icon: <Heart size={32} />,
      title: 'Holistic Approach',
      description: 'We consider multiple factors including sleep, activity, mood, and academic performance.'
    }
  ];

  const stats = [
    { value: '95%', label: 'Accuracy Rate' },
    { value: '10K+', label: 'Students Helped' },
    { value: '5', label: 'ML Models' },
    { value: '24/7', label: 'Available' }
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
            Take control of your mental health journey. Our advanced AI analyzes multiple 
            factors to provide personalized insights and help you thrive as a student.
          </p>
          
          <div className="hero-actions animate-fade-in-up delay-300">
            <Link to="/predict" className="btn btn-primary">
              <span>Start Assessment</span>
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

        <div className="hero-visual animate-fade-in-up delay-300">
          <div className="visual-card">
            <div className="visual-header">
              <Activity size={24} />
              <span>Mental Health Score</span>
            </div>
            <div className="visual-score">
              <div className="score-ring">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" className="ring-bg" />
                  <circle cx="50" cy="50" r="45" className="ring-progress" />
                </svg>
                <span className="score-value">Good</span>
              </div>
            </div>
            <div className="visual-metrics">
              <div className="metric">
                <span className="metric-label">Stress Level</span>
                <div className="metric-bar"><div className="metric-fill" style={{width: '30%'}}></div></div>
              </div>
              <div className="metric">
                <span className="metric-label">Sleep Quality</span>
                <div className="metric-bar"><div className="metric-fill good" style={{width: '75%'}}></div></div>
              </div>
              <div className="metric">
                <span className="metric-label">Activity</span>
                <div className="metric-bar"><div className="metric-fill" style={{width: '60%'}}></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="section-header">
          <h2 className="section-title">Why Choose <span className="gradient-text">MindCheck</span>?</h2>
          <p className="section-subtitle">
            Built specifically for students, our platform combines cutting-edge AI with 
            compassionate mental health support.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card" style={{animationDelay: `${index * 0.1}s`}}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="section-header">
          <h2 className="section-title">How It <span className="gradient-text">Works</span></h2>
          <p className="section-subtitle">Three simple steps to understand your mental wellness</p>
        </div>

        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Complete Assessment</h3>
              <p>Answer questions about your lifestyle, mood, sleep patterns, and daily activities.</p>
            </div>
          </div>
          <div className="step-connector"></div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>AI Analysis</h3>
              <p>Our machine learning models analyze your responses using proven psychological metrics.</p>
            </div>
          </div>
          <div className="step-connector"></div>
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>Get Insights</h3>
              <p>Receive personalized results with actionable recommendations for improvement.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-card">
          <div className="cta-content">
            <h2>Ready to Take the First Step?</h2>
            <p>Your mental health matters. Start your free assessment today and gain valuable insights into your wellbeing.</p>
            <Link to="/predict" className="btn btn-primary btn-large">
              <span>Begin Assessment</span>
              <ArrowRight size={20} />
            </Link>
          </div>
          <div className="cta-decoration">
            <Brain size={120} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">
              <div className="logo-icon"><Brain size={24} color="white" /></div>
              <span>MindCheck</span>
            </div>
            <p>Empowering students to understand and improve their mental wellness through AI.</p>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h4>Product</h4>
              <Link to="/predict">Assessment</Link>
              <Link to="/about">About</Link>
            </div>
            <div className="footer-col">
              <h4>Resources</h4>
              <a href="#">Mental Health Tips</a>
              <a href="#">Student Support</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 MindCheck. Built with care for student mental health.</p>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
