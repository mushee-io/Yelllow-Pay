'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

function useQr(value: string) {
  const [src, setSrc] = useState('');
  useEffect(() => {
    QRCode.toDataURL(value, { width: 220, margin: 1 }).then(setSrc).catch(() => setSrc(''));
  }, [value]);
  return src;
}

export function LandingHero() {
  const qrOne = useQr('polygon:0x1111111111111111111111111111111111111111');
  const qrTwo = useQr('https://yellowpay.app/pay?to=0x1111111111111111111111111111111111111111&amount=20&asset=POL');

  return (
    <section className="hero page-shell">
      <div className="hero-panel">
        <div className="hero-grid">
          <div className="top-nav">
            <div className="brand" style={{ color: 'white' }}>
              <div className="brand-mark">m</div>
              <span>mushee</span>
            </div>
            <div className="nav-links">
              <a href="#features" className="nav-link">Features</a>
              <a href="#footer" className="nav-link">Help</a>
              <Link href="/dashboard" className="cta-outline">Connect Wallet</Link>
            </div>
          </div>

          <div className="hero-copy">
            <h1>Send crypto like a message.</h1>
            <p>Instant payments on Yellow Network using usernames, QR codes, and links.</p>
            <div className="hero-actions">
              <Link href="/dashboard?tab=send" className="cta-solid">Start Sending</Link>
              <Link href="/dashboard" className="cta-muted cta-outline" style={{ color: '#111', borderColor: 'rgba(17,17,17,.12)' }}>View Demo</Link>
            </div>
          </div>

          <div className="hero-stage">
            <div className="floating-card large float-left">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <strong style={{ fontSize: 20 }}>@mushee</strong>
                <span style={{ color: '#8d8d95' }}>Receive</span>
              </div>
              <div className="qr">{qrOne ? <img src={qrOne} alt="YellowPay QR" /> : null}</div>
              <div className="pill" style={{ marginTop: 14, justifyContent: 'center', display: 'flex' }}>Copy Link</div>
            </div>

            <div className="floating-card small float-bottom">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <strong>@mushee</strong>
                <span>⌄</span>
              </div>
              <div className="qr">{qrTwo ? <img src={qrTwo} alt="YellowPay QR card" /> : null}</div>
            </div>

            <div className="center-screen">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 30, height: 30, borderRadius: 999, background: 'linear-gradient(180deg, #f1ff58, #dbe81f)' }} />
                  <strong style={{ fontSize: 22, letterSpacing: '.02em' }}>YELLOW PAY</strong>
                </div>
                <div className="badge">mushee</div>
              </div>

              <div className="balance-row">
                <div className="balance-box">
                  <div className="balance-label">Available balance</div>
                  <h3>$238.25</h3>
                  <div className="tab-pills">
                    <span className="pill active">Send</span>
                    <span className="pill">Receive</span>
                  </div>
                  <div className="notice" style={{ marginTop: 18 }}>Sending 15 YELLOW to @Katherine = $10.58 USD</div>
                </div>
                <div className="send-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: 20 }}>Send</strong>
                    <span style={{ color: '#777' }}>×</span>
                  </div>
                  <input defaultValue="@Katherine" aria-label="Recipient username" />
                  <div className="amount">15.00 <span style={{ fontSize: 22 }}>YELLOW</span></div>
                  <div style={{ color: '#76767d', marginBottom: 12 }}>≈ 10.58 USD</div>
                  <div className="cta-solid" style={{ textAlign: 'center' }}>Send 15.00 YELLOW</div>
                </div>
              </div>
            </div>

            <div className="floating-card large float-right">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <strong>@mushee sent you</strong>
                <span>•••</span>
              </div>
              <div style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>$20.00 <span style={{ fontSize: 18 }}>YELLOW</span></div>
              <div style={{ color: '#666', marginBottom: 14 }}>To claim, just connect your wallet.</div>
              <div className="cta-solid" style={{ textAlign: 'center', marginBottom: 12 }}>Claim</div>
              <div style={{ padding: 14, borderRadius: 18, background: '#f3f3f3', color: '#666' }}>yellowpay.app/claim/kjs227...</div>
            </div>

            <div className="floating-card float-link">
              <div style={{ color: '#666' }}>yellowpay.app/claim/kjs277...</div>
            </div>
          </div>

          <p style={{ textAlign: 'center', color: '#4d4d53', fontSize: 18, margin: '18px 0 0' }}>
            Built on <strong>Yellow Network</strong> for instant, low-cost payments.
          </p>
        </div>
      </div>
    </section>
  );
}
