import React from 'react';
import './CryptoList.css';

const CryptoList = ({ cryptos, onCryptoSelect }) => {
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

  return (
    <div className="crypto-list">
      <h2 className="list-title">Cryptocurrency Risk Analysis</h2>
      <div className="crypto-grid">
        {cryptos.map((crypto) => (
          <div 
            key={crypto.symbol} 
            className="crypto-card"
            onClick={() => onCryptoSelect(crypto)}
          >
            <div className="crypto-header">
              <div className="crypto-info">
                <h3 className="crypto-name">{crypto.name}</h3>
                <span className="crypto-symbol">{crypto.ticker}</span>
              </div>
              <div 
                className="risk-score"
                style={{ backgroundColor: getRiskColor(crypto.risk_score) }}
              >
                {crypto.risk_score}
              </div>
            </div>
            
            <div className="crypto-details">
              <div className="price-info">
                <span className="price">{formatPrice(crypto.price)}</span>
                <span className={`price-change ${crypto.price_change_24h >= 0 ? 'positive' : 'negative'}`}>
                  {crypto.price_change_24h >= 0 ? '+' : ''}{crypto.price_change_24h.toFixed(2)}%
                </span>
              </div>
              
              <div className="market-info">
                <div className="market-cap">
                  <span className="label">Market Cap:</span>
                  <span className="value">{formatMarketCap(crypto.market_cap)}</span>
                </div>
                <div className="volume">
                  <span className="label">24h Volume:</span>
                  <span className="value">{formatMarketCap(crypto.volume_24h)}</span>
                </div>
              </div>
              
              <div className="risk-level">
                <span className="label">Risk Level:</span>
                <span 
                  className="risk-level-badge"
                  style={{ backgroundColor: getRiskColor(crypto.risk_score) }}
                >
                  {crypto.risk_level}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CryptoList;
