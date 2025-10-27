// Script para probar los pings localmente
const https = require('https');

const apps = [
  {
    name: 'Chat App',
    url: 'https://chat-node-js-2u1m.onrender.com',
    healthUrl: 'https://chat-node-js-2u1m.onrender.com/health'
  },
  {
    name: 'Craft-It Backend', 
    url: 'https://link-shortener-backend-1u0r.onrender.com',
    healthUrl: 'https://link-shortener-backend-1u0r.onrender.com/health'
  }
];

async function pingApp(app) {
  return new Promise((resolve) => {
    const startTime = Date.now();
    
    // Primero intenta /health
    const req = https.get(app.healthUrl, (res) => {
      const responseTime = Date.now() - startTime;
      console.log(`✅ ${app.name}: Status ${res.statusCode} - ${responseTime}ms`);
      resolve(true);
    });

    req.on('error', () => {
      // Si falla /health, intenta la raíz
      const fallbackReq = https.get(app.url, (res) => {
        const responseTime = Date.now() - startTime;
        console.log(`✅ ${app.name} (fallback): Status ${res.statusCode} - ${responseTime}ms`);
        resolve(true);
      });

      fallbackReq.on('error', (err) => {
        console.log(`❌ ${app.name}: Error - ${err.message}`);
        resolve(false);
      });

      fallbackReq.setTimeout(10000);
    });

    req.setTimeout(10000);
  });
}

async function testPings() {
  console.log('🚀 Testing pings to apps...\n');
  
  for (const app of apps) {
    await pingApp(app);
  }
  
  console.log('\n✨ Test completed!');
}

testPings();