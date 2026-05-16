const { Connection, clusterApiUrl } = require('@solana/web3.js');

// Set up a Solana connection
const connection = new Connection(clusterApiUrl('devnet'), 'confirmed');

module.exports = { connection };
