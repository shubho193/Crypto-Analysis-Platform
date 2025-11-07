import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './CryptoDetail.css';

const CryptoDetail = ({ crypto, onBack }) => {
  const getRiskColor = (score) => {
    if (score < 30) return '#4CAF50';
    if (score < 50) return '#FF9800';
    if (score < 70) return '#FF5722';
    return '#D32F2F';
  };

  const formatPrice = (price) => {
    if (price < 1) return `$${price.toFixed(4)}`;
    if (price < 100) return `$${price.toFixed(2)}`;
    return `$${price.toLocaleString()}`;
  };

  const formatMarketCap = (cap) => {
    if (cap >= 1e12) return `$${(cap / 1e12).toFixed(2)}T`;
    if (cap >= 1e9) return `$${(cap / 1e9).toFixed(2)}B`;
    if (cap >= 1e6) return `$${(cap / 1e6).toFixed(2)}M`;
    return `$${cap.toLocaleString()}`;
  };

  // Prepare data for risk factors pie chart
  const riskFactorsData = [
    { name: 'Volatility', value: crypto.risk_factors.volatility_risk, color: '#FF6B6B' },
    { name: 'Liquidity', value: crypto.risk_factors.liquidity_risk, color: '#4ECDC4' },
    { name: 'Sentiment', value: crypto.risk_factors.sentiment_risk, color: '#45B7D1' },
    { name: 'Technical', value: crypto.risk_factors.technical_risk, color: '#96CEB4' },
    { name: 'Fundamental', value: crypto.risk_factors.fundamental_risk, color: '#FFEAA7' }
  ];

  return (
    <div className="crypto-detail">
      <button className="back-button" onClick={onBack}>
         Back to List
      </button>
      
      <div className="detail-header">
        <div className="crypto-title">
          <h1>{crypto.name}</h1>
          <span className="crypto-ticker">{crypto.ticker}</span>
        </div>
        <div className="risk-summary">
          <div 
            className="main-risk-score"
            style={{ backgroundColor: getRiskColor(crypto.risk_score) }}
          >
            {crypto.risk_score}
          </div>
          <div className="risk-level">{crypto.risk_level}</div>
        </div>
      </div>

      <div className="detail-content">
        <div className="price-section">
          <div className="current-price">
            <span className="price">{formatPrice(crypto.price)}</span>
            <div className="price-changes">
              <span className={`change ${crypto.price_change_24h >= 0 ? 'positive' : 'negative'}`}>
                24h: {crypto.price_change_24h >= 0 ? '+' : ''}{crypto.price_change_24h.toFixed(2)}%
              </span>
              <span className={`change ${crypto.price_change_7d >= 0 ? 'positive' : 'negative'}`}>
                7d: {crypto.price_change_7d >= 0 ? '+' : ''}{crypto.price_change_7d.toFixed(2)}%
              </span>
              <span className={`change ${crypto.price_change_30d >= 0 ? 'positive' : 'negative'}`}>
                30d: {crypto.price_change_30d >= 0 ? '+' : ''}{crypto.price_change_30d.toFixed(2)}%
              </span>
            </div>
          </div>
          
          <div className="market-data">
            <div className="data-item">
              <span className="label">Market Cap</span>
              <span className="value">{formatMarketCap(crypto.market_cap)}</span>
            </div>
            <div className="data-item">
              <span className="label">24h Volume</span>
              <span className="value">{formatMarketCap(crypto.volume_24h)}</span>
            </div>
          </div>
        </div>

        <div className="charts-section">
          <div className="price-chart">
            <h3>Price History (30 Days)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={crypto.historical_data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}`, 'Price']} />
                <Line type="monotone" dataKey="price" stroke="#667eea" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="risk-factors-chart">
            <h3>Risk Factors Breakdown</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={riskFactorsData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value.toFixed(1)}%`}
                >
                  {riskFactorsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="metrics-section">
          <h3>Risk Metrics</h3>
          <div className="metrics-grid">
            <div className="metric-card">
              <span className="metric-label">Volatility</span>
              <span className="metric-value">{(crypto.volatility * 100).toFixed(1)}%</span>
            </div>
            <div className="metric-card">
              <span className="metric-label">Liquidity Score</span>
              <span className="metric-value">{(crypto.liquidity_score * 100).toFixed(1)}%</span>
            </div>
            <div className="metric-card">
              <span className="metric-label">Social Sentiment</span>
              <span className="metric-value">{(crypto.social_sentiment * 100).toFixed(1)}%</span>
            </div>
            <div className="metric-card">
              <span className="metric-label">Technical Score</span>
              <span className="metric-value">{(crypto.technical_score * 100).toFixed(1)}%</span>
            </div>
            <div className="metric-card">
              <span className="metric-label">Fundamental Score</span>
              <span className="metric-value">{(crypto.fundamental_score * 100).toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CryptoDetail;
