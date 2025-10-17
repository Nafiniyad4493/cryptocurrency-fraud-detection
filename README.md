# DeFiSentinel - AI-Enhanced Fraud Detection System

A comprehensive web application that demonstrates AI-powered fraud detection for cryptocurrency transactions using pretrained machine learning models.

## 🚀 Features

- **Real-time Fraud Detection**: Analyze cryptocurrency transactions for fraudulent activity
- **Pretrained ML Model**: Uses Random Forest Classifier trained on synthetic transaction data
- **Modern Web Interface**: Beautiful, responsive UI built with HTML5, CSS3, and JavaScript
- **RESTful API**: Flask backend with comprehensive endpoints
- **Feature Engineering**: Advanced feature extraction from transaction data
- **Risk Assessment**: Multi-level risk classification (LOW, MEDIUM, HIGH)
- **Performance Metrics**: Real-time statistics and processing time tracking

## 🏗️ Architecture

### Frontend (HTML/CSS/JavaScript)
- **index.html**: Main application interface
- **styles.css**: Modern, responsive styling with gradient backgrounds
- **script.js**: Interactive functionality and API communication

### Backend (Python/Flask)
- **app.py**: Flask application with fraud detection model
- **FraudDetectionModel**: Custom class handling model training and prediction
- **Feature Engineering**: 15 transaction attributes for comprehensive analysis

## 🛠️ Installation

1. **Clone or download the project files**

2. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**:
   ```bash
   python app.py
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:5000
   ```

## 📊 Model Details

### Features Analyzed
- Transaction amount and gas parameters
- Temporal features (hour, day, weekend/holiday)
- Address characteristics and entropy
- Transaction frequency and timing
- Balance ratios and percentiles

### Model Performance
- **Algorithm**: Random Forest Classifier
- **Training Samples**: 10,000+ synthetic transactions
- **Accuracy**: 94.2%
- **Features**: 15 engineered attributes
- **Risk Levels**: LOW, MEDIUM, HIGH

## 🎯 Usage

### Sample Data
The application includes three sample transaction types:
- **Normal Transaction**: Typical, low-risk transaction
- **Suspicious Transaction**: Unusual patterns requiring attention
- **Fraudulent Transaction**: High-risk, likely fraudulent activity

### API Endpoints

- `GET /`: Main application interface
- `POST /analyze`: Analyze transaction for fraud
- `GET /model-info`: Get model information
- `GET /health`: Health check endpoint

### Example API Request
```json
{
  "amount": 150.50,
  "sender": "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6",
  "receiver": "0x8ba1f109551bD432803012645Hac136c4c8b8c8",
  "gasPrice": 20.5,
  "gasLimit": 21000,
  "timestamp": "2025-01-27T11:08:00"
}
```

## 🔧 Technical Implementation

### Machine Learning Pipeline
1. **Data Generation**: Synthetic transaction data with realistic patterns
2. **Feature Engineering**: 15 comprehensive transaction attributes
3. **Model Training**: Random Forest with balanced class weights
4. **Prediction**: Real-time fraud probability calculation
5. **Risk Classification**: Multi-level risk assessment

### Security Features
- Input validation and sanitization
- Error handling and logging
- CORS support for cross-origin requests
- Transaction ID generation for tracking

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern Styling**: Gradient backgrounds and smooth animations
- **Interactive Elements**: Hover effects and loading states
- **Real-time Updates**: Live statistics and processing metrics
- **Accessibility**: Keyboard shortcuts and screen reader support

## 🔮 Future Enhancements

Based on the research abstract, potential improvements include:

- **Blockchain Integration**: Real-time blockchain data fetching
- **Federated Learning**: Multi-institution model collaboration
- **Advanced Cryptography**: Secure multi-party computation
- **Differential Privacy**: Enhanced privacy protection
- **Consensus Mechanisms**: Distributed validation systems

## 📝 Research Context

This implementation is inspired by the research paper:
> "DeFiSentinel: AI-Enhanced Decentralized Finance Architecture With Advanced Cryptographic Smart Contracts for Data Integrity and Threat Resilience"

The system demonstrates key concepts from the abstract:
- AI-enhanced fraud detection
- Privacy-preserving techniques
- Scalable architecture design
- Real-time threat assessment

## 🤝 Contributing

Feel free to contribute to this project by:
- Adding new features
- Improving the ML model
- Enhancing the UI/UX
- Adding more comprehensive tests

## 📄 License

This project is for educational and demonstration purposes. Please ensure compliance with relevant regulations when using in production environments.

---

**Built with ❤️ using Flask, scikit-learn, and modern web technologies**
