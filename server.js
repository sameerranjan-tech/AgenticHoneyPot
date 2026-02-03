const app = require('./src/app');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
    console.log(`-----------------------------------------------`);
    console.log(`🚀 Agentic Honey-Pot is LIVE on Port: ${PORT}`);
    console.log(`🛠️ Mode: Development`);
    console.log(`🔗 Health Check: http://localhost:${PORT}/`);
    console.log(`📂 API Endpoint: http://localhost:${PORT}/api/analyze`);
    console.log(`-----------------------------------------------`);
});