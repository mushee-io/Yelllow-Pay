'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

function useQr(value: string) {
  const [src, setSrc] = useState('');
  useEffect(() => {
    QRCode.toDataURL(value, { width: 240, margin: 1 }).then(setSrc).catch(() => setSrc(''));
  }, [value]);
  return src;
}

export function PaymentsSimplified() {
  const qr = useQr('polygon:0x1111111111111111111111111111111111111111');

  return (
    <section className="section page-shell" id="features">
      <h2>Payments, simplified.</h2>
      <div className="sub">Built on <strong>Yellow Network</strong> for instant, low-cost payments.</div>
      <div className="feature-grid">
        <div className="feature-card">
          <div className="mock-card" style={{ animation: 'floatY 4s ease-in-out infinite' }}>
            <div style={{ fontSize: 24, marginBottom: 14 }}>Send to @username</div>
            <input className="dashboard-input" defaultValue="@katherine" />
            <div style={{ fontSize: 34, fontWeight: 800, margin: '16px 0' }}>15 YELLOW</div>
            <div className="cta-solid" style={{ textAlign: 'center' }}>Send</div>
          </div>
          <div className="feature-title">Send to @username</div>
          <div className="feature-copy">No wallet addresses. Just type a name and send instantly.</div>
        </div>

        <div className="feature-card">
          <div className="mock-card" style={{ animation: 'floatY 4.6s ease-in-out infinite' }}>
            <div style={{ fontSize: 24, marginBottom: 14 }}>QR payments</div>
            <div className="qr">{qr ? <img src={qr} alt="QR payment" /> : null}</div>
            <div className="pill" style={{ justifyContent: 'center', display: 'flex', marginTop: 12 }}>Copy Link</div>
          </div>
          <div className="feature-title">QR payments</div>
          <div className="feature-copy">Share your QR and get paid instantly anywhere.</div>
        </div>

        <div className="feature-card">
          <div className="mock-card" style={{ animation: 'floatY 4.2s ease-in-out infinite' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ fontSize: 24 }}>Send with a link</div>
              <span>•••</span>
            </div>
            <div style={{ fontSize: 24, marginBottom: 10 }}>You received</div>
            <div style={{ fontSize: 44, fontWeight: 800, marginBottom: 12 }}>20 <span style={{ fontSize: 26 }}>YELLOW</span></div>
            <div className="cta-solid" style={{ textAlign: 'center', marginBottom: 12 }}>Claim</div>
            <div style={{ padding: 14, borderRadius: 18, background: '#f3f3f3', color: '#666' }}>yellowpay.app/claim/kjs227...</div>
          </div>
          <div className="feature-title">Send with a link</div>
          <div className="feature-copy">Send money to anyone — even without a wallet.</div>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseMushee() {
  return (
    <section className="section page-shell">
      <h2>Why choose mushee?</h2>
      <div className="showcase">
        <div style={{ display: 'grid', gap: 18 }}>
          <div className="showcase-side">
            <div className="badge">⚡ Instant settlement</div>
            <h3 style={{ fontSize: 42, marginBottom: 8 }}>Instant settlement</h3>
            <p style={{ color: '#505158', fontSize: 22, lineHeight: 1.45 }}>Send and receive payments in seconds on Yellow Network.</p>
          </div>
          <div className="showcase-side">
            <div className="badge">@ Send to username</div>
            <h3 style={{ fontSize: 42, marginBottom: 8 }}>Send to @username</h3>
            <p style={{ color: '#505158', fontSize: 22, lineHeight: 1.45 }}>No addresses. Just type a name.</p>
          </div>
        </div>

        <div className="showcase-center">
          <div className="phone-stack">
            <div className="phone-back">m</div>
            <div className="phone-front">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <strong style={{ fontSize: 24 }}>MUSHEE</strong>
                <div style={{ display: 'flex', gap: 8 }}>
                  <div className="badge">◐</div>
                  <div className="badge">◎</div>
                </div>
              </div>
              <div className="balance-box" style={{ padding: 18, background: 'rgba(255,255,255,.08)' }}>
                <div className="balance-label">Available balance</div>
                <h3 style={{ marginBottom: 6 }}>$238.25</h3>
                <div style={{ color: '#ece462', fontWeight: 700 }}>YELLOW</div>
                <div className="tab-pills">
                  <span className="pill active">Send</span>
                  <span className="pill">Receive</span>
                </div>
              </div>
              <div style={{ marginTop: 18, display: 'grid', gap: 10 }}>
                {['@katherine', '@marcel', '@themis', '+10 more'].map((item) => (
                  <div key={item} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 14px', borderRadius: 16, background: 'rgba(255,255,255,.06)' }}>
                    <span>{item}</span>
                    <span>→</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gap: 18 }}>
          <div className="showcase-side">
            <div className="badge">▣ QR payments</div>
            <h3 style={{ fontSize: 42, marginBottom: 8 }}>QR payments</h3>
            <p style={{ color: '#505158', fontSize: 22, lineHeight: 1.45 }}>Scan, pay, done.</p>
          </div>
          <div className="showcase-side">
            <div className="badge">% Earn cashback</div>
            <h3 style={{ fontSize: 42, marginBottom: 8 }}>Earn cashback</h3>
            <p style={{ color: '#505158', fontSize: 22, lineHeight: 1.45 }}>Unlock crypto rewards while using link payments.</p>
          </div>
        </div>
      </div>
      <div className="sub" style={{ marginTop: 38 }}>Built on <strong>Yellow Network</strong> for instant, low-cost payments.</div>
    </section>
  );
}

export function FooterCta() {
  return (
    <section className="section page-shell" id="footer">
      <div className="cta-banner">
        <h2>Ready to get started?</h2>
        <p>Create a free account and make your first transfer today.</p>
        <div className="hero-actions">
          <a href="/dashboard" className="cta-solid">Create account</a>
          <a href="#features" className="cta-muted cta-outline" style={{ color: '#111', borderColor: 'rgba(17,17,17,.12)' }}>Learn more</a>
        </div>
      </div>

      <div style={{ fontSize: 58, margin: '42px 0 22px' }}>Contact Us</div>
      <div className="footer-shell">
        <div style={{ color: 'var(--yellow)', fontSize: 52, fontWeight: 800, marginBottom: 18 }}>contact@mushee.xyz</div>
        <div className="footer-grid">
          <div>
            <h4>About</h4>
            <p className="small-muted">About</p>
            <p className="small-muted">Careers</p>
            <p className="small-muted">Press</p>
          </div>
          <div>
            <h4>Product</h4>
            <p className="small-muted">Features</p>
            <p className="small-muted">Pricing</p>
            <p className="small-muted">API</p>
          </div>
          <div>
            <h4>Support</h4>
            <p className="small-muted">Help Center</p>
            <p className="small-muted">Security</p>
            <p className="small-muted">Contact Us</p>
            <div className="social-row">
              <a href="https://x.com/mushee_io" target="_blank" rel="noreferrer" className="social-pill">X</a>
              <a href="https://www.youtube.com/@Mushee_io" target="_blank" rel="noreferrer" className="social-pill">▶</a>
              <a href="https://t.me/musheechat" target="_blank" rel="noreferrer" className="social-pill">TG</a>
            </div>
          </div>
          <div>
            <div className="mock-card" style={{ background: 'rgba(255,255,255,.06)', color: 'white' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div className="brand-mark" style={{ width: 36, height: 36, fontSize: 24 }}>m</div>
                <strong>MUSHEE</strong>
              </div>
              <div style={{ display: 'grid', gap: 10 }}>
                <div style={{ padding: '12px 14px', borderRadius: 16, background: 'rgba(255,255,255,.06)' }}>$238.25 YELLOW</div>
                <div className="action-row">
                  <span className="action-button primary" style={{ textAlign: 'center' }}>Send</span>
                  <span className="action-button" style={{ textAlign: 'center' }}>Receive</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 28, flexWrap: 'wrap', gap: 18 }}>
          <div className="brand" style={{ fontSize: 24 }}>
            <div className="brand-mark">m</div>
            <span>mushee</span>
          </div>
          <div className="small-muted">Privacy Policy &nbsp;&nbsp; Terms of Service &nbsp;&nbsp; © 2026 mushee</div>
        </div>
      </div>
    </section>
  );
}
