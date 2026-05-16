const { PublicKey } = require('@solana/web3.js');
const { getSolanaBalance } = require('../src/index');

(async () => {
  try {
    // Example test public key (replace with a real one)
    const pubkey = new PublicKey('11111111111111111111111111111111');
    const balance = await getSolanaBalance(pubkey);
    console.log(`Test public key balance: ${balance}`);
  } catch (error) {
    console.error('Test failed:', error.message);
    process.exit(1);
  }
})();
