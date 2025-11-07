import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import Header from './components/Header';
import CryptoList from './components/CryptoList';
import CryptoDetail from './components/CryptoDetail';
import RiskAnalysis from './components/RiskAnalysis';
import SearchBar from './components/SearchBar';

function App() {
  const [cryptos, setCryptos] = useState([]);
  const [selectedCrypto, setSelectedCrypto] = useState(null);
  const [riskAnalysis, setRiskAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  useEffect(() => {
    fetchCryptos();
    fetchRiskAnalysis();
  }, []);

  const fetchCryptos = async () => {
    try {
      const response = await axios.get('/api/crypto/all');
      setCryptos(response.data.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch cryptocurrency data');
      setLoading(false);
    }
  };

  const fetchRiskAnalysis = async () => {
    try {
      const response = await axios.get('/api/risk-analysis');
      setRiskAnalysis(response.data.data);
    } catch (err) {
      console.error('Failed to fetch risk analysis:', err);
    }
  };

  const fetchCryptoDetail = async (symbol) => {
    try {
      const response = await axios.get(`/api/crypto/${symbol}`);
      setSelectedCrypto(response.data.data);
    } catch (err) {
      setError('Failed to fetch cryptocurrency details');
    }
  };

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setShowSearchResults(false);
      return;
    }

    try {
      const response = await axios.get(`/api/crypto/search?q=${encodeURIComponent(query)}`);
      setSearchResults(response.data.data);
      setShowSearchResults(true);
    } catch (err) {
      setError('Search failed');
    }
  };

  const handleCryptoSelect = (crypto) => {
    fetchCryptoDetail(crypto.symbol);
    setShowSearchResults(false);
  };

  const getRiskColor = (score) => {
    if (score < 30) return '#4CAF50'; // Green
    if (score < 50) return '#FF9800'; // Orange
    if (score < 70) return '#FF5722'; // Red
    return '#D32F2F'; // Dark Red
  };

  return (
    <div className="App">
      <Header />
      
      <div className="main-container">
        <div className="sidebar">
          <SearchBar onSearch={handleSearch} />
          
          {showSearchResults && (
            <div className="search-results">
              <h3>Search Results</h3>
              {searchResults.map((crypto) => (
                <div 
                  key={crypto.symbol} 
                  className="search-result-item"
                  onClick={() => handleCryptoSelect(crypto)}
                >
                  <span className="crypto-name">{crypto.name}</span>
                  <span className="risk-badge" style={{ backgroundColor: getRiskColor(crypto.risk_score) }}>
                    {crypto.risk_score}
                  </span>
                </div>
              ))}
            </div>
          )}

          {riskAnalysis && (
            <RiskAnalysis data={riskAnalysis} />
          )}
        </div>

        <div className="content">
          {loading && <div className="loading">Loading cryptocurrency data...</div>}
          
          {error && <div className="error">{error}</div>}
          
          {selectedCrypto ? (
            <CryptoDetail 
              crypto={selectedCrypto} 
              onBack={() => setSelectedCrypto(null)}
            />
          ) : (
            <CryptoList 
              cryptos={cryptos} 
              onCryptoSelect={handleCryptoSelect}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
