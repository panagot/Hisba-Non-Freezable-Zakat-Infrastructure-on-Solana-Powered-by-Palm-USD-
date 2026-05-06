---
marp: true
paginate: true
size: 16:9
theme: default
title: "Hisba - Non-Freezable Zakat Infrastructure on Solana"
description: "Frontier Hackathon - Palm USD Track"
---

<style>
section {
  background:
    radial-gradient(1200px 800px at 90% -15%, rgba(47,179,122,0.14), transparent 52%),
    radial-gradient(900px 600px at 0% 0%, rgba(212,168,87,0.08), transparent 50%),
    #040605;
  color: #e8efe9;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  padding: 56px 72px;
}
h1, h2, h3 { color: #f4f8f5; margin: 0 0 14px; line-height: 1.05; letter-spacing: -0.02em; }
h1 { font-size: 56px; }
h2 { font-size: 42px; }
h3 { font-size: 28px; }
p, li { font-size: 22px; line-height: 1.35; }
small { font-size: 15px; color: #8d9994; }
.kicker { color: #d4a857; text-transform: uppercase; letter-spacing: 0.12em; font-size: 14px; }
.green { color: #2fb37a; }
.gold { color: #d4a857; }
.muted { color: #8d9994; }
.pill {
  display: inline-block;
  border: 1px solid #2a322f;
  border-radius: 999px;
  padding: 6px 12px;
  margin-right: 8px;
  margin-bottom: 8px;
  font-size: 13px;
  color: #a8b4af;
}
.pill.green { border-color: rgba(47,179,122,.45); color: #2fb37a; background: rgba(47,179,122,.08); }
.pill.gold { border-color: rgba(212,168,87,.45); color: #d4a857; background: rgba(212,168,87,.10); }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
.card {
  background: linear-gradient(180deg, #0c0f0e 0%, #090d0c 100%);
  border: 1px solid #1f2623;
  border-radius: 14px;
  padding: 18px;
  box-shadow: 0 10px 26px rgba(0,0,0,0.28);
}
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 12px;
  font-size: 18px;
  background: #0a0d0c !important;
  color: #e8efe9 !important;
  border: 1px solid #27302d;
  border-radius: 12px;
  overflow: hidden;
}
th, td {
  border: 1px solid #27302d;
  padding: 10px 12px;
  background: #0b100f !important;
  color: #dce7e2 !important;
}
th {
  background: #121917 !important;
  color: #f1f6f3 !important;
  text-align: left;
  font-weight: 650;
}
tr:nth-child(even) td { background: #0f1413 !important; }
tr:nth-child(odd) td { background: #0b100f !important; }
.marp-table, .marpit-table { background: #0a0d0c !important; color: #dce7e2 !important; }
.marp-table td, .marpit-table td { background: #0d1211 !important; color: #dce7e2 !important; }
.marp-table th, .marpit-table th { background: #121917 !important; color: #f1f6f3 !important; }
.center { text-align: center; }
.big {
  font-size: 76px;
  line-height: 0.95;
  letter-spacing: -0.02em;
}
.accent-line {
  height: 3px;
  width: 180px;
  background: linear-gradient(90deg, #2fb37a 0%, #d4a857 100%);
  border-radius: 2px;
  margin: 20px 0;
}
blockquote {
  margin: 14px 0;
  border-left: 3px solid #2fb37a;
  padding: 10px 14px;
  color: #d4dfda;
  background: rgba(9, 32, 24, 0.72);
  border-radius: 6px;
}
code {
  background: #101413;
  border: 1px solid #1a201f;
  border-radius: 8px;
  padding: 2px 8px;
}
</style>

<!-- _class: lead -->
<div class="kicker">Frontier Hackathon • Palm USD Track</div>

# Hisba / حسبة

## Non-Freezable Zakat Infrastructure on Solana

<div class="accent-line"></div>

<span class="pill gold">Shariah Reviewed</span>
<span class="pill green">Non-Freezable Assumption</span>
<span class="pill">AAOIFI-aligned Methodology</span>
<span class="pill">Built for Palm USD Utility Layer</span>

<br/>

<small>Live: https://hisba-non-freezable-zakat-infrastru.vercel.app/</small>  
<small>Repo: https://github.com/panagot/Hisba-Non-Freezable-Zakat-Infrastructure-on-Solana-Powered-by-Palm-USD-</small>

---

<div class="kicker">01 • Problem</div>

## Zakat is massive.  
The rails are broken.

<div class="grid2">
  <div class="card">
    <h3 class="gold">Donor pain</h3>
    <ul>
      <li>Unclear recipient verification</li>
      <li>Opaque charity flow after payment</li>
      <li>No cryptographic proof of fulfillment</li>
    </ul>
  </div>
  <div class="card">
    <h3 class="green">Recipient pain</h3>
    <ul>
      <li>Slow cross-border settlement</li>
      <li>Intermediary and banking friction</li>
      <li>Potential freeze/censor risk in traditional rails</li>
    </ul>
  </div>
</div>

---

<div class="kicker">02 • Why now</div>

## Palm USD unlocks a new design space

<table>
  <tr><th>Property needed for Zakat rail</th><th>PUSD fit</th></tr>
  <tr><td>Uninterruptible transfer assumption</td><td class="green">Non-freezable contract narrative</td></tr>
  <tr><td>Shariah reserve story</td><td class="green">AED/SAR + Shariah-compliant framing</td></tr>
  <tr><td>Global low-fee movement</td><td class="green">Solana settlement integration</td></tr>
  <tr><td>Auditability</td><td class="green">On-chain receipts + public dashboard</td></tr>
</table>

<blockquote>
Hisba is built specifically around Palm USD's positioning: compliance at edges, utility in the open layer.
</blockquote>

---

<div class="kicker">03 • Product</div>

## What Hisba does

<div class="grid2">
  <div class="card">
    <h3>1) Calculate</h3>
    <p>Nisab + hawl aware Zakat computation (2.5% base rule), with clear methodology UX.</p>
  </div>
  <div class="card">
    <h3>2) Distribute</h3>
    <p>Allocate to verified recipients across 8 asnaf categories with transaction preview.</p>
  </div>
  <div class="card">
    <h3>3) Prove</h3>
    <p>Receipt records for auditability and personal proof-of-obligation fulfillment.</p>
  </div>
  <div class="card">
    <h3>4) Verify</h3>
    <p>Transparency page with recipient-level and aggregate protocol visibility.</p>
  </div>
</div>

---

<div class="kicker">04 • UX walkthrough</div>

## End-to-end user flow

<p class="big"><span class="green">Calculate</span> → <span class="gold">Distribute</span> → <span class="green">Receipt</span> → Transparency</p>

<div class="accent-line"></div>

- Wallet connect (demo/devnet/mainnet modes)
- Dynamic recipient marketplace with asnaf mapping
- Pre-sign transaction preview
- Shareable receipt artifacts and dashboard history

---

<div class="kicker">05 • Solana architecture</div>

## Built on core Solana primitives

<div class="card">

```text
UI (Next.js) 
  -> Wallet Adapter
  -> SPL token transfer builder
  -> ATA checks + instruction assembly
  -> Signed transaction
  -> Receipt record / dashboard state
```

</div>

- `@solana/web3.js` + `@solana/spl-token`
- Network switcher (mainnet/devnet/demo)
- PUSD mint integration path: `CZzgUB...HF3s`
- Transfer preview before signing

---

<div class="kicker">06 • Shariah model</div>

## 8 Asnaf categories encoded in product logic

<div class="grid2">
  <div class="card"><strong>الفقراء</strong><br/>The Poor</div>
  <div class="card"><strong>المساكين</strong><br/>The Needy</div>
  <div class="card"><strong>العاملين عليها</strong><br/>Administrators</div>
  <div class="card"><strong>المؤلفة قلوبهم</strong><br/>Reconciled Hearts</div>
  <div class="card"><strong>في الرقاب</strong><br/>Freedom of Captive</div>
  <div class="card"><strong>الغارمين</strong><br/>The Indebted</div>
  <div class="card"><strong>في سبيل الله</strong><br/>In the Path of God</div>
  <div class="card"><strong>ابن السبيل</strong><br/>Wayfarer</div>
</div>

<small>Product UX is explicitly built around Qur'an 9:60 category constraints.</small>

---

<div class="kicker">07 • Proof & transparency</div>

## Accountability by default

<div class="grid2">
  <div class="card">
    <h3 class="green">For donors</h3>
    <ul>
      <li>Clear obligation calculation</li>
      <li>Receipt records</li>
      <li>Trackable distribution history</li>
    </ul>
  </div>
  <div class="card">
    <h3 class="gold">For ecosystem</h3>
    <ul>
      <li>Public activity feed</li>
      <li>Recipient-level visibility</li>
      <li>Transparent system behavior</li>
    </ul>
  </div>
</div>

---

<div class="kicker">08 • Current status</div>

## Shipped and live

<span class="pill green">Live on Vercel</span>
<span class="pill green">Open-source repo</span>
<span class="pill green">Working multi-page product</span>

- Landing + calculator + recipient marketplace
- Dashboard + transparency + about/faq
- Wallet connect + transfer preview architecture
- Design polish aligned to Palm USD branding direction

<small>Live demo URL shown in submission + Loom.</small>

---

<div class="kicker">09 • Constraint (honest)</div>

## Early token circulation is the only blocker

<div class="card">
  <h3>What works now</h3>
  <ul>
    <li>Integration logic, tx building, wallet signing flow</li>
    <li>Network mode switching and safety UX</li>
    <li>End-to-end product demonstration</li>
  </ul>
</div>

<div class="card">
  <h3>What needs unlock</h3>
  <ul>
    <li>Broader accessible PUSD liquidity/test allocation</li>
    <li>Issuer-approved testing route for proof tx screenshots</li>
  </ul>
</div>

---

<div class="kicker">10 • Roadmap</div>

## 7 / 30 / 90 day execution plan

<table>
  <tr><th>Window</th><th>Milestone</th></tr>
  <tr><td>7 days</td><td>Issuer test allocation integration + live tx proof in Loom update</td></tr>
  <tr><td>30 days</td><td>Pilot with 1-2 recipient organizations + verified wallet rails</td></tr>
  <tr><td>90 days</td><td>Production recipient onboarding, reporting exports, institutional dashboard</td></tr>
</table>

---

<div class="kicker">11 • Why this can win</div>

## Strong fit with Palm USD mission

- Directly expands PUSD utility layer on Solana
- Uses non-freezable + Shariah narrative in a mission-critical use case
- Solves a real, global problem with immediate emotional + social impact
- Already shipped and publicly deployable

<blockquote>
This is not "slides first". It's "product first", exactly aligned with track priorities.
</blockquote>

---

<div class="kicker">12 • Ask</div>

# Partner with us to make this real at scale

<div class="accent-line"></div>

### Immediate asks

1. Small PUSD test allocation / sandbox route  
2. Preferred integration guidance from treasury team  
3. Intro to pilot-friendly recipient / NGO partners

<br/>

<span class="pill green">Hisba is ready.</span>
<span class="pill gold">We're ready to ship with Palm USD.</span>

<br/><br/>
<small>Contact: [your email] • [your Telegram/X]</small>

