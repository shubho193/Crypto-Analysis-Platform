from flask import Flask, jsonify, request
from flask_cors import CORS
import json
import random
from datetime import datetime, timedelta
import math

app = Flask(__name__)
CORS(app)

# Dummy crypto data
CRYPTO_DATA = {
    "bitcoin": {
        "name": "Bitcoin",
        "symbol": "BTC",
        "price": 45000,
        "market_cap": 850000000000,
        "volume_24h": 25000000000,
        "price_change_24h": 2.5,
        "price_change_7d": -5.2,
        "price_change_30d": 15.8,
        "volatility": 0.65,
        "liquidity_score": 0.95,
        "social_sentiment": 0.72,
        "technical_score": 0.68,
        "fundamental_score": 0.85
    },
    "ethereum": {
        "name": "Ethereum",
        "symbol": "ETH",
        "price": 3200,
        "market_cap": 385000000000,
        "volume_24h": 18000000000,
        "price_change_24h": 1.8,
        "price_change_7d": -3.5,
        "price_change_30d": 22.3,
        "volatility": 0.72,
        "liquidity_score": 0.92,
        "social_sentiment": 0.78,
        "technical_score": 0.75,
        "fundamental_score": 0.88
    },
    "cardano": {
        "name": "Cardano",
        "symbol": "ADA",
        "price": 0.45,
        "market_cap": 15000000000,
        "volume_24h": 800000000,
        "price_change_24h": -2.1,
        "price_change_7d": -8.5,
        "price_change_30d": -12.3,
        "volatility": 0.85,
        "liquidity_score": 0.78,
        "social_sentiment": 0.65,
        "technical_score": 0.45,
        "fundamental_score": 0.72
    },
    "solana": {
        "name": "Solana",
        "symbol": "SOL",
        "price": 95,
        "market_cap": 40000000000,
        "volume_24h": 1200000000,
        "price_change_24h": 4.2,
        "price_change_7d": 12.5,
        "price_change_30d": 35.8,
        "volatility": 0.88,
        "liquidity_score": 0.82,
        "social_sentiment": 0.85,
        "technical_score": 0.82,
        "fundamental_score": 0.75
    },
    "dogecoin": {
        "name": "Dogecoin",
        "symbol": "DOGE",
        "price": 0.08,
        "market_cap": 11000000000,
        "volume_24h": 600000000,
        "price_change_24h": -5.5,
        "price_change_7d": -15.2,
        "price_change_30d": -25.8,
        "volatility": 0.95,
        "liquidity_score": 0.85,
        "social_sentiment": 0.45,
        "technical_score": 0.25,
        "fundamental_score": 0.35
    }
}

def calculate_risk_score(crypto_data):
    """Calculate comprehensive risk score based on multiple factors"""
    
    # Weighted factors for risk calculation
    weights = {
        'volatility': 0.25,
        'liquidity': 0.20,
        'price_stability': 0.20,
        'social_sentiment': 0.15,
        'technical': 0.10,
        'fundamental': 0.10
    }
    
    # Calculate price stability (lower is better)
    price_changes = [
        abs(crypto_data['price_change_24h']),
        abs(crypto_data['price_change_7d']),
        abs(crypto_data['price_change_30d'])
    ]
    price_stability = 1 - (sum(price_changes) / 300)  # Normalize to 0-1
    price_stability = max(0, min(1, price_stability))
    
    # Calculate weighted risk score (0-100, higher = more risky)
    risk_score = (
        crypto_data['volatility'] * weights['volatility'] +
        (1 - crypto_data['liquidity_score']) * weights['liquidity'] +
        (1 - price_stability) * weights['price_stability'] +
        (1 - crypto_data['social_sentiment']) * weights['social_sentiment'] +
        (1 - crypto_data['technical_score']) * weights['technical'] +
        (1 - crypto_data['fundamental_score']) * weights['fundamental']
    ) * 100
    
    return round(risk_score, 2)

def get_risk_level(score):
    """Convert risk score to risk level"""
    if score < 30:
        return "Low Risk"
    elif score < 50:
        return "Medium Risk"
    elif score < 70:
        return "High Risk"
    else:
        return "Very High Risk"

