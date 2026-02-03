// src/middleware/auth.js
module.exports = (req, res, next) => {
    // 1. Get the key the user sent in Postman (x-api-key)
    const clientApiKey = req.headers['x-api-key'];

    // 2. Get the key you just wrote in your .env (Sameer2026)
    const serverApiKey = process.env.USER_API_KEY;

    // 3. Compare them
    if (!clientApiKey || clientApiKey !== serverApiKey) {
        return res.status(401).json({ error: "Unauthorized: Invalid API Key" });
    }

    // 4. If they match, let them through!
    next();
};