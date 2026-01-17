import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Brain, GraduationCap, Activity, Heart, Moon, 
  Footprints, Smile, Send, Loader2, AlertCircle, CheckCircle, Info, Cpu
} from 'lucide-react';
import './Predict.css';

const API_URL = 'http://127.0.0.1:5056';

const GENDERS = ['Male', 'Female', 'Other'];
const MOODS = ['Happy', 'Sad', 'Anxious', 'Stressed', 'Tired', 'Motivated'];

const MODELS = [
  { key: 'decision_tree', name: 'Decision Tree', desc: 'Fast and interpretable' },
  { key: 'random_forest', name: 'Random Forest', desc: 'Ensemble learning' },
  { key: 'extra_trees', name: 'Extra Trees', desc: 'Randomized trees' },
  { key: 'knn', name: 'KNN', desc: 'Instance-based learning' },
  { key: 'linear_svc', name: 'Linear SVC', desc: 'Support vector classifier' }
];

const STATUS_MAP = {
  0: { label: 'Good', color: '#10b981', icon: <CheckCircle size={48} />, desc: 'Your mental health indicators look positive! Keep up the good habits.' },
  1: { label: 'Moderate', color: '#f59e0b', icon: <Info size={48} />, desc: 'Some areas may need attention. Consider self-care practices and reaching out for support.' },
  2: { label: 'Needs Attention', color: '#ef4444', icon: <AlertCircle size={48} />, desc: 'We recommend speaking with a counselor or mental health professional.' }
};

function Predict() {
  const [selectedModel, setSelectedModel] = useState('decision_tree');
  const [availableModels, setAvailableModels] = useState([]);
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
  const [modelsLoading, setModelsLoading] = useState(true);

  // Fetch available models on mount
  useEffect(() => {
    const fetchModels = async () => {
      try {
        const response = await axios.get(`${API_URL}/models`);
        const available = Object.keys(response.data.available);
        setAvailableModels(available);
        if (available.length > 0) {
          setSelectedModel(available[0]);
        }
      } catch (err) {
        console.error('Failed to fetch models:', err);
        setAvailableModels(MODELS.map(m => m.key));
      } finally {
        setModelsLoading(false);
      }
    };
    fetchModels();
  }, []);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const payload = { ...formData, model_key: selectedModel };
      const response = await axios.post(`${API_URL}/predict`, payload);
      const prediction = response.data.predictions[0];
      const modelUsed = response.data.model_used;
      setResult({ prediction, modelUsed });
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to connect to the prediction server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const status = result ? STATUS_MAP[result.prediction] : null;
  const selectedModelInfo = MODELS.find(m => m.key === selectedModel);

  return (
    <div className="predict-page">
      <div className="predict-container">
        <div className="predict-header">
          <div className="header-icon">
            <Brain size={40} />
          </div>
          <h1>Mental Health Assessment</h1>
          <p>Answer a few quick questions about your daily life to get your mental health status</p>
        </div>

        {/* Model Selection */}
        <div className="model-selector">
          <div className="model-header">
            <Cpu size={20} />
            <h3>Choose AI Model</h3>
          </div>
          {modelsLoading ? (
            <div className="loading-models">Loading available models...</div>
          ) : (
            <div className="models-grid">
              {MODELS.map(model => (
                availableModels.includes(model.key) && (
                  <button
                    key={model.key}
                    type="button"
                    className={`model-option ${selectedModel === model.key ? 'active' : ''}`}
                    onClick={() => setSelectedModel(model.key)}
                  >
                    <div className="model-name">{model.name}</div>
                    <div className="model-desc">{model.desc}</div>
                  </button>
                )
              ))}
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="predict-form">
          <div className="form-grid">
            {/* Personal Info */}
            <div className="form-section">
              <h3><GraduationCap size={20} /> Academic & Personal</h3>
              
              <div className="form-group">
                <label>Age</label>
                <input
                  type="number"
                  min="15"
                  max="30"
                  value={formData.Age}
                  onChange={(e) => handleChange('Age', parseInt(e.target.value))}
                  required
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
                <label>GPA (0-4)</label>
                <input
                  type="number"
                  min="0"
                  max="4"
                  step="0.01"
                  value={formData.GPA}
                  onChange={(e) => handleChange('GPA', parseFloat(e.target.value))}
                  required
                />
              </div>
            </div>

            {/* Mental Health Scores */}
            <div className="form-section">
              <h3><Heart size={20} /> Mental Health</h3>
              
              <div className="form-group">
                <label>Stress Level</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={formData.Stress_Level}
                    onChange={(e) => handleChange('Stress_Level', parseInt(e.target.value))}
                  />
                  <span className="slider-value">{formData.Stress_Level}/5</span>
                </div>
              </div>

              <div className="form-group">
                <label>Anxiety Score</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="0"
                    max="21"
                    value={formData.Anxiety_Score}
                    onChange={(e) => handleChange('Anxiety_Score', parseInt(e.target.value))}
                  />
                  <span className="slider-value">{formData.Anxiety_Score}/21</span>
                </div>
              </div>

              <div className="form-group">
                <label>Depression Score</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="0"
                    max="27"
                    value={formData.Depression_Score}
                    onChange={(e) => handleChange('Depression_Score', parseInt(e.target.value))}
                  />
                  <span className="slider-value">{formData.Depression_Score}/27</span>
                </div>
              </div>
            </div>

            {/* Lifestyle */}
            <div className="form-section">
              <h3><Activity size={20} /> Lifestyle</h3>
              
              <div className="form-group">
                <label>Sleep Hours Per Night</label>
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
                <label>Steps Per Day</label>
                <input
                  type="number"
                  min="0"
                  max="20000"
                  step="100"
                  value={formData.Steps_Per_Day}
                  onChange={(e) => handleChange('Steps_Per_Day', parseInt(e.target.value))}
                  required
                />
              </div>
            </div>

            {/* Mood */}
            <div className="form-section">
              <h3><Smile size={20} /> Current State</h3>
              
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
                <label>Sentiment (How positive/negative do you feel?)</label>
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
                Get Assessment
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
            <h2>Your Status: <span style={{ color: status.color }}>{status.label}</span></h2>
            <p className="result-description">{status.desc}</p>

            <div className="model-used">
              <Cpu size={16} />
              <span>Predicted using: <strong>{selectedModelInfo?.name || selectedModel}</strong></span>
            </div>

            <div className="disclaimer">
              <AlertCircle size={16} />
              <span>This is an AI assessment for educational purposes only. Please consult a healthcare professional for proper diagnosis.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Predict;
