'use client';

import Link from 'next/link';
import { useState } from 'react';
import { isAddress } from 'viem';
import { connectWallet, ensurePolygonNetwork, sendPol, sendUsdc } from '@/lib/polygon';

export function PayLinkClient({ amount, asset, to }: { amount: string; asset: string; to: string }) {
  const normalizedAsset = (asset || 'POL').toUpperCase();
  const [address, setAddress] = useState<string | null>(null);
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState<'success' | 'error' | ''>('');
  const [paying, setPaying] = useState(false);

  async function connect() {
    try {
      const wallet = await connectWallet();
      await ensurePolygonNetwork();
      setAddress(wallet.address);
      setStatus('Wallet connected.');
      setStatusType('success');
    } catch {
      setStatus('Wallet connection failed.');
      setStatusType('error');
    }
  }

  async function payNow() {
    if (!address) {
      setStatus('Connect your wallet first.');
      setStatusType('error');
      return;
    }
    if (!isAddress(to)) {
      setStatus('This payment link does not contain a valid recipient address.');
      setStatusType('error');
      return;
    }
    if (!amount || Number(amount) <= 0) {
      setStatus('This payment link has an invalid amount.');
      setStatusType('error');
      return;
    }
    try {
      setPaying(true);
      await ensurePolygonNetwork();
      const hash = normalizedAsset === 'USDC' ? await sendUsdc(to as `0x${string}`, amount) : await sendPol(to as `0x${string}`, amount);
      setStatus(`Payment submitted. Tx: ${hash}`);
      setStatusType('success');
    } catch {
      setStatus('Payment failed or was rejected.');
      setStatusType('error');
    } finally {
      setPaying(false);
    }
  }

  return (
    <div className="page-shell" style={{ padding: '44px 0 90px' }}>
      <div className="dark-shell" style={{ padding: 28 }}>
        <div className="top-nav" style={{ paddingTop: 0 }}>
          <Link href="/" className="brand" style={{ color: 'white' }}>
            <div className="brand-mark">m</div>
            <span>mushee</span>
          </Link>
          <Link href="/dashboard" className="cta-outline">Back to dashboard</Link>
        </div>

        <div className="module-grid" style={{ marginTop: 24 }}>
          <div className="module">
            <h4>Payment Link</h4>
            <div className="balance-box" style={{ background: 'rgba(255,255,255,.06)' }}>
              <div className="balance-label">Pay with link</div>
              <h3 style={{ marginBottom: 8 }}>{amount || '0'} {normalizedAsset}</h3>
              <div className="helper">Recipient</div>
              <div style={{ wordBreak: 'break-all', marginTop: 6 }}>{to || 'Missing recipient address'}</div>
            </div>
            {status ? <div className={`notice ${statusType}`} style={{ marginTop: 14 }}>{status}</div> : null}
          </div>
          <div className="module">
            <h4>Actions</h4>
            <div className="action-row">
              <button className="action-button" onClick={connect}>Connect Wallet</button>
              <button className="action-button primary" onClick={payNow} disabled={paying}>{paying ? 'Paying...' : 'Pay Now'}</button>
            </div>
            <div className="spacer" />
            <div className="helper">Connected wallet</div>
            <div className="dashboard-input" style={{ wordBreak: 'break-all' }}>{address || 'Not connected yet'}</div>
            <div className="notice" style={{ marginTop: 16 }}>This route pays directly from the connected wallet on Polygon mainnet.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
