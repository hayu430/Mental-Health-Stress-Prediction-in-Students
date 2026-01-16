import { useState } from 'react';
import axios from 'axios';
import { 
  Brain, 
  User, 
  GraduationCap, 
  Activity, 
  Heart, 
  Moon, 
  Footprints,
  Smile,
  Send,
  Loader2,
  AlertCircle,
  CheckCircle,
  AlertTriangle,
  XCircle,
  RefreshCw,
  Info
} from 'lucide-react';
import './Predict.css';

const API_URL = 'http://127.0.0.1:5056';

const initialFormData = {
  Age: 20,
  Gender: 'Male',
  GPA: 3.0,
  Stress_Level: 3,
  Anxiety_Score: 10,
  Depression_Score: 10,
  Sleep_Hours: 7,
  Steps_Per_Day: 5000,
  Mood_Description: 'Happy',
  Sentiment_Score: 0.5
};

const genderOptions = ['Male', 'Female', 'Other'];
const moodOptions = ['Happy', 'Sad', 'Anxious', 'Stressed', 'Tired', 'Motivated'];

function Predict() {
  const [formData, setFormData] = useState(initialFormData);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) : value
    }));
  };

  const handleSliderChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post(`${API_URL}/predict`, formData);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to get prediction');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setResult(null);
    setError(null);
  };

  const getStatusInfo = (prediction) => {
    switch (prediction) {
      case 0:
        return {
          label: 'Good Mental Health',
          description: 'Your indicators suggest a healthy mental state. Keep maintaining your positive habits!',
          icon: <CheckCircle size={48} />,
          color: 'success',
          tips: [
            'Continue your current healthy routines',
            'Stay connected with friends and family',
            'Keep up with regular physical activity',
            'Maintain your sleep schedule'
          ]
        };
      case 1:
        return {
          label: 'Moderate Concern',
          description: 'Some indicators suggest you may benefit from additional support and self-care practices.',
          icon: <AlertTriangle size={48} />,
          color: 'warning',
          tips: [
            'Consider talking to a counselor or trusted person',
            'Try stress-reduction techniques like meditation',
            'Ensure you\'re getting enough sleep',
            'Take breaks and practice self-care'
          ]
        };
      case 2:
        return {
          label: 'Needs Attention',
          description: 'Your indicators suggest you may be experiencing significant stress. Please consider seeking support.',
          icon: <XCircle size={48} />,
          color: 'danger',
          tips: [
            'Reach out to a mental health professional',
            'Talk to someone you trust about how you\'re feeling',
            'Contact your school\'s counseling services',
            'Remember: seeking help is a sign of strength'
          ]
        };
      default:
        return {
          label: 'Unknown',
          description: 'Unable to determine status.',
          icon: <AlertCircle size={48} />,
          color: 'neutral',
          tips: []
        };
    }
  };

  return (
    <div className="predict-page">
      <div className="predict-bg">
        <div className="predict-orb orb-1"></div>
        <div className="predict-orb orb-2"></div>
      </div>

      <div className="predict-container">
        <div className="predict-header">
          <div className="header-icon">
            <Brain size={32} />
          </div>
          <h1>Mental Health Assessment</h1>
          <p>Fill in your information below to receive a personalized mental health prediction</p>
        </div>

        <form onSubmit={handleSubmit} className="predict-form">
          {/* Personal Information */}
          <div className="form-section">
            <div className="section-title">
              <User size={20} />
              <h3>Personal Information</h3>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Age</label>
                <input
                  type="number"
                  name="Age"
                  value={formData.Age}
                  onChange={handleChange}
                  min="15"
                  max="30"
                  required
                />
              </div>
              <div className="form-group">
                <label>Gender</label>
                <select name="Gender" value={formData.Gender} onChange={handleChange}>
                  {genderOptions.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Academic Information */}
          <div className="form-section">
            <div className="section-title">
              <GraduationCap size={20} />
              <h3>Academic Information</h3>
            </div>
            <div className="form-group">
              <label>GPA (0.0 - 4.0)</label>
              <div className="slider-container">
                <input
                  type="range"
                  min="0"
                  max="4"
                  step="0.1"
                  value={formData.GPA}
                  onChange={(e) => handleSliderChange('GPA', e.target.value)}
                />
                <span className="slider-value">{formData.GPA.toFixed(1)}</span>
              </div>
            </div>
          </div>

          {/* Mental Health Indicators */}
          <div className="form-section">
            <div className="section-title">
              <Activity size={20} />
              <h3>Mental Health Indicators</h3>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Stress Level (1-5)</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="1"
                    value={formData.Stress_Level}
                    onChange={(e) => handleSliderChange('Stress_Level', e.target.value)}
                  />
                  <span className="slider-value">{formData.Stress_Level}</span>
                </div>
                <div className="slider-labels">
                  <span>Low</span>
                  <span>High</span>
                </div>
              </div>
              <div className="form-group">
                <label>Anxiety Score (0-20)</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="0"
                    max="20"
                    step="1"
                    value={formData.Anxiety_Score}
                    onChange={(e) => handleSliderChange('Anxiety_Score', e.target.value)}
                  />
                  <span className="slider-value">{formData.Anxiety_Score}</span>
                </div>
                <div className="slider-labels">
                  <span>Low</span>
                  <span>High</span>
                </div>
              </div>
            </div>
            <div className="form-group">
              <label>Depression Score (0-25)</label>
              <div className="slider-container">
                <input
                  type="range"
                  min="0"
                  max="25"
                  step="1"
                  value={formData.Depression_Score}
                  onChange={(e) => handleSliderChange('Depression_Score', e.target.value)}
                />
                <span className="slider-value">{formData.Depression_Score}</span>
              </div>
              <div className="slider-labels">
                <span>Low</span>
                <span>High</span>
              </div>
            </div>
          </div>

          {/* Lifestyle */}
          <div className="form-section">
            <div className="section-title">
              <Heart size={20} />
              <h3>Lifestyle Factors</h3>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label><Moon size={16} /> Sleep Hours</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="3"
                    max="12"
                    step="0.5"
                    value={formData.Sleep_Hours}
                    onChange={(e) => handleSliderChange('Sleep_Hours', e.target.value)}
                  />
                  <span className="slider-value">{formData.Sleep_Hours}h</span>
                </div>
              </div>
              <div className="form-group">
                <label><Footprints size={16} /> Steps Per Day</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="1000"
                    max="15000"
                    step="500"
                    value={formData.Steps_Per_Day}
                    onChange={(e) => handleSliderChange('Steps_Per_Day', e.target.value)}
                  />
                  <span className="slider-value">{formData.Steps_Per_Day.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mood */}
          <div className="form-section">
            <div className="section-title">
              <Smile size={20} />
              <h3>Current Mood</h3>
            </div>
            <div className="form-group">
              <label>How are you feeling today?</label>
              <div className="mood-selector">
                {moodOptions.map(mood => (
                  <button
                    key={mood}
                    type="button"
                    className={`mood-btn ${formData.Mood_Description === mood ? 'active' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, Mood_Description: mood }))}
                  >
                    {mood}
                  </button>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label>Sentiment Score (-1 to 1)</label>
              <div className="slider-container">
                <input
                  type="range"
                  min="-1"
                  max="1"
                  step="0.1"
                  value={formData.Sentiment_Score}
                  onChange={(e) => handleSliderChange('Sentiment_Score', e.target.value)}
                />
                <span className="slider-value">{formData.Sentiment_Score.toFixed(1)}</span>
              </div>
              <div className="slider-labels">
                <span>Negative</span>
                <span>Positive</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={handleReset}>
              <RefreshCw size={20} />
              Reset
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 size={20} className="spinner" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Send size={20} />
                  Get Prediction
                </>
              )}
            </button>
          </div>
        </form>

        {/* Error Display */}
        {error && (
          <div className="result-card error">
            <AlertCircle size={48} />
            <h2>Error</h2>
            <p>{error}</p>
            <div className="error-hint">
              <Info size={16} />
              <span>Make sure the backend server is running on port 5056</span>
            </div>
          </div>
        )}

        {/* Result Display */}
        {result && (
          <div className={`result-card ${getStatusInfo(result.predictions[0]).color}`}>
            <div className="result-icon">
              {getStatusInfo(result.predictions[0]).icon}
            </div>
            <h2>{getStatusInfo(result.predictions[0]).label}</h2>
            <p className="result-description">
              {getStatusInfo(result.predictions[0]).description}
            </p>

            {result.probabilities && result.classes && (
              <div className="probability-section">
                <h4>Confidence Breakdown</h4>
                <div className="probability-bars">
                  {result.classes.map((cls, idx) => (
                    <div key={cls} className="prob-item">
                      <div className="prob-label">
                        <span>{getStatusInfo(cls).label}</span>
                        <span>{(result.probabilities[0][idx] * 100).toFixed(1)}%</span>
                      </div>
                      <div className="prob-bar">
                        <div 
                          className={`prob-fill ${getStatusInfo(cls).color}`}
                          style={{ width: `${result.probabilities[0][idx] * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="tips-section">
              <h4>Recommendations</h4>
              <ul>
                {getStatusInfo(result.predictions[0]).tips.map((tip, idx) => (
                  <li key={idx}>
                    <CheckCircle size={16} />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="disclaimer">
              <Info size={16} />
              <p>This assessment is for informational purposes only and should not replace professional medical advice. If you're struggling, please reach out to a mental health professional.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Predict;
