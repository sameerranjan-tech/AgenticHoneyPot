const mongoose = require('mongoose');

const ConversationSchema = new mongoose.Schema({
    // A unique ID to track a specific chat with a scammer
    conversation_id: { 
        type: String, 
        required: true, 
        unique: true 
    },
    
    // Array to store the full chat history for multi-turn evaluation
    messages: [
        {
            role: { type: String, enum: ['user', 'assistant', 'system'] },
            content: { type: String },
            timestamp: { type: Date, default: Date.now }
        }
    ],

    // This stores the "Intelligence" your Agent extracts
    extracted_intelligence: {
        upi_ids: [{ type: String }],
        bank_accounts: [{ type: String }],
        phishing_urls: [{ type: String }]
    },

    // Metrics for the hackathon leaderboard
    metrics: {
        turn_count: { type: Number, default: 0 },
        engagement_duration_ms: { type: Number, default: 0 },
        last_updated: { type: Date, default: Date.now }
    }
}, { timestamps: true });

// Export the model so the controller can use it
module.exports = mongoose.model('Conversation', ConversationSchema);