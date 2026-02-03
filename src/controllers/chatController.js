const Conversation = require('../models/Conversation');
const { detectScamIntent } = require('../utils/scamClassifier');
const { getAgentResponse } = require('../services/llmService');
const { extractData } = require('../services/extractor');

exports.analyzeMessage = async (req, res) => {
    const { message, conversation_id } = req.body;
    const startTime = Date.now();

    try {
        let conv = await Conversation.findOne({ conversation_id }) || new Conversation({ conversation_id });

        const isScam = detectScamIntent(message);
        const aiResult = await getAgentResponse(message, conv.messages);
        const manualIntel = extractData(message);

        // Merge intelligence
        const combinedIntel = {
            upi_ids: [...new Set([...aiResult.extracted_intelligence.upi_ids, ...manualIntel.upi_ids])],
            bank_accounts: [...new Set([...aiResult.extracted_intelligence.bank_accounts, ...manualIntel.bank_accounts])],
            phishing_urls: [...new Set([...aiResult.extracted_intelligence.phishing_urls, ...manualIntel.phishing_urls])]
        };

        conv.messages.push({ role: 'user', content: message });
        conv.messages.push({ role: 'assistant', content: aiResult.reply });
        conv.turn_count += 1;
        await conv.save();

        res.json({
            scam_detected: isScam,
            agent_response: aiResult.reply,
            extracted_intelligence: combinedIntel,
            metrics: {
                turn_count: conv.turn_count,
                latency_ms: Date.now() - startTime
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};