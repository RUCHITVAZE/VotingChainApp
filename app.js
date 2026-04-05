const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(express.static('public'));

// Root route → serve home.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'home.html'));
});

// Serve contract ABI + address to frontend
app.get('/contract', (req, res) => {
  try {
    const built = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'build/contracts/Contest.json'), 'utf8')
    );
    const networks = built.networks;
    const networkId = Object.keys(networks)[0];
    res.json({
      abi: built.abi,
      address: networks[networkId].address
    });
  } catch (e) {
    res.status(500).json({ error: 'Contract not deployed yet. Run: truffle migrate' });
  }
});

app.listen(3000, () => console.log('VoteChain running at http://localhost:3000'));