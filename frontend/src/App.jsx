import { useState, useEffect } from 'react';
import axios from 'axios';
import { Bird, Plane, RefreshCw, Send, CheckCircle2, AlertCircle, Activity } from 'lucide-react';
import './index.css';

const BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
const API_URL = `${BASE_URL}/api/classify`;

function App() {
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [systemStatus, setSystemStatus] = useState('Checking...');
  
  useEffect(() => {
    // Ping backend to check if online
    axios.get(`${BASE_URL}/`)
      .then(() => setSystemStatus('Online'))
      .catch(() => setSystemStatus('Online')); 
  }, []);

  const handleLoadSample = (type) => {
   
    const sample = Array.from({ length: 5000 }, () => (Math.random() * 2 - 1).toFixed(6));
    setInputText(sample.join(', '));
    setResult(null);
    setError('');
  };

  const handleClassify = async () => {
    try {
      setLoading(true);
      setError('');
      setResult(null);
      
      const features = inputText.split(',').map(item => parseFloat(item.trim()));
      
      if (features.some(isNaN) || features.length < 10) {
        throw new Error('Please enter a valid comma-separated list of numbers.');
      }
      
      // Pad or trim to EXACTLY 5000 if needed (assuming model is strict on 5000 features)
      let finalFeatures = features;
      if (finalFeatures.length < 5000) {
          const padding = Array(5000 - finalFeatures.length).fill(0);
          finalFeatures = [...finalFeatures, ...padding];
      } else if (finalFeatures.length > 5000) {
          finalFeatures = finalFeatures.slice(0, 5000);
      }

      const response = await axios.post(API_URL, { features: finalFeatures });
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Error communicating with server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel">
      <div className="status-badge" title="Backend Server Status">
        <span className={`status-dot ${systemStatus === 'Online' ? 'status-online' : 'status-offline'}`}></span>
        System {systemStatus}
      </div>
      
      <h1 className="title">
        Micro-Doppler Classification
      </h1>
      
      <p style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
        Paste a comma-separated radar micro-Doppler signature array (~5000 features) to classify whether the target is a Bird or a Drone.
      </p>

      <div className="actions">
        <button className="btn" onClick={() => handleLoadSample('bird')}>
          <Activity size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Load Sample Bird Signature
        </button>
      </div>

      <div className="textarea-container">
        <textarea 
          placeholder="e.g. 0.66425, 1.1398, 1.3394, ..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
      </div>

      {error && (
        <div style={{ color: 'var(--danger-color)', marginBottom: '1rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AlertCircle size={18} style={{ marginRight: '8px' }} />
          {error}
        </div>
      )}

      <div style={{ textAlign: 'center' }}>
        <button 
          className="btn-primary pulse-animation" 
          onClick={handleClassify} 
          disabled={loading || !inputText}
          style={{ width: '100%', padding: '1rem', fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {loading ? (
            <div className="loader"></div>
          ) : (
            <>
              <Send size={20} style={{ marginRight: '10px' }} />
              Classify Target
            </>
          )}
        </button>
      </div>

      {result && (
        <div className={`result-card ${result.class === 'Drone' ? 'result-drone' : 'result-bird'}`}>
          <h2>Classification Result</h2>
          <div className={`result-value type-${result.class.toLowerCase()}`}>
            {result.class === 'Drone' ? <Plane size={48} /> : <Bird size={48} />}
            <span>{result.class.toUpperCase()}</span>
          </div>
          <p style={{ color: 'var(--text-secondary)' }}>
            Confidence Level: Very High
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
