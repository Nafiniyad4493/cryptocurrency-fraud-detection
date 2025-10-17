class FraudDetectionApp {
    constructor() {
        this.totalTransactions = 0;
        this.fraudDetected = 0;
        this.accuracyRate = 94.2;
        this.avgProcessingTime = 0;
        this.processingTimes = [];
        
        this.initializeApp();
    }

    initializeApp() {
        this.setupEventListeners();
        this.updateStats();
        this.setCurrentTimestamp();
    }

    setupEventListeners() {
        const form = document.getElementById('transactionForm');
        form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        
        // Auto-generate sample data
        this.addSampleDataButtons();
    }

    addSampleDataButtons() {
        const form = document.getElementById('transactionForm');
        const sampleButtons = document.createElement('div');
        sampleButtons.className = 'sample-buttons';
        sampleButtons.innerHTML = `
            <button type="button" class="sample-btn" onclick="app.loadSampleData('normal')">
                <i class="fas fa-check-circle"></i> Normal Transaction
            </button>
            <button type="button" class="sample-btn" onclick="app.loadSampleData('suspicious')">
                <i class="fas fa-exclamation-triangle"></i> Suspicious Transaction
            </button>
            <button type="button" class="sample-btn" onclick="app.loadSampleData('fraudulent')">
                <i class="fas fa-times-circle"></i> Fraudulent Transaction
            </button>
        `;
        
        // Add CSS for sample buttons
        const style = document.createElement('style');
        style.textContent = `
            .sample-buttons {
                display: flex;
                gap: 10px;
                margin-bottom: 20px;
                flex-wrap: wrap;
            }
            .sample-btn {
                background: #f8f9fa;
                border: 2px solid #e1e5e9;
                padding: 10px 15px;
                border-radius: 8px;
                cursor: pointer;
                font-size: 0.9rem;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                gap: 8px;
            }
            .sample-btn:hover {
                background: #667eea;
                color: white;
                border-color: #667eea;
            }
        `;
        document.head.appendChild(style);
        
        form.insertBefore(sampleButtons, form.firstChild);
    }

    loadSampleData(type) {
        const samples = {
            normal: {
                amount: 150.50,
                sender: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
                receiver: '0x8ba1f109551bD432803012645Hac136c4c8b8c8',
                gasPrice: 20.5,
                gasLimit: 21000
            },
            suspicious: {
                amount: 50000.00,
                sender: '0x0000000000000000000000000000000000000000',
                receiver: '0x8ba1f109551bD432803012645Hac136c4c8b8c8',
                gasPrice: 100.0,
                gasLimit: 50000
            },
            fraudulent: {
                amount: 999999.99,
                sender: '0x1234567890abcdef1234567890abcdef12345678',
                receiver: '0xabcdef1234567890abcdef1234567890abcdef12',
                gasPrice: 1.0,
                gasLimit: 1000000
            }
        };

        const sample = samples[type];
        document.getElementById('amount').value = sample.amount;
        document.getElementById('sender').value = sample.sender;
        document.getElementById('receiver').value = sample.receiver;
        document.getElementById('gasPrice').value = sample.gasPrice;
        document.getElementById('gasLimit').value = sample.gasLimit;
        this.setCurrentTimestamp();
    }

    setCurrentTimestamp() {
        const now = new Date();
        const timestamp = now.toISOString().slice(0, 16);
        document.getElementById('timestamp').value = timestamp;
    }

    async handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const transactionData = Object.fromEntries(formData.entries());
        
        // Show loading state
        const submitBtn = e.target.querySelector('.detect-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<div class="loading"></div> Analyzing...';
        submitBtn.disabled = true;
        
        try {
            const startTime = performance.now();
            const result = await this.analyzeTransaction(transactionData);
            const endTime = performance.now();
            const processingTime = Math.round(endTime - startTime);
            
            this.processingTimes.push(processingTime);
            this.updateProcessingTime();
            
            this.displayResults(result, processingTime);
            this.updateStats();
            
        } catch (error) {
            this.showAlert('Error analyzing transaction: ' + error.message, 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    async analyzeTransaction(transactionData) {
        // Simulate API call to Python backend
        const response = await fetch('/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(transactionData)
        });

        if (!response.ok) {
            throw new Error('Failed to analyze transaction');
        }

        return await response.json();
    }

    displayResults(result, processingTime) {
        const resultsPanel = document.getElementById('resultsPanel');
        const riskValue = document.getElementById('riskValue');
        const confidenceValue = document.getElementById('confidenceValue');
        const modelValue = document.getElementById('modelValue');
        const timeValue = document.getElementById('timeValue');
        
        // Update risk level
        riskValue.textContent = result.risk_level;
        riskValue.className = `risk-value ${result.risk_level.toLowerCase()}`;
        
        // Update confidence
        confidenceValue.textContent = `${result.confidence}%`;
        
        // Update model info
        modelValue.textContent = result.model_used;
        
        // Update processing time
        timeValue.textContent = `${processingTime}ms`;
        
        // Show results panel
        resultsPanel.style.display = 'block';
        resultsPanel.scrollIntoView({ behavior: 'smooth' });
        
        // Update stats
        this.totalTransactions++;
        if (result.risk_level === 'HIGH') {
            this.fraudDetected++;
        }
    }

    updateStats() {
        document.getElementById('totalTransactions').textContent = this.totalTransactions;
        document.getElementById('fraudDetected').textContent = this.fraudDetected;
        document.getElementById('accuracyRate').textContent = `${this.accuracyRate}%`;
    }

    updateProcessingTime() {
        if (this.processingTimes.length > 0) {
            const avg = this.processingTimes.reduce((a, b) => a + b, 0) / this.processingTimes.length;
            this.avgProcessingTime = Math.round(avg);
            document.getElementById('avgProcessingTime').textContent = `${this.avgProcessingTime}ms`;
        }
    }

    showAlert(message, type = 'info') {
        const alert = document.createElement('div');
        alert.className = `alert ${type}`;
        alert.textContent = message;
        
        const container = document.querySelector('.main-content');
        container.insertBefore(alert, container.firstChild);
        
        setTimeout(() => {
            alert.remove();
        }, 5000);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new FraudDetectionApp();
});

// Add some utility functions for demo purposes
function generateRandomAddress() {
    const chars = '0123456789abcdef';
    let result = '0x';
    for (let i = 0; i < 40; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
    }
    return result;
}

function generateRandomAmount() {
    return (Math.random() * 10000).toFixed(2);
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
        document.getElementById('transactionForm').dispatchEvent(new Event('submit'));
    }
});
