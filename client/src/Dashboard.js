import React, { useState } from 'react';
import Upload from './Upload';
import Coach from './Coach';

export default function Dashboard({ token }) {
  const [activeTab, setActiveTab] = useState('analyzer');

  return (
    <div className="dashboard">
      <div className="tabs">
        <button 
          className={activeTab === 'analyzer' ? 'tab active' : 'tab'} 
          onClick={() => setActiveTab('analyzer')}
        >
          📄 Resume Analyzer
        </button>
        <button 
          className={activeTab === 'coach' ? 'tab active' : 'tab'} 
          onClick={() => setActiveTab('coach')}
        >
          🤖 AI Interview Coach
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'analyzer' && <Upload token={token} />}
        {activeTab === 'coach' && <Coach token={token} />}
      </div>
    </div>
  );
}
