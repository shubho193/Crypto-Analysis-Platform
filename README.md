# Crypto Risk Analysis Platform

A comprehensive platform that helps investors analyze cryptocurrency risks and make informed investment decisions. The platform provides detailed risk scoring based on multiple factors including volatility, liquidity, social sentiment, technical analysis, and fundamental analysis.

##  Features

- **Comprehensive Risk Scoring**: Advanced algorithm that calculates risk scores based on multiple weighted factors
- **Real-time Data**: Live cryptocurrency data with price movements and market metrics
- **Interactive Charts**: Visual representation of price history and risk factor breakdowns
- **Search Functionality**: Find cryptocurrencies by name or symbol
- **Market Analysis**: Overall market risk assessment and sentiment analysis
- **Responsive Design**: Modern, mobile-friendly interface

##  Architecture

- **Frontend**: React.js with modern UI components and charts
- **Backend**: Flask API with comprehensive risk analysis algorithms
- **Data**: Dummy cryptocurrency data for demonstration purposes

##  Project Structure

`
DevOps Project/
 backend/                 # Flask API server
    app.py              # Main Flask application
    requirements.txt    # Python dependencies
    README.md          # Backend documentation
 frontend/               # React.js application
    public/            # Static files
    src/              # React components and logic
       components/   # Reusable UI components
       App.js        # Main application component
       index.js      # Application entry point
    package.json      # Node.js dependencies
    README.md         # Frontend documentation
 README.md             # This file
`

##  Installation & Setup

### Prerequisites
- Python 3.7+
- Node.js 14+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
`ash
cd backend
`

2. Install Python dependencies:
`ash
pip install -r requirements.txt
`

3. Run the Flask server:
`ash
python app.py
`

The API will be available at http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:
`ash
cd frontend
`

2. Install Node.js dependencies:
`ash
npm install
`

3. Start the React development server:
`ash
npm start
`

The application will be available at http://localhost:3000

##  Risk Scoring Algorithm

The risk score is calculated using a weighted combination of multiple factors:

- **Volatility (25%)**: Price fluctuation analysis
- **Liquidity (20%)**: Trading volume and market depth
- **Price Stability (20%)**: Historical price consistency
- **Social Sentiment (15%)**: Community sentiment analysis
- **Technical Analysis (10%)**: Chart patterns and indicators
- **Fundamental Analysis (10%)**: Project fundamentals and team

### Risk Levels
- **Low Risk**: 0-29 (Green)
- **Medium Risk**: 30-49 (Orange)
- **High Risk**: 50-69 (Red)
- **Very High Risk**: 70-100 (Dark Red)

##  API Endpoints

- GET /api/crypto/all - Get all cryptocurrencies with risk scores
- GET /api/crypto/<symbol> - Get detailed information for a specific crypto
- GET /api/crypto/search?q=<query> - Search cryptocurrencies
- GET /api/risk-analysis - Get overall market risk analysis
- GET /api/health - Health check endpoint

##  UI Components

- **Header**: Application branding and navigation
- **SearchBar**: Cryptocurrency search functionality
- **CryptoList**: Grid display of all cryptocurrencies with risk scores
- **CryptoDetail**: Detailed view with charts and metrics
- **RiskAnalysis**: Market overview and risk distribution

##  Getting Started

1. Clone the repository
2. Set up both backend and frontend as described above
3. Start both servers
4. Open http://localhost:3000 in your browser
5. Explore different cryptocurrencies and their risk profiles

##  Future Enhancements

- Real-time data integration with crypto APIs
- Portfolio risk analysis
- Alert system for risk threshold breaches
- Historical risk trend analysis
- User authentication and portfolio tracking
- Advanced technical indicators
- Social media sentiment analysis integration

##  Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

##  License

This project is for educational and demonstration purposes.
