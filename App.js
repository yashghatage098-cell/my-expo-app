import React, { useRef, useEffect } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const HTML_CONTENT = `
<!DOCTYPE html>
<html lang="mr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>Yash Indian Options Pro v5</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
  body { background: #060b14; color: #f8fafc; padding: 10px; padding-bottom: 45px; }
  .header { display: flex; justify-content: space-between; align-items: center; background: #0f172a; padding: 10px 12px; border-radius: 12px; border: 1px solid #1e293b; margin-bottom: 8px; }
  .title { font-size: 15px; font-weight: 900; color: #38bdf8; }
  .refresh-pill { font-size: 11px; background: #064e3b; color: #6ee7b7; padding: 5px 9px; border-radius: 7px; font-weight: 800; border: 1px solid #10b981; cursor: pointer; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px; }
  .grid3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; margin-bottom: 8px; }
  .card { background: #0f172a; border: 1px solid #1e293b; border-radius: 10px; padding: 9px; }
  label { display: block; font-size: 10px; color: #94a3b8; margin-bottom: 3px; font-weight: 700; text-transform: uppercase; }
  select, input { width: 100%; background: #1e293b; color: #fff; border: 1px solid #334155; border-radius: 7px; padding: 7px; font-size: 13px; font-weight: 700; outline: none; }
  .price-box { background: linear-gradient(135deg, #0f172a, #172554); border: 1px solid #1d4ed8; border-radius: 12px; padding: 11px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; }
  .live-price { font-size: 23px; font-weight: 900; color: #ffffff; }
  .chart-card { background: #0b1120; border: 1px solid #1e293b; border-radius: 12px; padding: 8px; margin-bottom: 8px; }
  canvas { width: 100%; height: 165px; display: block; border-radius: 8px; background: #060b14; }
  .legend { display: flex; justify-content: space-between; font-size: 10px; color: #94a3b8; margin-top: 5px; font-weight: 700; }
  .pattern-banner { background: #0f172a; border: 1.5px solid #38bdf8; border-radius: 11px; padding: 10px; margin-bottom: 8px; }
  .signal-card { border-radius: 12px; padding: 13px; text-align: center; margin-bottom: 8px; border: 2px solid #334155; background: #1e293b; }
  .sig-long { background: #052e16; border-color: #22c55e; }
  .sig-short { background: #450a0a; border-color: #ef4444; }
  .sig-wait { background: #1e293b; border-color: #f59e0b; }
  .ce-box { background: #052e16; border: 1.5px solid #22c55e; border-radius: 10px; padding: 9px; }
  .pe-box { background: #450a0a; border: 1.5px solid #ef4444; border-radius: 10px; padding: 9px; }
  .guide-box { background: #0f172a; border: 1.5px solid #a855f7; border-radius: 11px; padding: 11px; margin-bottom: 8px; font-size: 12px; line-height: 1.55; }
  .metric-val { font-size: 12px; font-weight: 800; margin-top: 2px; }
  .green { color: #4ade80; }
  .red { color: #f87171; }
  .yellow { color: #facc15; }
  .blue { color: #38bdf8; }
  .purple { color: #d8b4fe; }
  .btn { width: 100%; background: #2563eb; color: #fff; border: none; border-radius: 10px; padding: 11px; font-size: 14px; font-weight: 800; cursor: pointer; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <div class="title">🇮🇳 YASH OPTIONS PRO v5</div>
      <div style="font-size:10px;color:#94a3b8;">0.5s Auto-Tick + CE/PE Targets + Safe Guide</div>
    </div>
    <button class="refresh-pill" id="autoBtn" onclick="toggleAuto()">● AUTO 0.5s ON</button>
  </div>

  <div class="grid2">
    <div class="card">
      <label>१. इंडेक्स निवडा (NSE/BSE)</label>
      <select id="indexSym" onchange="requestScan()">
        <option value="^NSEI" selected>NIFTY 50 (Lot: 75)</option>
        <option value="^NSEBANK">BANK NIFTY (Lot: 30)</option>
        <option value="^BSESN">SENSEX (Lot: 20)</option>
      </select>
    </div>
    <div class="card">
      <label>२. भांडवल (₹) व आजचे SL</label>
      <div style="display:flex;gap:4px;">
        <input type="number" id="capital" value="5000" style="width:55%;" onchange="requestScan()" />
        <select id="slCount" style="width:45%;" onchange="requestScan()">
          <option value="0" selected>0 SL</option>
          <option value="1">1 SL</option>
          <option value="2">2 SL (Stop)</option>
        </select>
      </div>
    </div>
  </div>

  <div class="price-box">
    <div>
      <div style="font-size:10px;color:#93c5fd;font-weight:700;" id="idxLabel">NIFTY 50 SPOT LIVE</div>
      <div class="live-price" id="livePrice">₹--.--</div>
      <div style="font-size:12px;margin-top:2px;font-weight:700;" id="dayChange">--%</div>
    </div>
    <div style="text-align:right;font-size:11px;">
      <div id="sessionStatus" style="font-weight:800;color:#4ade80;">वेळ तपासत आहे...</div>
      <div style="color:#cbd5e1;margin-top:3px;" id="istClock">--:--:--.0 IST</div>
      <div style="color:#facc15;margin-top:3px;font-weight:700;" id="thetaWarn">Theta: तपासत आहे</div>
    </div>
  </div>

  <div class="chart-card">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
      <span style="font-size:11px;font-weight:800;color:#e2e8f0;">📊 लाईव्ह 5m चार्ट (15m ट्रेंड सिंक)</span>
      <span style="font-size:10px;color:#38bdf8;" id="chartRangeInfo">PDH & PDL</span>
    </div>
    <canvas id="candleCanvas" width="360" height="165"></canvas>
    <div class="legend">
      <span style="color:#38bdf8;">━ VWAP</span>
      <span style="color:#4ade80;">┅ PDH/ORB High</span>
      <span style="color:#f87171;">┅ PDL/ORB Low</span>
    </div>
  </div>

  <div class="pattern-banner">
    <div style="font-size:11px;font-weight:800;color:#38bdf8;margin-bottom:3px;">🕯️ लाईव्ह कँडल आणि चार्ट पॅटर्न स्कॅनर:</div>
    <div style="font-size:13px;font-weight:800;color:#ffffff;" id="patternTitle">🔍 चार्ट पॅटर्न स्कॅन करत आहे...</div>
    <div style="font-size:12px;color:#cbd5e1;margin-top:2px;line-height:1.4;" id="patternDesc">5m आणि 15m डेटा तपासत आहे...</div>
  </div>

  <div class="signal-card sig-wait" id="signalBox">
    <div style="font-size:11px;font-weight:700;color:#cbd5e1;" id="sigHeader">🎯 5m + 15m Sync Verdict</div>
    <div style="font-size:20px;font-weight:900;margin:4px 0;" id="sigMain">प्रतीक्षा करा (NO TRADE)</div>
    <div style="font-size:12px;color:#fde047;" id="sigSub">15m ट्रेंड आणि 5m पॅटर्न जुळण्याची वाट पहा.</div>
  </div>

  <div class="grid2">
    <div class="ce-box">
      <div style="font-size:11px;font-weight:900;color:#4ade80;margin-bottom:4px;" id="ceTitle">📈 CE (CALL) प्लॅन</div>
      <div style="font-size:11px;color:#e2e8f0;line-height:1.55;" id="ceDetails">
        • स्ट्राईक: <b>-- CE</b><br/>
        • एन्ट्री (Spot): <b>₹--</b><br/>
        • स्टॉप लॉस (SL): <span class="red"><b>₹--</b></span><br/>
        • टार्गेट १ (1:1.5): <span class="green"><b>₹--</b></span><br/>
        • टार्गेट २ (1:2.2): <span class="green"><b>₹--</b></span>
      </div>
    </div>
    <div class="pe-box">
      <div style="font-size:11px;font-weight:900;color:#f87171;margin-bottom:4px;" id="peTitle">📉 PE (PUT) प्लॅन</div>
      <div style="font-size:11px;color:#e2e8f0;line-height:1.55;" id="peDetails">
        • स्ट्राईक: <b>-- PE</b><br/>
        • एन्ट्री (Spot): <b>₹--</b><br/>
        • स्टॉप लॉस (SL): <span class="red"><b>₹--</b></span><br/>
        • टार्गेट १ (1:1.5): <span class="green"><b>₹--</b></span><br/>
        • टार्गेट २ (1:2.2): <span class="green"><b>₹--</b></span>
      </div>
    </div>
  </div>

  <div class="guide-box">
    <div style="font-size:12px;font-weight:900;color:#d8b4fe;margin-bottom:4px;">🧠 एकत्रित संस्थात्मक विश्लेषण (Safely काय करायचं?):</div>
    <div id="safeGuideText" style="color:#e2e8f0;">
      • मार्केट डेटा आणि सुरक्षित नियम लोड होत आहेत...
    </div>
  </div>

  <div class="grid3">
    <div class="card">
      <label>15m मुख्य ट्रेंड</label>
      <div class="metric-val" id="trend15mVal">--</div>
    </div>
    <div class="card">
      <label>5m पॅटर्न / बाजू</label>
      <div class="metric-val" id="trend5mVal">--</div>
    </div>
    <div class="card">
      <label>VWAP + व्हॉल्यूम</label>
      <div class="metric-val blue" id="vwapVolVal">--</div>
    </div>
  </div>

  <button class="btn" onclick="requestScan()">🔄 आत्ताच पूर्ण स्कॅन करा</button>

<script>
let autoRefresh = true;
let tickCounter = 0;

function toggleAuto() {
  autoRefresh = !autoRefresh;
  const btn = document.getElementById('autoBtn');
  if (autoRefresh) {
    btn.innerText = "● AUTO 0.5s ON";
    btn.style.background = "#064e3b";
    btn.style.color = "#6ee7b7";
  } else {
    btn.innerText = "⏸ AUTO OFF";
    btn.style.background = "#450a0a";
    btn.style.color = "#fca5a5";
  }
}

function requestScan() {
  const sym = document.getElementById('indexSym').value;
  if (window.ReactNativeWebView) {
    window.ReactNativeWebView.postMessage(JSON.stringify({ sym }));
  }
}

function calcEMA(arr, period) {
  let k = 2 / (period + 1);
  let res = [arr[0]];
  for (let i = 1; i < arr.length; i++) res.push(arr[i] * k + res[i - 1] * (1 - k));
  return res;
}

function updateClockAndSession() {
  const now = new Date();
  const ist = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Kolkata"}));
  const ms = Math.floor(now.getMilliseconds() / 100);
  const mins = ist.getHours() * 60 + ist.getMinutes();
  document.getElementById('istClock').innerText = ist.toTimeString().slice(0,8) + "." + ms + " IST";

  if (mins >= 570 && mins <= 705) {
    return { prime: true, status: "✅ सकाळचा प्राईम सेशन (9:30–11:45)", theta: "Theta: कमी (Best for Buying)" };
  } else if (mins > 705 && mins < 810) {
    return { prime: false, status: "⚠️ दुपारचा साईडवेज झोन (11:45–1:30)", theta: "Theta: जास्त (Premium Melt धोका!)" };
  } else if (mins >= 810 && mins <= 915) {
    return { prime: true, status: "✅ दुपारचा प्राईम सेशन (1:30–3:15)", theta: "Theta: मध्यम (Trend Move)" };
  }
  return { prime: false, status: "🛑 मार्केट बंद / ऑफ-अवर्स", theta: "Theta: बंद" };
}

function drawCandles(candles, vwap, keyHigh, keyLow) {
  const canvas = document.getElementById('candleCanvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  if (!candles || candles.length < 5) return;
  const slice = candles.slice(-28);
  let allPrices = slice.flatMap(c => [c.h, c.l]);
  if (vwap) allPrices.push(vwap);
  if (keyHigh) allPrices.push(keyHigh);
  if (keyLow) allPrices.push(keyLow);

  const maxP = Math.max(...allPrices);
  const minP = Math.min(...allPrices);
  const range = (maxP - minP) || 1;
  const pad = 12;
  const toY = (p) => pad + ((maxP - p) / range) * (H - pad * 2);

  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1;
  for (let i = 1; i <= 3; i++) {
    let y = (H / 4) * i;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  if (keyHigh) {
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#4ade80';
    ctx.beginPath(); ctx.moveTo(0, toY(keyHigh)); ctx.lineTo(W, toY(keyHigh)); ctx.stroke();
  }
  if (keyLow) {
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#f87171';
    ctx.beginPath(); ctx.moveTo(0, toY(keyLow)); ctx.lineTo(W, toY(keyLow)); ctx.stroke();
  }
  ctx.setLineDash([]);

  if (vwap) {
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(0, toY(vwap)); ctx.lineTo(W, toY(vwap)); ctx.stroke();
  }

  const stepX = (W - 20) / slice.length;
  const bodyW = Math.max(4, stepX * 0.6);

  slice.forEach((c, idx) => {
    const x = 10 + idx * stepX + stepX / 2;
    const isBull = c.c >= c.o;
    ctx.strokeStyle = isBull ? '#22c55e' : '#ef4444';
    ctx.fillStyle = isBull ? '#22c55e' : '#ef4444';
    ctx.lineWidth = 1.3;

    ctx.beginPath();
    ctx.moveTo(x, toY(c.h));
    ctx.lineTo(x, toY(c.l));
    ctx.stroke();

    const topY = toY(Math.max(c.o, c.c));
    const botY = toY(Math.min(c.o, c.c));
    const h = Math.max(2, botY - topY);
    ctx.fillRect(x - bodyW / 2, topY, bodyW, h);
  });
}

function detectPatterns(candles, pdh, pdl, orbHigh, orbLow, vwap) {
  const n = candles.length;
  const c1 = candles[n - 2];
  const c2 = candles[n - 3];
  const c3 = candles[n - 4];
  const curr = candles[n - 1];

  const body1 = Math.abs(c1.c - c1.o);
  const body2 = Math.abs(c2.c - c2.o);
  const upWick1 = c1.h - Math.max(c1.o, c1.c);
  const lowWick1 = Math.min(c1.o, c1.c) - c1.l;

  const recentHighs = candles.slice(-15, -2).map(c => c.h);
  const recentLows = candles.slice(-15, -2).map(c => c.l);
  const swingHigh = Math.max(...recentHighs);
  const swingLow = Math.min(...recentLows);

  let found = [];
  let bias = "NEUTRAL";

  if (c2.c < c2.o && c1.c > c1.o && c1.c > c2.o && c1.o <= c2.c && body1 > body2 * 1.1) {
    found.push("🟢 Bullish Engulfing (खरेदीदारांची जोरदार एन्ट्री)");
    bias = "BULL";
  }
  if (c2.c > c2.o && c1.c < c1.o && c1.c < c2.o && c1.o >= c2.c && body1 > body2 * 1.1) {
    found.push("🔴 Bearish Engulfing (विक्रेत्यांचा जोरदार दबाव)");
    bias = "BEAR";
  }
  if (lowWick1 > body1 * 2.1 && upWick1 < body1 * 0.7) {
    found.push("🔨 Bullish Hammer (सपोर्टवरून बाउन्स संकेत)");
    if (bias === "NEUTRAL") bias = "BULL";
  }
  if (upWick1 > body1 * 2.1 && lowWick1 < body1 * 0.7) {
    found.push("🌠 Shooting Star (रेझिस्टन्सवरून रिजेक्शन)");
    if (bias === "NEUTRAL") bias = "BEAR";
  }
  if (c3.c < c3.o && body2 < Math.abs(c3.c - c3.o) * 0.4 && c1.c > c1.o && c1.c > (c3.o + c3.c) / 2) {
    found.push("⭐ Morning Star (३-कँडल तेजी पॅटर्न)");
    bias = "BULL";
  }
  if (c3.c > c3.o && body2 < Math.abs(c3.c - c3.o) * 0.4 && c1.c < c1.o && c1.c < (c3.o + c3.c) / 2) {
    found.push("🌆 Evening Star (३-कँडल मंदी पॅटर्न)");
    bias = "BEAR";
  }
  if (Math.abs(c1.h - swingHigh) < (swingHigh * 0.0012) && c1.c < c1.o) {
    found.push("📉 Double Top / M-Pattern (डबल टॉप रेझिस्टन्स)");
    bias = "BEAR";
  }
  if (Math.abs(c1.l - swingLow) < (swingLow * 0.0012) && c1.c > c1.o) {
    found.push("📈 Double Bottom / W-Pattern (डबल बॉटम सपोर्ट)");
    bias = "BULL";
  }
  if (c1.c > orbHigh && c2.c <= orbHigh) {
    found.push("🚀 Opening Range High (ORB) ब्रेकआउट!");
    bias = "BULL";
  } else if (c1.c < orbLow && c2.c >= orbLow) {
    found.push("💥 Opening Range Low (ORB) ब्रेकडाउन!");
    bias = "BEAR";
  }
  if (c1.c > pdh && c2.c <= pdh) {
    found.push("🔥 कालचा High (PDH) ब्रेकआउट!");
    bias = "BULL";
  } else if (c1.c < pdl && c2.c >= pdl) {
    found.push("❄️ कालचा Low (PDL) ब्रेकडाउन!");
    bias = "BEAR";
  }

  if (found.length === 0) {
    return {
      title: "⏳ कोणताही स्पष्ट पॅटर्न नाही (Consolidation)",
      desc: curr.c > vwap ? "किंमत VWAP च्या वर आहे, पण पक्का ब्रेकआउट किंवा पॅटर्न बनण्याची वाट पहा." : "किंमत VWAP च्या खाली आहे, पण पक्का पॅटर्न कन्फर्म झाल्याशिवाय ट्रेड घेऊ नका.",
      bias: "NEUTRAL"
    };
  }

  return {
    title: found[0],
    desc: found.length > 1 ? "अतिरिक्त: " + found.slice(1).join(" | ") : "5m पॅटर्न कन्फर्म — आता 15m मुख्य ट्रेंड सोबत जुळवून पहा.",
    bias
  };
}

window.processMarketPayload = function(j5, j15) {
  const sym = document.getElementById('indexSym').value;
  const cap = parseFloat(document.getElementById('capital').value) || 5000;
  const slCount = parseInt(document.getElementById('slCount').value) || 0;

  const infoMap = {
    "^NSEI": { name: "NIFTY 50", step: 50, lot: 75, optSlPts: 15, spotSl: 35 },
    "^NSEBANK": { name: "BANK NIFTY", step: 100, lot: 30, optSlPts: 35, spotSl: 90 },
    "^BSESN": { name: "SENSEX", step: 100, lot: 20, optSlPts: 40, spotSl: 110 }
  };
  const cfg = infoMap[sym];
  document.getElementById('idxLabel').innerText = cfg.name + " SPOT LIVE";

  const tInfo = updateClockAndSession();
  const sEl = document.getElementById('sessionStatus');
  sEl.innerText = tInfo.status;
  sEl.style.color = tInfo.prime ? "#4ade80" : "#facc15";
  document.getElementById('thetaWarn').innerText = tInfo.theta;
  document.getElementById('thetaWarn').style.color = tInfo.prime ? "#4ade80" : "#f87171";

  try {
    const r5 = j5.chart.result[0];
    const r15 = j15.chart.result[0];
    const meta = r5.meta;
    const price = meta.regularMarketPrice;
    const prevClose = meta.chartPreviousClose || meta.previousClose || price;
    const chgPts = price - prevClose;
    const chgPct = (chgPts / prevClose) * 100;

    document.getElementById('livePrice').innerText = "₹" + price.toFixed(2);
    const dcEl = document.getElementById('dayChange');
    dcEl.innerText = (chgPts >= 0 ? "+" : "") + chgPts.toFixed(2) + " (" + (chgPct >= 0 ? "+" : "") + chgPct.toFixed(2) + "%)";
    dcEl.className = chgPts >= 0 ? "green" : "red";

    const ts = r5.timestamp || [];
    const q5 = r5.indicators.quote[0];
    const candles = [];
    for (let i = 0; i < q5.close.length; i++) {
      if (q5.close[i] !== null) {
        candles.push({ t: ts[i], o: q5.open[i], h: q5.high[i], l: q5.low[i], c: q5.close[i], v: q5.volume[i] || 1 });
      }
    }

    const q15 = r15.indicators.quote[0];
    const closes15 = q15.close.filter(v => v !== null);
    const ema15_9 = calcEMA(closes15, 9).slice(-1)[0];
    const ema15_21 = calcEMA(closes15, 21).slice(-1)[0];
    const last15Close = closes15[closes15.length - 1];
    const trend15 = (ema15_9 > ema15_21 && last15Close > ema15_21) ? "BULL" : ((ema15_9 < ema15_21 && last15Close < ema15_21) ? "BEAR" : "SIDEWAYS");

    const getIstDateStr = (unixSec) => new Date(unixSec * 1000).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
    const todayStr = getIstDateStr(candles[candles.length - 1].t);
    const todayCandles = candles.filter(c => getIstDateStr(c.t) === todayStr);
    const prevDayCandles = candles.filter(c => getIstDateStr(c.t) !== todayStr).slice(-75);

    const pdh = prevDayCandles.length ? Math.max(...prevDayCandles.map(c => c.h)) : Math.max(...candles.slice(-40).map(c => c.h));
    const pdl = prevDayCandles.length ? Math.min(...prevDayCandles.map(c => c.l)) : Math.min(...candles.slice(-40).map(c => c.l));

    const orbSlice = todayCandles.length >= 3 ? todayCandles.slice(0, 3) : candles.slice(-10, -7);
    const orbHigh = Math.max(...orbSlice.map(c => c.h));
    const orbLow = Math.min(...orbSlice.map(c => c.l));

    const vwapSource = todayCandles.length >= 2 ? todayCandles : candles.slice(-25);
    let pv = 0, tv = 0;
    vwapSource.forEach(c => {
      let typ = (c.h + c.l + c.c) / 3;
      pv += typ * c.v; tv += c.v;
    });
    const vwap = pv / (tv || 1);

    const avgVol = vwapSource.slice(0, -1).reduce((a, b) => a + b.v, 0) / Math.max(1, vwapSource.length - 1);
    const lastVol = vwapSource[vwapSource.length - 2]?.v || avgVol;
    const highVol = lastVol >= avgVol * 1.15;

    document.getElementById('trend15mVal').innerHTML = trend15 === "BULL" ? '<span class="green">तेजी (BULL) ▲</span>' : (trend15 === "BEAR" ? '<span class="red">मंदी (BEAR) ▼</span>' : '<span class="yellow">साईडवेज</span>');
    document.getElementById('vwapVolVal').innerHTML = (price >= vwap ? '<span class="green">₹' + vwap.toFixed(0) + ' ▲</span>' : '<span class="red">₹' + vwap.toFixed(0) + ' ▼</span>') + (highVol ? ' 🔥' : '');
    document.getElementById('chartRangeInfo').innerText = "PDH: " + pdh.toFixed(0) + " | PDL: " + pdl.toFixed(0);

    drawCandles(todayCandles.length >= 6 ? todayCandles : candles.slice(-28), vwap, Math.max(pdh, orbHigh), Math.min(pdl, orbLow));

    const pat = detectPatterns(candles, pdh, pdl, orbHigh, orbLow, vwap);
    document.getElementById('patternTitle').innerText = pat.title;
    document.getElementById('patternDesc').innerText = pat.desc;
    document.getElementById('trend5mVal').innerHTML = pat.bias === "BULL" ? '<span class="green">BUY पॅटर्न ▲</span>' : (pat.bias === "BEAR" ? '<span class="red">SELL पॅटर्न ▼</span>' : '<span class="yellow">प्रतीक्षा करा</span>');

    // Separate CE & PE Strike, Entry, SL, Target 1, Target 2
    const atmStrike = Math.round(price / cfg.step) * cfg.step;
    const ceEntry = Math.max(price, vwap);
    const peEntry = Math.min(price, vwap);
    const lossRs = cfg.optSlPts * cfg.lot;

    document.getElementById('ceTitle').innerText = "📈 " + atmStrike + " CE (CALL) प्लॅन";
    document.getElementById('ceDetails').innerHTML =
      "• ब्रेकआउट एन्ट्री: <b>₹" + ceEntry.toFixed(0) + " वर</b><br/>" +
      "• स्पॉट SL: <span class='red'><b>₹" + (ceEntry - cfg.spotSl).toFixed(0) + "</b></span> (-" + cfg.optSlPts + " opt pts)<br/>" +
      "• टार्गेट १ (1:1.5): <span class='green'><b>₹" + (ceEntry + cfg.spotSl * 1.5).toFixed(0) + "</b></span><br/>" +
      "• टार्गेट २ (1:2.2): <span class='green'><b>₹" + (ceEntry + cfg.spotSl * 2.2).toFixed(0) + "</b></span>";

    document.getElementById('peTitle').innerText = "📉 " + atmStrike + " PE (PUT) प्लॅन";
    document.getElementById('peDetails').innerHTML =
      "• ब्रेकडाउन एन्ट्री: <b>₹" + peEntry.toFixed(0) + " खाली</b><br/>" +
      "• स्पॉट SL: <span class='red'><b>₹" + (peEntry + cfg.spotSl).toFixed(0) + "</b></span> (-" + cfg.optSlPts + " opt pts)<br/>" +
      "• टार्गेट १ (1:1.5): <span class='green'><b>₹" + (peEntry - cfg.spotSl * 1.5).toFixed(0) + "</b></span><br/>" +
      "• टार्गेट २ (1:2.2): <span class='green'><b>₹" + (peEntry - cfg.spotSl * 2.2).toFixed(0) + "</b></span>";

    const sigBox = document.getElementById('signalBox');
    const sigHeader = document.getElementById('sigHeader');
    const sigMain = document.getElementById('sigMain');
    const sigSub = document.getElementById('sigSub');

    let actionAdvice = "";

    if (slCount >= 2) {
      sigBox.className = "signal-card sig-wait";
      sigHeader.innerText = "🛑 आजचे २ स्टॉप-लॉस पूर्ण झाले आहेत";
      sigMain.innerText = "ट्रेडिंग बंद करा (DAILY LOCK)";
      sigMain.className = "red";
      sigSub.innerText = "ओव्हरट्रेडिंग टाळा—भांडवल वाचवण्यासाठी उद्या नवीन सत्रात या.";
      actionAdvice = "आज तुमचे २ स्टॉप-लॉस झाले आहेत, त्यामुळे सिस्टम बंद ठेवा आणि उद्या सकाळी ९:३० वाजता या.";
    } else if (!tInfo.prime) {
      sigBox.className = "signal-card sig-wait";
      sigHeader.innerText = "⏳ दुपारचा साईडवेज / Theta Decay झोन (11:45–1:30)";
      sigMain.innerText = "प्रतीक्षा करा (NO TRADE)";
      sigMain.className = "yellow";
      sigSub.innerText = "१:३० नंतर 5m + 15m दोन्ही जुळल्यावरच एन्ट्री घ्या.";
      actionAdvice = "दुपारी १:३० वाजेपर्यंत कोणतीही खरेदी करू नका; १:३० नंतर किंमत <b>₹" + ceEntry.toFixed(0) + "</b> च्या वर क्लोज झाल्यास <b>" + atmStrike + " CE</b> किंवा <b>₹" + peEntry.toFixed(0) + "</b> खाली गेल्यास <b>" + atmStrike + " PE</b> विचार करा.";
    } else if (pat.bias === "BULL" && trend15 === "BULL" && price > vwap && chgPct > -0.75) {
      sigBox.className = "signal-card sig-long";
      sigHeader.innerText = "✅ 5m पॅटर्न + 15m तेजी + VWAP वर (१००% सिंक)";
      sigMain.innerText = "🚀 BUY " + cfg.name + " " + atmStrike + " CE";
      sigMain.className = "green";
      sigSub.innerText = pat.title + " | १:२ टार्गेटसाठी CE खरेदी करा!";
      actionAdvice = "आत्ता <b>" + atmStrike + " CE</b> मध्ये १ लॉट एन्ट्री घ्या, ऑप्शन प्रीमियममध्ये <b>-" + cfg.optSlPts + " पॉईंट्स</b> स्टॉप-लॉस लावा आणि टार्गेट १ आल्यावर SL एन्ट्रीवर आणा.";
    } else if (pat.bias === "BEAR" && trend15 === "BEAR" && price < vwap && chgPct < 0.75) {
      sigBox.className = "signal-card sig-short";
      sigHeader.innerText = "✅ 5m पॅटर्न + 15m मंदी + VWAP खाली (१००% सिंक)";
      sigMain.innerText = "📉 BUY " + cfg.name + " " + atmStrike + " PE";
      sigMain.className = "red";
      sigSub.innerText = pat.title + " | १:२ टार्गेटसाठी PE खरेदी करा!";
      actionAdvice = "आत्ता <b>" + atmStrike + " PE</b> मध्ये १ लॉट एन्ट्री घ्या, ऑप्शन प्रीमियममध्ये <b>-" + cfg.optSlPts + " पॉईंट्स</b> स्टॉप-लॉस लावा आणि टार्गेट १ आल्यावर SL एन्ट्रीवर आणा.";
    } else {
      sigBox.className = "signal-card sig-wait";
      sigHeader.innerText = "🚫 5m आणि 15m एका दिशेने जुळलेले नाहीत";
      sigMain.innerText = "प्रतीक्षा करा (NO TRADE)";
      sigMain.className = "yellow";
      sigSub.innerText = "15m ट्रेंड (" + trend15 + ") आणि 5m पॅटर्न (" + pat.bias + ") एकाच बाजूला येण्याची वाट पहा.";
      actionAdvice = "सध्या 15m आणि 5m मध्ये विरोधाभास आहे—कॅपिटल <b>₹" + cap + "</b> सुरक्षित ठेवण्यासाठी घाईने ट्रेड घेऊ नका.";
    }

    document.getElementById('safeGuideText').innerHTML =
      "• <b>आत्ता काय करावं:</b> " + actionAdvice + "<br/>" +
      "• <b>कॅपिटल व रिस्क:</b> तुमच्या <b>₹" + cap + "</b> भांडवलावर १ लॉट (" + cfg.lot + " qty) मध्ये कमाल <b>-" + cfg.optSlPts + " pts (₹" + lossRs + ")</b> स्टॉप-लॉस ठेवा.<br/>" +
      "• <b>गोल्डन रूल:</b> १:१.५ टार्गेट हिट होताच स्टॉप-लॉस तुमच्या खरेदी किमतीवर (Cost-to-Cost) आणा, म्हणजे तोटा अशक्य होईल.";
  } catch (e) {}
};

setInterval(() => {
  updateClockAndSession();
  if (autoRefresh) {
    tickCounter++;
    if (tickCounter % 10 === 0) requestScan(); // Fetch fresh API every 5s while ticking 0.5s UI
  }
}, 500);

setTimeout(requestScan, 700);
</script>
</body>
</html>
`;

