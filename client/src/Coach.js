import React, { useState } from 'react';

export default function Coach({ token }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const sampleQuestions = [
    "Tell me about yourself.",
    "What are your greatest strengths?",
    "Describe a time you overcame a difficult challenge at work.",
    "Why do you want to work for our company?",
    "Where do you see yourself in 5 years?"
  ];

  const handleEvaluate = async (e) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim()) {
      setError('Please provide both a question and your answer.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/coach/evaluate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ question, answer })
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Evaluation failed');
      } else {
        setResult(data);
      }
    } catch (err) {
      console.error(err);
      setError('Network error or server down. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="coach-container">
      <h2>🤖 AI Interview Coach</h2>
      <p style={{ color: '#ccc', marginBottom: 20 }}>Practice your interview skills and get instant feedback from AI.</p>

      <form onSubmit={handleEvaluate} className="coach-form">
        <div className="form-group">
          <label>Interview Question</label>
          <div style={{ marginBottom: 10 }}>
            <select 
              onChange={(e) => setQuestion(e.target.value)} 
              value={sampleQuestions.includes(question) ? question : ''}
              className="question-select"
            >
              <option value="">-- Or select a sample question --</option>
              {sampleQuestions.map((q, i) => (
                <option key={i} value={q}>{q}</option>
              ))}
            </select>
          </div>
          <input 
            type="text" 
            placeholder="Type your interview question here..." 
            value={question} 
            onChange={(e) => setQuestion(e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="form-group" style={{ marginTop: 20 }}>
          <label>Your Answer</label>
          <textarea 
            rows="5" 
            placeholder="Write your answer as you would speak it..." 
            value={answer} 
            onChange={(e) => setAnswer(e.target.value)}
            disabled={loading}
          />
        </div>

        {error && <div style={{ color: '#ff6b6b', marginTop: 10 }}>{error}</div>}

        <div style={{ marginTop: 20 }}>
          <button type="submit" disabled={loading}>
            {loading ? 'Evaluating...' : 'Evaluate My Answer'}
          </button>
        </div>
      </form>

      {result && !loading && (
        <div className="coach-result">
          <h3>Evaluation Results</h3>
          
          <div className="score-container">
            <div className="score-label">Score: {result.score}/100</div>
            <div className="score-bar">
              <div 
                className={`score-fill ${result.score >= 80 ? 'high' : result.score >= 50 ? 'medium' : 'low'}`} 
                style={{ width: `${result.score}%` }}
              ></div>
            </div>
          </div>

          <div className="feedback-section">
            <h4>Feedback</h4>
            <p>{result.feedback}</p>
          </div>

          {result.ideal_answer && (
            <div className="ideal-answer-section">
              <h4>Example of a great answer</h4>
              <p>{result.ideal_answer}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
