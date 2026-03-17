'use client';

import Link from 'next/link';
import { useMemo, useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { isAddress } from 'viem';
import { connectWallet, currentWalletState, ensurePolygonNetwork, fetchBalances, getEthereum, sendPol, sendUsdc } from '@/lib/polygon';

function shorten(address?: string | null) {
  if (!address) return 'Not connected';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function useQr(value: string) {
  const [src, setSrc] = useState('');
  useEffect(() => {
    if (!value) return;
    QRCode.toDataURL(value, { width: 320, margin: 1 }).then(setSrc).catch(() => setSrc(''));
  }, [value]);
  return src;
}

const months = ['JUL 2024', 'AUG 2025', 'DEC 2026', 'ACC 2024', 'MAY 2022', 'DEC 2023', 'APR 2024', 'JUN 2024'];

export function DashboardClient({ initialTab = 'send' }: { initialTab?: string }) {
  const [tab, setTab] = useState(initialTab);
  const [asset, setAsset] = useState<'POL' | 'USDC'>('POL');
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [linkAmount, setLinkAmount] = useState('20');
  const [linkAsset, setLinkAsset] = useState<'POL' | 'USDC'>('POL');
  const [linkRecipient, setLinkRecipient] = useState('');
  const [pastedLink, setPastedLink] = useState('');
  const [address, setAddress] = useState<`0x${string}` | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);
  const [balances, setBalances] = useState({ pol: '0.0000', usdc: '0.00' });
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState<'success' | 'error' | ''>('');
  const [sending, setSending] = useState(false);

  async function refreshState() {
    const state = await currentWalletState();
    setAddress(state.address);
    setChainId(state.chainId);
    if (state.address) {
      const nextBalances = await fetchBalances(state.address);
      setBalances(nextBalances);
    }
  }

  useEffect(() => {
    refreshState();
    const eth = getEthereum();
    if (!eth?.on) return;
    const handleAccounts = () => refreshState();
    const handleChain = () => refreshState();
    eth.on('accountsChanged', handleAccounts);
    eth.on('chainChanged', handleChain);
    return () => {
      eth.removeListener?.('accountsChanged', handleAccounts);
      eth.removeListener?.('chainChanged', handleChain);
    };
  }, []);

  const qrValue = useMemo(() => (address ? `polygon:${address}` : 'polygon:'), [address]);
  const qrSrc = useQr(qrValue);

  const paymentLink = useMemo(() => {
    const params = new URLSearchParams();
    if (linkRecipient) params.set('to', linkRecipient);
    if (linkAmount) params.set('amount', linkAmount);
    params.set('asset', linkAsset);
    params.set('label', 'mushee');
    return `/pay?${params.toString()}`;
  }, [linkAmount, linkAsset, linkRecipient]);

  const parsedPasted = useMemo(() => {
    try {
      if (!pastedLink) return null;
      const url = new URL(pastedLink, typeof window !== 'undefined' ? window.location.origin : 'https://example.com');
      return {
        to: url.searchParams.get('to') || '',
        amount: url.searchParams.get('amount') || '',
        asset: (url.searchParams.get('asset') || 'POL').toUpperCase(),
      };
    } catch {
      return null;
    }
  }, [pastedLink]);

  async function handleConnect() {
    try {
      const wallet = await connectWallet();
      setAddress(wallet.address);
      setChainId(wallet.chainId);
      await ensurePolygonNetwork();
      const nextBalances = await fetchBalances(wallet.address);
      setBalances(nextBalances);
      setStatus('Wallet connected on Polygon mainnet.');
      setStatusType('success');
    } catch {
      setStatus('Wallet connection failed. Please make sure MetaMask is installed.');
      setStatusType('error');
    }
  }

  function disconnectUi() {
    setAddress(null);
    setChainId(null);
    setBalances({ pol: '0.0000', usdc: '0.00' });
    setStatus('Wallet disconnected from this session.');
    setStatusType('success');
  }

  async function handleSend() {
    setStatus('');
    if (!address) {
      setStatus('Connect your wallet first.');
      setStatusType('error');
      return;
    }
    if (!recipient || !isAddress(recipient)) {
      setStatus('Enter a valid wallet address to send to.');
      setStatusType('error');
      return;
    }
    if (!amount || Number(amount) <= 0) {
      setStatus('Enter a valid amount.');
      setStatusType('error');
      return;
    }
    try {
      setSending(true);
      await ensurePolygonNetwork();
      const hash = asset === 'POL'
        ? await sendPol(recipient as `0x${string}`, amount)
        : await sendUsdc(recipient as `0x${string}`, amount);
      setStatus(`Payment submitted successfully. Tx: ${hash}`);
      setStatusType('success');
      setAmount('');
      await refreshState();
    } catch {
      setStatus('Transaction failed or was rejected.');
      setStatusType('error');
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="dashboard-page page-shell">
      <div className="dark-shell dashboard-frame">
        <div className="frame-toolbar">
          <div className="brand" style={{ fontSize: 22 }}>
            <div className="brand-mark" style={{ width: 36, height: 36, fontSize: 24 }}>m</div>
            <span>mushee</span>
          </div>
          {address ? (
            <div className="action-row">
              <span className="helper">{shorten(address)}</span>
              <button className="cta-outline" onClick={disconnectUi}>Disconnect</button>
            </div>
          ) : (
            <button className="cta-solid" onClick={handleConnect}>Connect Wallet</button>
          )}
        </div>

        <div className="kicker-grid">
          <div className="kicker-card">
            <h3>YELLOW BANK</h3>
            <div className="helper" style={{ textTransform: 'uppercase', letterSpacing: '.16em' }}>Coming Soon</div>
            <p>Build your business on-chain, DeFi lending, staking, and earning services.</p>
          </div>
          <div className="kicker-card">
            <h3>VAULT <span className="coming">COMING SOON</span></h3>
            <div className="helper" style={{ textTransform: 'uppercase', letterSpacing: '.16em' }}>Coming Soon</div>
            <p>Secure and grow your Yellow holdings with the Yellow Network vault.</p>
          </div>
          <a className="kicker-card" href="https://yellow.pro/" target="_blank" rel="noreferrer">
            <h3>TRADE ON YELLOW</h3>
            <p>Trade the top tokens in seconds with low fees and lightning-fast settlement.</p>
          </a>
          <a className="kicker-card" href="https://mushee.xyz/" target="_blank" rel="noreferrer">
            <h3>VISIT MUSHEE</h3>
            <p>Discover Mushee, the new way to send crypto.</p>
          </a>
        </div>

        <div className="dashboard-main">
          <div className="dashboard-tabs">
            {['assets', 'send', 'receive', 'link'].map((item) => (
              <button key={item} className={`dashboard-tab ${tab === item ? 'active' : ''}`} onClick={() => setTab(item)}>
                {item === 'link' ? 'Link Payments' : item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>

          <div className="metrics">
            <div className="metric-card">
              <h4>Available balance</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 999, background: '#6f48f4' }} />
                <p className="metric-value">{balances.pol}</p>
              </div>
              <div className="helper">POL on Polygon</div>
            </div>
            <div className="metric-card">
              <h4>Unclaimed balance</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 999, background: '#2775ca' }} />
                <p className="metric-value">{balances.usdc} USDC</p>
              </div>
              <div className="helper">Native Polygon USDC</div>
            </div>
            <div className="metric-card">
              <h4>Wallet address</h4>
              <div style={{ fontSize: 18, marginBottom: 20, wordBreak: 'break-all' }}>{address || 'Connect wallet to begin.'}</div>
              <div className="action-row">
                <button className="action-button" onClick={() => setTab('send')}>Send</button>
                <button className="action-button" onClick={() => setTab('receive')}>Receive</button>
                <button className="action-button primary" onClick={() => setTab('link')}>Pay by Link</button>
              </div>
              {chainId && chainId !== 137 ? <div className="notice error" style={{ marginTop: 14 }}>Switch to Polygon mainnet to use YellowPay.</div> : null}
            </div>
          </div>

          {status ? <div className={`notice ${statusType}`}>{status}</div> : null}

          <div className="module-grid" style={{ marginTop: 18 }}>
            <div className="module">
              {tab === 'assets' && (
                <>
                  <h4>Upcoming Receives</h4>
                  <table className="table">
                    <thead><tr><th>Sender</th><th>Asset</th><th>Amount</th><th>Claim</th></tr></thead>
                    <tbody>
                      {Array.from({ length: 4 }).map((_, i) => (
                        <tr key={i}><td>From unknown</td><td>0.000</td><td>0.000</td><td>Claim all</td></tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="action-row" style={{ marginTop: 16 }}>
                    <a className="action-button" href="https://yellow.pro/" target="_blank" rel="noreferrer">Trade on Yellow</a>
                    <button className="action-button" onClick={() => setTab('receive')}>Receive</button>
                    <button className="action-button primary" onClick={() => setTab('send')}>Send</button>
                  </div>
                </>
              )}

              {tab === 'send' && (
                <>
                  <h4>Send on Polygon Mainnet</h4>
                  <label className="field-label">Asset</label>
                  <select className="select" value={asset} onChange={(e) => setAsset(e.target.value as 'POL' | 'USDC')}>
                    <option value="POL">POL</option>
                    <option value="USDC">USDC</option>
                  </select>
                  <label className="field-label">Recipient wallet address</label>
                  <input className="dashboard-input" value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="0x..." />
                  <label className="field-label">Amount</label>
                  <input className="dashboard-input" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" />
                  <p className="helper">This sends directly from the connected wallet on Polygon mainnet.</p>
                  <div className="action-row" style={{ marginTop: 18 }}>
                    <button className="action-button primary" onClick={handleSend} disabled={sending}>
                      {sending ? 'Sending...' : `Send ${asset}`}
                    </button>
                    <button className="action-button" onClick={() => { setRecipient(''); setAmount(''); }}>Clear</button>
                  </div>
                </>
              )}

              {tab === 'receive' && (
                <>
                  <h4>Receive on Polygon</h4>
                  <p className="helper">Share your wallet address or QR code.</p>
                  <label className="field-label">Your wallet address</label>
                  <div className="dashboard-input" style={{ wordBreak: 'break-all' }}>{address || 'Connect wallet to show your address.'}</div>
                  <div className="action-row" style={{ marginTop: 16 }}>
                    <button className="action-button" onClick={() => navigator.clipboard.writeText(address || '')}>Copy address</button>
                  </div>
                  {address && qrSrc ? (
                    <div className="qr" style={{ marginTop: 18, background: '#fff' }}>
                      <img src={qrSrc} alt="Receive QR" style={{ maxWidth: 260 }} />
                    </div>
                  ) : null}
                </>
              )}

              {tab === 'link' && (
                <>
                  <h4>Link Payments</h4>
                  <label className="field-label">Recipient address</label>
                  <input className="dashboard-input" value={linkRecipient} onChange={(e) => setLinkRecipient(e.target.value)} placeholder="0x..." />
                  <label className="field-label">Amount</label>
                  <input className="dashboard-input" value={linkAmount} onChange={(e) => setLinkAmount(e.target.value)} placeholder="20" />
                  <label className="field-label">Asset</label>
                  <select className="select" value={linkAsset} onChange={(e) => setLinkAsset(e.target.value as 'POL' | 'USDC')}>
                    <option value="POL">POL</option>
                    <option value="USDC">USDC</option>
                  </select>
                  <label className="field-label">Generated payment link</label>
                  <div className="dashboard-input" style={{ wordBreak: 'break-all' }}>{paymentLink}</div>
                  <div className="action-row" style={{ marginTop: 16 }}>
                    <button className="action-button" onClick={() => navigator.clipboard.writeText(typeof window !== 'undefined' ? `${window.location.origin}${paymentLink}` : paymentLink)}>Copy link</button>
                    <Link className="action-button primary" href={paymentLink}>Open link</Link>
                  </div>
                  <label className="field-label">Paste a payment link to inspect</label>
                  <input className="dashboard-input" value={pastedLink} onChange={(e) => setPastedLink(e.target.value)} placeholder="https://your-app.vercel.app/pay?..." />
                  {parsedPasted ? (
                    <div className="notice" style={{ marginTop: 12 }}>Pay {parsedPasted.amount || '0'} {parsedPasted.asset} to {parsedPasted.to || 'unknown address'}.</div>
                  ) : null}
                </>
              )}
            </div>

            <div className="module">
              <h4>Yellow Unlock Schedule</h4>
              <div className="chart">
                <div className="bars">
                  {months.map((m, i) => (
                    <div className="bar-stack" key={m}>
                      <div className="seg y1" style={{ height: `${20 + i * 8}px` }} />
                      <div className="seg y2" style={{ height: `${18 + i * 9}px` }} />
                      <div className="seg y3" style={{ height: `${16 + i * 8}px` }} />
                      <div className="seg y4" style={{ height: `${14 + i * 9}px` }} />
                    </div>
                  ))}
                </div>
                <div className="axis">
                  {months.map((m) => <span key={m}>{m}</span>)}
                </div>
              </div>
              <div className="notice" style={{ marginTop: 16 }}>This schedule is mocked to match the design while the real wallet flows are live.</div>
            </div>
          </div>
        </div>

        <div className="bottom-nav">
          <span>ASSETS</span>
          <span>|</span>
          <span>SEND</span>
          <span>|</span>
          <span>RECEIVE</span>
          <span>|</span>
          <span>LINK PAYMENTS</span>
        </div>
      </div>
    </div>
  );
}
