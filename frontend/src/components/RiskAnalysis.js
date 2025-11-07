import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import './RiskAnalysis.css';

const RiskAnalysis = ({ data }) => {
  if (!data) return null;

  const riskDistributionData = [
    { name: 'Low Risk', value: data.risk_distribution.low_risk, color: '#4CAF50' },
    { name: 'Medium Risk', value: data.risk_distribution.medium_risk, color: '#FF9800' },
    { name: 'High Risk', value: data.risk_distribution.high_risk, color: '#FF5722' },
    { name: 'Very High Risk', value: data.risk_distribution.very_high_risk, color: '#D32F2F' }
  ];

  const getMarketSentimentColor = (sentiment) => {
    return sentiment === 'Bullish' ? '#4CAF50' : '#f44336';
  };

  return (
    <div className="risk-analysis">
      <h3>Market Risk Analysis</h3>
      
      <div className="analysis-summary">
        <div className="summary-item">
          <span className="summary-label">Total Coins</span>
          <span className="summary-value">{data.total_coins}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Average Risk</span>
          <span className="summary-value">{data.average_risk_score}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">High Risk Coins</span>
          <span className="summary-value">{data.high_risk_coins}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Market Sentiment</span>
          <span 
            className="summary-value sentiment"
            style={{ color: getMarketSentimentColor(data.market_sentiment) }}
          >
            {data.market_sentiment}
          </span>
        </div>
      </div>

      <div className="risk-distribution">
        <h4>Risk Distribution</h4>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={riskDistributionData}
              cx="50%"
              cy="50%"
              outerRadius={60}
              dataKey="value"
              label={({ name, value }) => `${name}: ${value}`}
            >
              {riskDistributionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="risk-breakdown">
        <h4>Risk Breakdown</h4>
        <div className="risk-items">
          {riskDistributionData.map((item) => (
            <div key={item.name} className="risk-item">
              <div 
                className="risk-color"
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="risk-name">{item.name}</span>
              <span className="risk-count">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RiskAnalysis;
