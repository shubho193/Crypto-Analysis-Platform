import React, { useState } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit}>
        <div className="search-input-container">
          <input
            type="text"
            placeholder="Search cryptocurrencies..."
            value={query}
            onChange={handleChange}
            className="search-input"
          />
          <button type="submit" className="search-button">
            
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
