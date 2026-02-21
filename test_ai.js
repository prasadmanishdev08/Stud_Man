const { google } = require('@ai-sdk/google');
const { generateText } = require('ai');
require('dotenv').config({ path: '.env.local' });

async function testAI() {
    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    if (!apiKey) {
        console.error('Missing GOOGLE_GENERATIVE_AI_API_KEY in .env.local');
        return;
    }

    console.log('Testing AI with key:', apiKey.substring(0, 10) + '...');

    const models = ['gemini-2.0-flash'];

    for (const modelId of models) {
        try {
            console.log(`\nAttempting with model: ${modelId}`);
            const { text } = await generateText({
                model: google(modelId),
                prompt: 'say hello',
            });
            console.log(`Success with ${modelId}:`, text);
            return; // Stop if we find a working one
        } catch (error) {
            console.error(`Error with ${modelId}:`, error.message);
        }
    }
}

testAI();
