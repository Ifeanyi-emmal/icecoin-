# IceCoin

IceCoin is a JavaScript-based token project built for the Solana blockchain.

## Overview
- Blockchain: Solana
- Language: JavaScript
- Purpose: Example implementation for a launch-ready token project, including CI/CD automation and deployment best practices.

## Features
- Starter code for interacting with the Solana blockchain
- GitHub Actions CI/CD setup
- Deployment workflow

## Directory Structure
```
.
├── .github/
│   └── workflows/
│       ├── deploy.yml
│       └── test.yml
├── src/
│   ├── index.js
│   └── solana.js
├── tests/
│   └── solana.test.js
├── package.json
└── README.md
```

## Setup
1. Clone the repo: `git clone https://github.com/Ifeanyi-emmal/icecoin-.git`
2. Install dependencies: `npm install`
3. Configure your Solana endpoint and credentials

## Scripts
- `npm test` — run tests
- `npm run deploy` — deploy project to Solana (workflow)

---

## License
MIT
