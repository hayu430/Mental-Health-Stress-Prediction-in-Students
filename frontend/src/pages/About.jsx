import { Brain, Database, Cpu, Shield, Users, BookOpen, Github, Mail } from 'lucide-react';
import './About.css';

function About() {
  const models = [
    { name: 'Decision Tree', accuracy: '96%', desc: 'Fast and interpretable' },
    { name: 'Random Forest', accuracy: '96%', desc: 'Ensemble learning' },
    { name: 'Extra Trees', accuracy: '95%', desc: 'Randomized trees' },
    { name: 'KNN', accuracy: '93%', desc: 'Instance-based learning' },
    { name: 'Linear SVC', accuracy: '91%', desc: 'Support vector classifier' }
  ];

  const features = [
    'Age', 'Gender', 'GPA', 'Stress Level', 'Anxiety Score', 
    'Depression Score', 'Sleep Hours', 'Steps Per Day', 'Mood', 'Sentiment Score'
  ];

  return (
    <div className="about-page">
      <div className="about-container">
        {/* Hero */}
        <section className="about-hero">
          <h1>About <span className="gradient-text">MindCheck</span></h1>
          <p>
            An AI-powered mental health assessment tool designed specifically for students, 
            helping them understand and monitor their mental wellness through data-driven insights.
          </p>
        </section>

        {/* Mission */}
        <section className="about-section">
          <div className="section-icon">
            <Brain size={32} />
          </div>
          <h2>Our Mission</h2>
          <p>
            Mental health challenges among students are increasingly prevalent. MindCheck aims to 
            provide an accessible, private, and instant way for students to gain insights into their 
            mental wellness. By analyzing key lifestyle and psychological factors, we help students 
            take proactive steps toward better mental health.
          </p>
        </section>

        {/* How It Works */}
        <section className="about-section">
          <div className="section-icon">
            <Cpu size={32} />
          </div>
          <h2>How It Works</h2>
          <div className="how-it-works">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Input Your Data</h3>
              <p>Fill in information about your lifestyle, mood, and daily habits</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>AI Analysis</h3>
              <p>Our ML model processes your data using trained algorithms</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Get Insights</h3>
              <p>Receive instant predictions with confidence scores</p>
            </div>
          </div>
        </section>

        {/* Features Analyzed */}
        <section className="about-section">
          <div className="section-icon">
            <Database size={32} />
          </div>
          <h2>Features Analyzed</h2>
          <p className="section-desc">Our model considers 10 key factors that influence mental health:</p>
          <div className="features-list">
            {features.map((feature, idx) => (
              <span key={idx} className="feature-tag">{feature}</span>
            ))}
          </div>
        </section>

        {/* Models */}
        <section className="about-section">
          <div className="section-icon">
            <Cpu size={32} />
          </div>
          <h2>ML Models Available</h2>
          <p className="section-desc">Multiple trained models for accurate predictions:</p>
          <div className="models-grid">
            {models.map((model, idx) => (
              <div key={idx} className="model-card">
                <h3>{model.name}</h3>
                <div className="model-accuracy">{model.accuracy}</div>
                <p>{model.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Privacy */}
        <section className="about-section">
          <div className="section-icon">
            <Shield size={32} />
          </div>
          <h2>Privacy First</h2>
          <p>
            Your privacy is our priority. MindCheck processes all data locally in your browser. 
            We do not store, collect, or share any personal information. Your assessment data 
            is sent directly to the prediction API and is not retained after the session ends.
          </p>
        </section>

        {/* Disclaimer */}
        <section className="disclaimer-section">
          <h2>⚠️ Important Disclaimer</h2>
          <p>
            MindCheck is an educational tool and should NOT be used as a substitute for professional 
            medical advice, diagnosis, or treatment. If you are experiencing mental health issues, 
            please consult with a qualified healthcare provider or mental health professional.
          </p>
          <div className="resources">
            <h3>Mental Health Resources:</h3>
            <ul>
              <li>National Suicide Prevention Lifeline: 988</li>
              <li>Crisis Text Line: Text HOME to 741741</li>
              <li>SAMHSA National Helpline: 1-800-662-4357</li>
            </ul>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="about-section tech-section">
          <h2>Built With</h2>
          <div className="tech-stack">
            <div className="tech-item">
              <span className="tech-name">React</span>
              <span className="tech-desc">Frontend</span>
            </div>
            <div className="tech-item">
              <span className="tech-name">FastAPI</span>
              <span className="tech-desc">Backend</span>
            </div>
            <div className="tech-item">
              <span className="tech-name">scikit-learn</span>
              <span className="tech-desc">ML Models</span>
            </div>
            <div className="tech-item">
              <span className="tech-name">Python</span>
              <span className="tech-desc">Data Processing</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