export default function App() {
  const webRef = useRef(null);

  const fetchIndianMarket = async (sym = '^NSEI') => {
    try {
      const headers = { 'User-Agent': 'Mozilla/5.0' };
      const [r5, r15] = await Promise.all([
        fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?interval=5m&range=5d&_t=${Date.now()}`, { headers }),
        fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?interval=15m&range=5d&_t=${Date.now()}`, { headers })
      ]);
      const j5 = await r5.json();
      const j15 = await r15.json();
      if (webRef.current && j5?.chart?.result && j15?.chart?.result) {
        const js = `window.processMarketPayload(${JSON.stringify(j5)}, ${JSON.stringify(j15)}); true;`;
        webRef.current.injectJavaScript(js);
      }
    } catch (e) {}
  };

  useEffect(() => {
    const t = setTimeout(() => fetchIndianMarket('^NSEI'), 1000);
    return () => clearTimeout(t);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#060b14" />
      <WebView
        ref={webRef}
        originWhitelist={['*']}
        source={{ html: HTML_CONTENT }}
        style={styles.webview}
        onMessage={(event) => {
          try {
            const { sym } = JSON.parse(event.nativeEvent.data);
            fetchIndianMarket(sym);
          } catch (e) {}
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#060b14' },
  webview: { flex: 1, backgroundColor: '#060b14' },
});
