import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  Brain, MessageCircle, Loader2, AlertCircle, BookOpen, 
  Link as LinkIcon, Phone, Globe, ArrowLeft, Sparkles
} from 'lucide-react';
import './Advice.css';

const STATUS_ADVICE = {
  0: {
    title: 'Good Mental Health',
    intro: 'Great news! Your mental health indicators are positive. Here are some tips to maintain your wellness:',
    tips: [
      'Continue your current healthy habits',
      'Maintain regular sleep schedule',
      'Stay physically active',
      'Keep social connections strong',
      'Practice mindfulness or meditation'
    ]
  },
  1: {
    title: 'Moderate Mental Health',
    intro: 'You\'re experiencing some stress. Here are practical strategies to improve your wellbeing:',
    tips: [
      'Practice stress management techniques',
      'Increase physical activity gradually',
      'Improve sleep hygiene',
      'Talk to someone you trust',
      'Consider professional counseling',
      'Limit caffeine and alcohol'
    ]
  },
  2: {
    title: 'Mental Health Needs Attention',
    intro: 'Your mental health needs support. Please reach out to a professional:',
    tips: [
      'Contact a mental health professional immediately',
      'Reach out to a trusted friend or family member',
      'Call a mental health crisis line',
      'Practice self-care activities',
      'Avoid isolation',
      'Seek professional therapy or counseling'
    ]
  }
};

const RESOURCES = {
  0: [
    {
      title: 'Mindfulness & Meditation',
      description: 'Apps and guides for maintaining mental wellness',
      links: [
        { name: 'Headspace', url: 'https://www.headspace.com' },
        { name: 'Calm', url: 'https://www.calm.com' },
        { name: 'Insight Timer', url: 'https://insighttimer.com' }
      ]
    },
    {
      title: 'Fitness & Wellness',
      description: 'Stay active and healthy',
      links: [
        { name: 'MyFitnessPal', url: 'https://www.myfitnesspal.com' },
        { name: 'Strava', url: 'https://www.strava.com' },
        { name: 'Nike Training Club', url: 'https://www.nike.com/ntc-app' }
      ]
    }
  ],
  1: [
    {
      title: 'Stress Management',
      description: 'Tools and techniques to manage stress',
      links: [
        { name: 'Headspace', url: 'https://www.headspace.com' },
        { name: 'Calm', url: 'https://www.calm.com' },
        { name: 'Anxiety & Phobia Workbook', url: 'https://www.amazon.com/Anxiety-Phobia-Workbook-Edmund-Bourne' }
      ]
    },
    {
      title: 'Mental Health Support',
      description: 'Online counseling and support communities',
      links: [
        { name: 'BetterHelp', url: 'https://www.betterhelp.com' },
        { name: 'Talkspace', url: 'https://www.talkspace.com' },
        { name: 'Psychology Today', url: 'https://www.psychologytoday.com' }
      ]
    },
    {
      title: 'Sleep & Rest',
      description: 'Improve your sleep quality',
      links: [
        { name: 'Sleep Foundation', url: 'https://www.sleepfoundation.org' },
        { name: 'Pillow App', url: 'https://www.pillow.com' },
        { name: 'Sleep Cycle', url: 'https://www.sleepcycle.com' }
      ]
    }
  ],
  2: [
    {
      title: 'Crisis Support',
      description: 'Immediate help and support',
      links: [
        { name: 'National Suicide Prevention Lifeline', url: 'https://suicidepreventionlifeline.org', phone: '988' },
        { name: 'Crisis Text Line', url: 'https://www.crisistextline.org', phone: 'Text HOME to 741741' },
        { name: 'SAMHSA National Helpline', url: 'https://www.samhsa.gov/find-help/national-helpline', phone: '1-800-662-4357' }
      ]
    },
    {
      title: 'Professional Mental Health',
      description: 'Find therapists and counselors',
      links: [
        { name: 'Psychology Today', url: 'https://www.psychologytoday.com' },
        { name: 'TherapyDen', url: 'https://www.therapyden.com' },
        { name: 'NAMI (National Alliance on Mental Illness)', url: 'https://www.nami.org' }
      ]
    },
    {
      title: 'Support Communities',
      description: 'Connect with others',
      links: [
        { name: 'Reddit r/mentalhealth', url: 'https://www.reddit.com/r/mentalhealth' },
        { name: 'Support Groups', url: 'https://www.supportgroups.com' },
        { name: 'NAMI Support Groups', url: 'https://www.nami.org/support-groups' }
      ]
    }
  ]
};

