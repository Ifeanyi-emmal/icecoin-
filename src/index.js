const { connection } = require('./solana');

async function getSolanaBalance(pubkey) {
  const balance = await connection.getBalance(pubkey);
  return balance;
}

module.exports = { getSolanaBalance };
