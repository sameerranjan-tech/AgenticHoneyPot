const { SCAM_KEYWORDS } = require('../config/constants');

const detectScamIntent = (text) => {
    const content = text.toLowerCase();
    return SCAM_KEYWORDS.some(word => content.includes(word));
};

module.exports = { detectScamIntent };