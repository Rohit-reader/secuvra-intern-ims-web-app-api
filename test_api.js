
const fetch = require('node-fetch');

async function testCreate() {
    const token = 'YOUR_TOKEN_HERE'; // I need to get this from logs or common location
    const res = await fetch('http://localhost:3001/customers', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            fullName: 'Test Customer ' + Date.now(),
            email: 'test@example.com'
        })
    });
    console.log('Status:', res.status);
    console.log('Body:', await res.json());
}
// Skip for now as I don't have the token.
