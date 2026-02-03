const extractData = (text) => {
    const upiRegex = /[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}/g;
    const urlRegex = /https?:\/\/[^\s]+/g;
    const bankRegex = /\b\d{9,18}\b/g;

    return {
        upi_ids: text.match(upiRegex) || [],
        bank_accounts: text.match(bankRegex) || [],
        phishing_urls: text.match(urlRegex) || []
    };
};

module.exports = { extractData };