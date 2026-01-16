import { useState } from 'react';
import axios from 'axios';
import { 
  Brain, User, GraduationCap, Activity, Heart, Moon, 
  Footprints, Smile, Send, Loader2, AlertCircle, CheckCircle, Info
} from 'lucide-react';
import './Predict.css';

const API_URL = 'http://127.0.0.1:5056';

const GENDERS = ['Male', 'Female', 'Other'];
const MOODS = ['Happy', 'Sad', 'Anxious', 'Stressed', 'Tired', 'Motivated'];

const STATUS_MAP = {
  0: { label: 'Good', color: '#10b981', icon: <CheckCircle size={32} />, desc: 'Your mental health indicators look positive!' },
  1: { label: 'Moderate', color: '#f59e0b', icon: <Info size={32} />, desc: 'Some areas may need attention. Consider self-care practices.' },
  2: { label: 'Needs Attention', color: '#ef4444', icon: <AlertCircle size={32} />, desc: 'We recommend speaking with a counselor or mental health professional.' }
};

function Predict() {
  const [formData, setFormData] = useState({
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
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post(`${API_URL}/predict`, formData);
      const prediction = response.data.predictions[0];
      const probabilities = response.data.probabilities?.[0] || null;
      setResult({ prediction, probabilities, classes: response.data.classes });
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to connect to the prediction server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const status = result ? STATUS_MAP[result.prediction] : null;

  return (
    <div className="predict-page">
      <div className="predict-container">
        <div className="predict-header">
          <div className="header-icon">
            <Brain size={40} />
          </div>
          <h1>Mental Health Assessment</h1>
          <p>Fill in your details below to get an AI-powered mental health prediction</p>
        </div>

        <form onSubmit={handleSubmit} className="predict-form">
          <div className="form-grid">
            {/* Personal Info */}
            <div className="form-section">
              <h3><User size={20} /> Personal Information</h3>
              
              <div className="form-group">
                <label>Age</label>
                <input
                  type="number"
                  min="15"
                  max="30"
                  value={formData.Age}
                  onChange={(e) => handleChange('Age', parseInt(e.target.value))}
                />
              </div>

              <div className="form-group">
                <label>Gender</label>
                <div className="radio-group">
                  {GENDERS.map(g => (
                    <button
                      key={g}
                      type="button"
                      className={`radio-btn ${formData.Gender === g ? 'active' : ''}`}
                      onClick={() => handleChange('Gender', g)}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label><GraduationCap size={16} /> GPA (0-4)</label>
                <input
                  type="number"
                  min="0"
                  max="4"
                  step="0.01"
                  value={formData.GPA}
                  onChange={(e) => handleChange('GPA', parseFloat(e.target.value))}
                />
              </div>
            </div>

            {/* Mental Health Scores */}
            <div className="form-section">
              <h3><Heart size={20} /> Mental Health Indicators</h3>
              
              <div className="form-group">
                <label>Stress Level (1-5)</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={formData.Stress_Level}
                    onChange={(e) => handleChange('Stress_Level', parseInt(e.target.value))}
                  />
                  <span className="slider-value">{formData.Stress_Level}</span>
                </div>
              </div>

              <div className="form-group">
                <label>Anxiety Score (0-21)</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="0"
                    max="21"
                    value={formData.Anxiety_Score}
                    onChange={(e) => handleChange('Anxiety_Score', parseInt(e.target.value))}
                  />
                  <span className="slider-value">{formData.Anxiety_Score}</span>
                </div>
              </div>

              <div className="form-group">
                <label>Depression Score (0-27)</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="0"
                    max="27"
                    value={formData.Depression_Score}
                    onChange={(e) => handleChange('Depression_Score', parseInt(e.target.value))}
                  />
                  <span className="slider-value">{formData.Depression_Score}</span>
                </div>
              </div>
            </div>

            {/* Lifestyle */}
            <div className="form-section">
              <h3><Activity size={20} /> Lifestyle Factors</h3>
              
              <div className="form-group">
                <label><Moon size={16} /> Sleep Hours</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="3"
                    max="12"
                    step="0.5"
                    value={formData.Sleep_Hours}
                    onChange={(e) => handleChange('Sleep_Hours', parseFloat(e.target.value))}
                  />
                  <span className="slider-value">{formData.Sleep_Hours}h</span>
                </div>
              </div>

              <div className="form-group">
                <label><Footprints size={16} /> Steps Per Day</label>
                <input
                  type="number"
                  min="0"
                  max="20000"
                  step="100"
                  value={formData.Steps_Per_Day}
                  onChange={(e) => handleChange('Steps_Per_Day', parseInt(e.target.value))}
                />
              </div>
            </div>

            {/* Mood */}
            <div className="form-section">
              <h3><Smile size={20} /> Current Mood</h3>
              
              <div className="form-group">
                <label>How are you feeling?</label>
                <div className="mood-grid">
                  {MOODS.map(mood => (
                    <button
                      key={mood}
                      type="button"
                      className={`mood-btn ${formData.Mood_Description === mood ? 'active' : ''}`}
                      onClick={() => handleChange('Mood_Description', mood)}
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
                    onChange={(e) => handleChange('Sentiment_Score', parseFloat(e.target.value))}
                  />
                  <span className="slider-value">{formData.Sentiment_Score.toFixed(1)}</span>
                </div>
                <div className="sentiment-labels">
                  <span>Negative</span>
                  <span>Neutral</span>
                  <span>Positive</span>
                </div>
              </div>
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? (
              <>
                <Loader2 size={20} className="spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Send size={20} />
                Get Prediction
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="error-message">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {result && status && (
          <div className="result-card" style={{ '--status-color': status.color }}>
            <div className="result-icon" style={{ background: status.color }}>
              {status.icon}
            </div>
            <h2>Mental Health Status: <span style={{ color: status.color }}>{status.label}</span></h2>
            <p>{status.desc}</p>
            
            {result.probabilities && (
              <div className="probabilities">
                <h4>Confidence Breakdown</h4>
                <div className="prob-bars">
                  {result.classes?.map((cls, idx) => (
                    <div key={cls} className="prob-item">
                      <div className="prob-label">
                        <span>{STATUS_MAP[cls]?.label || `Class ${cls}`}</span>
                        <span>{(result.probabilities[idx] * 100).toFixed(1)}%</span>
                      </div>
                      <div className="prob-bar">
                        <div 
                          className="prob-fill" 
                          style={{ 
                            width: `${result.probabilities[idx] * 100}%`,
                            background: STATUS_MAP[cls]?.color || '#6366f1'
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="disclaimer">
              <AlertCircle size={16} />
              <span>This is an AI prediction for educational purposes only. Please consult a healthcare professional for proper diagnosis.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Predict;
