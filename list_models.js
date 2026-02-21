const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config({ path: '.env.local' });

async function listModels() {
    try {
        const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY);
        // There is no direct listModels in the high level SDK often, but we can try the REST approach or check the client
        // Actually, let's just try a direct fetch to the endpoint
        const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        const data = await response.json();

        const fs = require('fs');
        fs.writeFileSync('models_list.json', JSON.stringify(data, null, 2));
        console.log('Model list saved to models_list.json');
    } catch (error) {
        console.error('Error:', error);
    }
}

listModels();
