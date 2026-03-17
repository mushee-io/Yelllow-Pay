# YellowPay by Mushee

A Next.js app for a pre-landing page and Polygon mainnet wallet flow.

## What is included

- Pre-landing homepage
- Dashboard route with:
  - MetaMask/injected wallet connect
  - POL balance on Polygon mainnet
  - Native Polygon USDC balance
  - Send POL or USDC to any wallet address
  - Receive view with address + QR code
  - Pay-by-link generator and payer route
- External links wired for Trade on Yellow and Visit Mushee
- Footer social links for X, YouTube, and Telegram

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Notes

- The app is configured for Polygon mainnet.
- The dashboard uses the native Polygon USDC contract address from Circle docs.
- Wallet connect uses the browser's injected wallet, such as MetaMask.
