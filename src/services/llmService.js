const { GoogleGenerativeAI } = require("@google/generative-ai");
const { SYSTEM_PROMPT } = require('../config/constants');

// Add this log to your terminal to verify the key is loading
console.log("Loading Gemini Key..."); 
if (!process.env.GEMINI_API_KEY) {
    console.error("❌ ERROR: GEMINI_API_KEY is missing from .env!");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const getAgentResponse = async (userMessage, history) => {
    // Try using "gemini-1.5-flash-latest" or just "gemini-1.5-flash"
    // Also, ensure you are using the latest version of the @google/generative-ai library
    // const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
    // const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    
    const chatHistory = history.map(m => `${m.role}: ${m.content}`).join('\n');
    const fullPrompt = `${SYSTEM_PROMPT}\n\nHistory:\n${chatHistory}\n\nScammer: ${userMessage}`;

    const result = await model.generateContent(fullPrompt);
    const text = result.response.text();
    
    // Clean JSON if LLM adds markdown backticks
    return JSON.parse(text.replace(/```json|```/g, ""));
};

module.exports = { getAgentResponse };