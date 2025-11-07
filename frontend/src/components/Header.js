import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">
          <span className="crypto-icon"></span>
          Crypto Risk Analyzer
        </h1>
        <p className="header-subtitle">
          Analyze cryptocurrency risks and make informed investment decisions
        </p>
      </div>
    </header>
  );
};

export default Header;