function Advice() {
  const location = useLocation();
  const navigate = useNavigate();
  const { prediction, modelUsed } = location.state || {};
  const [advice, setAdvice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (prediction === undefined) {
    return (
      <div className="advice-page">
        <div className="advice-container">
          <div className="no-prediction">
            <AlertCircle size={48} />
            <h2>No Assessment Found</h2>
            <p>Please complete an assessment first to get personalized advice.</p>
            <button onClick={() => navigate('/predict')} className="btn btn-primary">
              <ArrowLeft size={20} />
              Back to Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  const statusAdvice = STATUS_ADVICE[prediction];
  const resources = RESOURCES[prediction];

  const generateAdvice = async () => {
    setLoading(true);
    setError(null);
    try {
      // Simulate AI advice generation
      // In a real app, you'd call an AI API here
      await new Promise(resolve => setTimeout(resolve, 1500));
      setAdvice({
        personalized: `Based on your assessment results (${['Good', 'Moderate', 'Needs Attention'][prediction]} status), here's personalized advice tailored to your situation.`,
        actionItems: statusAdvice.tips
      });
    } catch (err) {
      setError('Failed to generate advice. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="advice-page">
      <div className="advice-container">
        <button onClick={() => navigate('/predict')} className="back-btn">
          <ArrowLeft size={20} />
          Back to Assessment
        </button>

        {/* Status Summary */}
        <div className="status-summary">
          <div className="status-badge" style={{ background: ['#10b981', '#f59e0b', '#ef4444'][prediction] }}>
            {['Good', 'Moderate', 'Needs Attention'][prediction]}
          </div>
          <h1>{statusAdvice.title}</h1>
          <p>{statusAdvice.intro}</p>
          {modelUsed && <div className="model-info">Model: {modelUsed}</div>}
        </div>

        {/* AI Advisor Section */}
        <div className="advisor-section">
          <div className="advisor-header">
            <Sparkles size={24} />
            <h2>AI Advisor</h2>
          </div>
          
          {!advice ? (
            <button onClick={generateAdvice} className="generate-btn" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 size={20} className="spin" />
                  Generating Advice...
                </>
              ) : (
                <>
                  <Brain size={20} />
                  Get Personalized Advice
                </>
              )}
            </button>
          ) : (
            <div className="advice-content">
              <p className="advice-intro">{advice.personalized}</p>
              <div className="action-items">
                <h3>Recommended Actions:</h3>
                <ul>
                  {advice.actionItems.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Resources Section */}
        <div className="resources-section">
          <div className="resources-header">
            <BookOpen size={24} />
            <h2>Helpful Resources</h2>
          </div>

          <div className="resources-grid">
            {resources.map((category, idx) => (
              <div key={idx} className="resource-card">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <div className="resource-links">
                  {category.links.map((link, linkIdx) => (
                    <div key={linkIdx} className="resource-link">
                      <a href={link.url} target="_blank" rel="noopener noreferrer" className="link-item">
                        <LinkIcon size={16} />
                        <span>{link.name}</span>
                      </a>
                      {link.phone && (
                        <div className="phone-info">
                          <Phone size={14} />
                          <span>{link.phone}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="disclaimer-box">
          <AlertCircle size={20} />
          <div>
            <h4>Important Disclaimer</h4>
            <p>This advice is for educational purposes only and is not a substitute for professional medical advice. If you're in crisis or experiencing severe mental health issues, please contact a mental health professional or crisis hotline immediately.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Advice;
