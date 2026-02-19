const fs = require('fs');
const path = require('path');
const https = require('https');

// Load env
const envPath = path.resolve(process.cwd(), '.env.local');
let apiKey = '';
try {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/GOOGLE_GENERATIVE_AI_API_KEY=(.*)/);
  if (match && match[1]) {
    apiKey = match[1].trim();
  }
} catch (e) {
  console.error('Could not read .env.local');
  process.exit(1);
}

if (!apiKey) {
  console.error('API Key not found in .env.local');
  process.exit(1);
}

const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

https.get(url, (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      if (json.models) {
        const modelNames = json.models.map(m => m.name);
        console.log('Models found:', modelNames);
        fs.writeFileSync('models.json', JSON.stringify(json, null, 2));
      } else {
        console.log('No models found in response:', data);
      }
    } catch (e) {
      console.error('Parse Error:', e.message);
      console.log('Raw Data:', data);
    }
  });
}).on('error', (e) => {
  console.error('Network Error:', e.message);
});