@app.route('/api/crypto/all', methods=['GET'])
def get_all_crypto():
    """Get all crypto data with risk scores"""
    result = []
    
    for symbol, data in CRYPTO_DATA.items():
        risk_score = calculate_risk_score(data)
        risk_level = get_risk_level(risk_score)
        
        crypto_info = {
            'symbol': symbol,
            'name': data['name'],
            'ticker': data['symbol'],
            'price': data['price'],
            'market_cap': data['market_cap'],
            'volume_24h': data['volume_24h'],
            'price_change_24h': data['price_change_24h'],
            'price_change_7d': data['price_change_7d'],
            'price_change_30d': data['price_change_30d'],
            'risk_score': risk_score,
            'risk_level': risk_level,
            'volatility': data['volatility'],
            'liquidity_score': data['liquidity_score'],
            'social_sentiment': data['social_sentiment'],
            'technical_score': data['technical_score'],
            'fundamental_score': data['fundamental_score']
        }
        result.append(crypto_info)
    
    # Sort by risk score (highest risk first)
    result.sort(key=lambda x: x['risk_score'], reverse=True)
    
    return jsonify({
        'success': True,
        'data': result,
        'total': len(result)
    })

@app.route('/api/crypto/<symbol>', methods=['GET'])
def get_crypto_details(symbol):
    """Get detailed information for a specific crypto"""
    symbol_lower = symbol.lower()
    
    if symbol_lower not in CRYPTO_DATA:
        return jsonify({
            'success': False,
            'error': 'Cryptocurrency not found'
        }), 404
    
    data = CRYPTO_DATA[symbol_lower]
    risk_score = calculate_risk_score(data)
    risk_level = get_risk_level(risk_score)
    
    # Generate historical data for charts
    historical_data = []
    base_price = data['price']
    for i in range(30):
        date = datetime.now() - timedelta(days=29-i)
        # Simulate price movement with some randomness
        price_change = random.uniform(-0.1, 0.1)
        base_price *= (1 + price_change)
        historical_data.append({
            'date': date.strftime('%Y-%m-%d'),
            'price': round(base_price, 2)
        })
    
    crypto_details = {
        'symbol': symbol_lower,
        'name': data['name'],
        'ticker': data['symbol'],
        'price': data['price'],
        'market_cap': data['market_cap'],
        'volume_24h': data['volume_24h'],
        'price_change_24h': data['price_change_24h'],
        'price_change_7d': data['price_change_7d'],
        'price_change_30d': data['price_change_30d'],
        'risk_score': risk_score,
        'risk_level': risk_level,
        'volatility': data['volatility'],
        'liquidity_score': data['liquidity_score'],
        'social_sentiment': data['social_sentiment'],
        'technical_score': data['technical_score'],
        'fundamental_score': data['fundamental_score'],
        'historical_data': historical_data,
        'risk_factors': {
            'volatility_risk': round(data['volatility'] * 100, 1),
            'liquidity_risk': round((1 - data['liquidity_score']) * 100, 1),
            'sentiment_risk': round((1 - data['social_sentiment']) * 100, 1),
            'technical_risk': round((1 - data['technical_score']) * 100, 1),
            'fundamental_risk': round((1 - data['fundamental_score']) * 100, 1)
        }
    }
    
    return jsonify({
        'success': True,
        'data': crypto_details
    })

@app.route('/api/crypto/search', methods=['GET'])
def search_crypto():
    """Search crypto by name or symbol"""
    query = request.args.get('q', '').lower()
    
    if not query:
        return jsonify({
            'success': False,
            'error': 'Search query is required'
        }), 400
    
    results = []
    for symbol, data in CRYPTO_DATA.items():
        if (query in symbol.lower() or 
            query in data['name'].lower() or 
            query in data['symbol'].lower()):
            
            risk_score = calculate_risk_score(data)
            risk_level = get_risk_level(risk_score)
            
            crypto_info = {
                'symbol': symbol,
                'name': data['name'],
                'ticker': data['symbol'],
                'price': data['price'],
                'risk_score': risk_score,
                'risk_level': risk_level
            }
            results.append(crypto_info)
    
    return jsonify({
        'success': True,
        'data': results,
        'total': len(results)
    })

@app.route('/api/risk-analysis', methods=['GET'])
def get_risk_analysis():
    """Get overall market risk analysis"""
    total_coins = len(CRYPTO_DATA)
    risk_scores = [calculate_risk_score(data) for data in CRYPTO_DATA.values()]
    
    avg_risk = sum(risk_scores) / len(risk_scores)
    high_risk_count = len([score for score in risk_scores if score >= 50])
    
    risk_distribution = {
        'low_risk': len([score for score in risk_scores if score < 30]),
        'medium_risk': len([score for score in risk_scores if 30 <= score < 50]),
        'high_risk': len([score for score in risk_scores if 50 <= score < 70]),
        'very_high_risk': len([score for score in risk_scores if score >= 70])
    }
    
    return jsonify({
        'success': True,
        'data': {
            'total_coins': total_coins,
            'average_risk_score': round(avg_risk, 2),
            'high_risk_coins': high_risk_count,
            'risk_distribution': risk_distribution,
            'market_sentiment': 'Bearish' if avg_risk > 50 else 'Bullish'
        }
    })

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'service': 'Crypto Risk Analysis API'
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
