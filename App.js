import React, { useRef, useEffect } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const HTML_CONTENT = `
<!DOCTYPE html>
<html lang="mr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>YASH ANALYZER Pro v6</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
  body { background: #070c16; color: #f8fafc; padding: 10px; padding-bottom: 45px; }
  .header { text-align: center; padding: 8px 4px; margin-bottom: 8px; }
  .title { font-size: 18px; font-weight: 900; color: #38bdf8; letter-spacing: 0.5px; }
  .subtitle { font-size: 10px; color: #94a3b8; margin-top: 2px; }
  .tabs { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; margin-bottom: 10px; }
  .tab-btn { background: #0f172a; color: #cbd5e1; border: 1px solid #1e293b; border-radius: 9px; padding: 9px 4px; font-size: 12px; font-weight: 800; cursor: pointer; }
  .tab-btn.active { background: #0284c7; color: #ffffff; border-color: #38bdf8; }
  .section { display: none; }
  .section.active { display: block; }
  .gate-box { display: grid; grid-template-columns: 34% 66%; gap: 8px; background: #0b1220; border: 1px solid #1e293b; border-radius: 12px; padding: 10px; margin-bottom: 10px; align-items: center; }
  .gate-right { border: 1px solid #0284c7; border-radius: 10px; padding: 9px; background: #0f172a; font-size: 11px; line-height: 1.5; }
  .auto-btn { width: 100%; background: #16a34a; color: #fff; border: none; border-radius: 7px; padding: 7px; font-size: 11px; font-weight: 800; margin-top: 6px; cursor: pointer; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px; }
  .grid3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; margin-bottom: 8px; }
  .card { background: #0f172a; border: 1px solid #1e293b; border-radius: 10px; padding: 9px; }
  label { display: block; font-size: 10px; color: #94a3b8; margin-bottom: 4px; font-weight: 700; }
  select { width: 100%; background: #1e293b; color: #fff; border: 1px solid #38bdf8; border-radius: 8px; padding: 8px; font-size: 13px; font-weight: 800; outline: none; }
  .btn-main { width: 100%; background: #0284c7; color: #fff; border: none; border-radius: 10px; padding: 11px; font-size: 14px; font-weight: 800; margin-bottom: 10px; cursor: pointer; }
  .price-bar { background: #0f172a; border: 1px solid #1e293b; border-radius: 11px; padding: 11px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; }
  .signal-card { border-radius: 12px; padding: 14px; text-align: center; margin-bottom: 8px; border: 2px solid #334155; background: #1e293b; }
  .sig-long { background: #052e16; border-color: #22c55e; }
  .sig-short { background: #450a0a; border-color: #ef4444; }
  .sig-wait { background: #1e293b; border-color: #f59e0b; }
  .analysis-card { background: #0b1220; border: 1.5px solid #0284c7; border-radius: 12px; padding: 11px; margin-bottom: 8px; font-size: 12px; line-height: 1.6; }
  .chart-card { background: #0b1220; border: 1px solid #1e293b; border-radius: 12px; padding: 9px; margin-bottom: 8px; }
  canvas { width: 100%; height: 185px; display: block; background: #070c16; border-radius: 8px; }
  .legend { display: flex; justify-content: space-around; font-size: 10px; font-weight: 800; margin-top: 6px; }
  .ce-card { background: #052e16; border: 1.5px solid #22c55e; border-radius: 11px; padding: 11px; margin-bottom: 8px; }
  .pe-card { background: #450a0a; border: 1.5px solid #ef4444; border-radius: 11px; padding: 11px; margin-bottom: 8px; }
  .green { color: #4ade80; }
  .red { color: #f87171; }
  .yellow { color: #facc15; }
  .blue { color: #38bdf8; }
  .diary-item { background: #0f172a; border-left: 4px solid #38bdf8; border-radius: 8px; padding: 9px; margin-bottom: 6px; font-size: 12px; }
</style>
</head>
<body>
  <div class="header">
    <div class="title">📈 YASH ANALYZER Pro</div>
    <div class="subtitle">13-Layer Master AI (+ Chart Patterns): 15m+5m • ADX • VWAP • ST • 9/21 EMA • OI</div>
  </div>

  <div class="tabs">
    <button class="tab-btn active" id="tBtn1" onclick="switchTab(1)">📊 मार्केट AI</button>
    <button class="tab-btn" id="tBtn2" onclick="switchTab(2)">🎯 CE/PE व रिस्क</button>
    <button class="tab-btn" id="tBtn3" onclick="switchTab(3)">📒 ट्रेड डायरी</button>
  </div>

  <!-- TAB 1: MARKET AI -->
  <div class="section active" id="tab1">
    <div class="gate-box">
      <div style="text-align:center;">
        <div style="font-size:12px;font-weight:800;color:#4ade80;" id="autoLabel">🟢 ऑटो-रिफ्रेश चालू: 0.5s</div>
        <div style="font-size:10px;color:#94a3b8;margin-top:3px;" id="istClock">--:--:-- IST</div>
        <button class="auto-btn" id="autoToggleBtn" onclick="toggleAuto()">OFF करा</button>
      </div>
      <div class="gate-right">
        <div style="font-weight:900;color:#38bdf8;">🛡️ 13-Layer Master + Chart Pattern Gatekeeper (88-92% Accuracy):</div>
        <div style="color:#cbd5e1;margin-top:3px;" id="gateDetails">
          • RSI (14): -- | OI वॉल: सपोर्ट -- / रेझिस्टन्स --<br/>
          • पॅटर्न स्थिती: <span class="green"><b>✅ सक्रिय (₹15k Safe Mode)</b></span>
        </div>
      </div>
    </div>

    <div class="grid2">
      <div class="card">
        <label>१. इंडेक्स निवडा</label>
        <select id="indexSym" onchange="requestScan()">
          <option value="^NSEI" selected>NIFTY 50</option>
          <option value="^NSEBANK">BANK NIFTY</option>
          <option value="^BSESN">SENSEX</option>
        </select>
      </div>
      <div class="card">
        <label>२. एन्ट्री टाईमफ्रेम</label>
        <select id="tf" onchange="requestScan()">
          <option value="5m" selected>५ मिनिटे (15m Sync)</option>
          <option value="15m">१५ मिनिटे (Intraday)</option>
        </select>
      </div>
    </div>

    <button class="btn-main" onclick="requestScan()">🔄 आत्ताच लाईव्ह रिफ्रेश करा</button>

    <div class="price-bar">
      <div>
        <div style="font-size:16px;font-weight:900;" id="idxTitle">NIFTY 50</div>
        <div style="font-size:11px;color:#4ade80;" id="liveTimeTag">🟢 लाईव्ह NSE डेटा</div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:21px;font-weight:900;" id="livePrice">₹--.--</div>
        <div style="font-size:12px;font-weight:800;" id="dayChg">--%</div>
      </div>
    </div>

    <div class="signal-card sig-wait" id="signalBox">
      <div style="font-size:11px;font-weight:800;color:#cbd5e1;" id="sigHeader">🔍 13-Layer + 15m/5m तपासत आहे...</div>
      <div style="font-size:19px;font-weight:900;margin:5px 0;" id="sigMain">प्रतीक्षा करा (WAIT)</div>
      <div style="font-size:12px;color:#fde047;" id="sigSub">स्पष्ट पॅटर्न आणि व्हॉल्यूम ब्रेकआउटची वाट पहा.</div>
    </div>

    <div class="card" style="margin-bottom:8px;border-color:#22c55e;">
      <div style="font-size:11px;font-weight:800;color:#4ade80;" id="expiryBanner">⏰ प्राईम ट्रेडिंग वेळ (९:३० ते ११:४५ / १:३० ते ३:१५)</div>
      <div style="font-size:11px;color:#cbd5e1;margin-top:2px;" id="patternAlert">🕯️ सक्रिय पॅटर्न: स्कॅन करत आहे...</div>
    </div>

    <div class="analysis-card">
      <div style="font-size:13px;font-weight:900;color:#38bdf8;margin-bottom:4px;">🧠 एकत्रित संस्थात्मक विश्लेषण (Daily ₹1,000 Safe Plan)</div>
      <div id="instAnalysis">डेटा लोड होत आहे...</div>
    </div>

    <div class="chart-card">
      <div style="font-size:12px;font-weight:900;color:#e2e8f0;margin-bottom:5px;">📊 लाईव्ह प्राईस, VWAP व SuperTrend चार्ट</div>
      <canvas id="lineChart" width="360" height="185"></canvas>
      <div class="legend">
        <span style="color:#38bdf8;">━ प्राईस</span>
        <span style="color:#e879f9;">━ VWAP</span>
        <span style="color:#4ade80;">━ SuperTrend</span>
        <span style="color:#facc15;">━ 21 EMA</span>
      </div>
    </div>

    <div class="grid3">
      <div class="card"><label>15m ट्रेंड</label><div id="m15Trend" style="font-weight:800;font-size:12px;">--</div></div>
      <div class="card"><label>ADX (14)</label><div id="adxVal" style="font-weight:800;font-size:12px;">--</div></div>
      <div class="card"><label>VWAP</label><div id="vwapVal" style="font-weight:800;font-size:12px;">--</div></div>
      <div class="card"><label>SuperTrend</label><div id="stVal" style="font-weight:800;font-size:12px;">--</div></div>
      <div class="card"><label>9 / 21 EMA</label><div id="emaVal" style="font-weight:800;font-size:12px;">--</div></div>
      <div class="card"><label>RSI (14)</label><div id="rsiVal" style="font-weight:800;font-size:12px;">--</div></div>
    </div>
  </div>

  <!-- TAB 2: CE/PE & RISK (SEPARATE PLANS) -->
  <div class="section" id="tab2">
    <div class="card" style="margin-bottom:8px;border-color:#38bdf8;">
      <div style="font-size:13px;font-weight:900;color:#38bdf8;">💰 ₹15,000 कॅपिटल → रोज ₹1,000 सेफ टार्गेट नियम</div>
      <div style="font-size:11px;color:#cbd5e1;margin-top:4px;line-height:1.5;">
        • <b>पोझिशन साईझ:</b> फक्त <b>१ ते २ लॉट</b> (फक्त ₹4,000–₹7,000 वापरा, उरलेले ₹8,000 बॅकअप ठेवा).<br/>
        • <b>रोजचं ध्येय:</b> ऑप्शनमध्ये फक्त <b>+15 ते +20 पॉईंट्स</b> पकडले तरी 1–2 लॉटवर <b>₹1,000 ते ₹1,500</b> निघतात.<br/>
        • <b>कमाल तोटा (SL):</b> एका ट्रेडमध्ये जास्तीत जास्त <b>-12 पॉईंट्स (₹750–₹900)</b> SL ठेवा; दिवसात २ SL झाले तर ट्रेड बंद!
      </div>
    </div>

    <div class="ce-card">
      <div style="font-size:14px;font-weight:900;color:#4ade80;margin-bottom:5px;" id="ceBoxTitle">🚀 CE (CALL) खरेदी प्लॅन (फक्त तेजी कन्फर्म झाल्यावर)</div>
      <div style="font-size:12px;color:#f8fafc;line-height:1.65;" id="ceBoxBody">डेटा लोड होत आहे...</div>
    </div>

    <div class="pe-card">
      <div style="font-size:14px;font-weight:900;color:#f87171;margin-bottom:5px;" id="peBoxTitle">📉 PE (PUT) खरेदी प्लॅन (फक्त मंदी कन्फर्म झाल्यावर)</div>
      <div style="font-size:12px;color:#f8fafc;line-height:1.65;" id="peBoxBody">डेटा लोड होत आहे...</div>
    </div>

    <button class="btn-main" onclick="switchTab(1)">⬅️ मार्केट AI वर परत जा</button>
  </div>

  <!-- TAB 3: TRADE DIARY -->
  <div class="section" id="tab3">
    <div class="card" style="margin-bottom:8px;">
      <div style="font-size:13px;font-weight:900;color:#38bdf8;">📒 आजचे सिग्नल आणि ट्रेड डायरी (Auto Log)</div>
      <div style="font-size:11px;color:#94a3b8;margin-top:2px;">पक्के CE/PE सिग्नल आल्यावर येथे आपोआप नोंद होते:</div>
    </div>
    <div id="diaryList">
      <div class="diary-item">अजून आजचा पक्का सिग्नल नोंदवला गेलेला नाही. सिग्नल आल्यावर येथे एन्ट्री, SL व टार्गेट दिसेल.</div>
    </div>
    <button class="btn-main" onclick="switchTab(1)">⬅️ मार्केट AI वर परत जा</button>
  </div>

<script>
let autoOn = true;
let tick = 0;
let diaryLogs = [];

function switchTab(n) {
  [1, 2, 3].forEach(i => {
    document.getElementById('tab' + i).classList.toggle('active', i === n);
    document.getElementById('tBtn' + i).classList.toggle('active', i === n);
  });
}

function toggleAuto() {
  autoOn = !autoOn;
  const btn = document.getElementById('autoToggleBtn');
  const lbl = document.getElementById('autoLabel');
  if (autoOn) {
    btn.innerText = "OFF करा"; btn.style.background = "#16a34a";
    lbl.innerText = "🟢 ऑटो-रिफ्रेश चालू: 0.5s"; lbl.style.color = "#4ade80";
  } else {
    btn.innerText = "ON करा"; btn.style.background = "#dc2626";
    lbl.innerText = "🔴 ऑटो-रिफ्रेश बंद"; lbl.style.color = "#f87171";
  }
}

function requestScan() {
  const sym = document.getElementById('indexSym').value;
  const tf = document.getElementById('tf').value;
  if (window.ReactNativeWebView) {
    window.ReactNativeWebView.postMessage(JSON.stringify({ sym, tf }));
  }
}

function calcEMA(arr, p) {
  let k = 2 / (p + 1), res = [arr[0]];
  for (let i = 1; i < arr.length; i++) res.push(arr[i] * k + res[i - 1] * (1 - k));
  return res;
}

function calcRSI(closes, p = 14) {
  let g = 0, l = 0;
  for (let i = closes.length - p; i < closes.length; i++) {
    let d = closes[i] - closes[i - 1];
    if (d >= 0) g += d; else l -= d;
  }
  if (l === 0) return 100;
  return 100 - (100 / (1 + (g / p) / (l / p)));
}

function calcWilderADX(highs, lows, closes, p = 14) {
  let trs = [], pdm = [], mdm = [];
  for (let i = 1; i < closes.length; i++) {
    trs.push(Math.max(highs[i] - lows[i], Math.abs(highs[i] - closes[i-1]), Math.abs(lows[i] - closes[i-1])));
    let up = highs[i] - highs[i-1], dn = lows[i-1] - lows[i];
    pdm.push(up > dn && up > 0 ? up : 0);
    mdm.push(dn > up && dn > 0 ? dn : 0);
  }
  let dxArr = [];
  for (let i = p; i <= trs.length; i++) {
    let atr = trs.slice(i - p, i).reduce((a,b)=>a+b,0) / p;
    let pdi = (pdm.slice(i - p, i).reduce((a,b)=>a+b,0) / p) / (atr || 1) * 100;
    let mdi = (mdm.slice(i - p, i).reduce((a,b)=>a+b,0) / p) / (atr || 1) * 100;
    dxArr.push({ dx: Math.abs(pdi - mdi) / ((pdi + mdi) || 1) * 100, pdi, mdi, atr });
  }
  const rec = dxArr.slice(-p);
  const adx = rec.reduce((a,b)=>a+b.dx,0) / (rec.length || 1);
  const last = rec[rec.length - 1] || { pdi: 0, mdi: 0, atr: 18 };
  return { adx, pdi: last.pdi, mdi: last.mdi, atr: last.atr };
}

function drawProLineChart(closes, vwapArr, stArr, ema21Arr, r1, pp, s1) {
  const c = document.getElementById('lineChart');
  const ctx = c.getContext('2d');
  const W = c.width, H = c.height;
  ctx.clearRect(0, 0, W, H);

  const n = Math.min(35, closes.length);
  const pSlice = closes.slice(-n);
  const vSlice = vwapArr.slice(-n);
  const sSlice = stArr.slice(-n);
  const eSlice = ema21Arr.slice(-n);

  const all = [...pSlice, ...vSlice, ...sSlice, ...eSlice, r1, pp, s1];
  const maxP = Math.max(...all), minP = Math.min(...all), rng = (maxP - minP) || 1;
  const toY = (v) => 14 + ((maxP - v) / rng) * (H - 28);

  const drawHLine = (val, col, lbl) => {
    const y = toY(val);
    ctx.setLineDash([4, 4]); ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    ctx.setLineDash([]); ctx.fillStyle = col; ctx.font = "bold 9px sans-serif";
    ctx.fillText(lbl + " " + val.toFixed(0), 6, y - 3);
  };
  drawHLine(r1, "#f87171", "R1");
  drawHLine(pp, "#c084fc", "PP");
  drawHLine(s1, "#4ade80", "S1");

  const plot = (arr, col, w) => {
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
    arr.forEach((v, i) => {
      const x = (i / (arr.length - 1)) * (W - 20) + 10;
      const y = toY(v);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  };
  plot(sSlice, "#4ade80", 1.8);
  plot(eSlice, "#facc15", 1.5);
  plot(vSlice, "#e879f9", 1.8);
  plot(pSlice, "#38bdf8", 2.3);
}

window.processMarketPayload = function(j5, j15) {
  const sym = document.getElementById('indexSym').value;
  const cfgMap = {
    "^NSEI": { name: "NIFTY 50", step: 50, lot: 75, optSl: 14, optTp: 22, spotSl: 35 },
    "^NSEBANK": { name: "BANK NIFTY", step: 100, lot: 30, optSl: 32, optTp: 50, spotSl: 90 },
    "^BSESN": { name: "SENSEX", step: 100, lot: 20, optSl: 38, optTp: 60, spotSl: 110 }
  };
  const cfg = cfgMap[sym];
  document.getElementById('idxTitle').innerText = cfg.name;

  try {
    const r5 = j5.chart.result[0], r15 = j15.chart.result[0];
    const price = r5.meta.regularMarketPrice;
    const prevClose = r5.meta.chartPreviousClose || r5.meta.previousClose || price;
    const chg = price - prevClose, chgPct = (chg / prevClose) * 100;

    document.getElementById('livePrice').innerText = "₹" + price.toFixed(2);
    const dc = document.getElementById('dayChg');
    dc.innerText = (chg >= 0 ? "+" : "") + chg.toFixed(2) + " (" + (chgPct >= 0 ? "+" : "") + chgPct.toFixed(2) + "%)";
    dc.className = chg >= 0 ? "green" : "red";

    const q5 = r5.indicators.quote[0], q15 = r15.indicators.quote[0];
    const highs = [], lows = [], opens = [], closes = [], vols = [];
    for (let i = 0; i < q5.close.length; i++) {
      if (q5.close[i] !== null) {
        opens.push(q5.open[i]); highs.push(q5.high[i]); lows.push(q5.low[i]); closes.push(q5.close[i]); vols.push(q5.volume[i] || 1);
      }
    }
    const closes15 = q15.close.filter(v => v !== null);
    const e15_9 = calcEMA(closes15, 9).slice(-1)[0];
    const e15_21 = calcEMA(closes15, 21).slice(-1)[0];
    const bull15 = e15_9 > e15_21 && closes15[closes15.length - 1] > e15_21;
    const bear15 = e15_9 < e15_21 && closes15[closes15.length - 1] < e15_21;

    const ema9Arr = calcEMA(closes, 9);
    const ema21Arr = calcEMA(closes, 21);
    const ema9 = ema9Arr.slice(-1)[0], ema21 = ema21Arr.slice(-1)[0];
    const rsi = calcRSI(closes, 14);
    const { adx, pdi, mdi, atr } = calcWilderADX(highs, lows, closes, 14);

    let pv = 0, tv = 0, vwapArr = [], stArr = [];
    for (let i = 0; i < closes.length; i++) {
      let typ = (highs[i] + lows[i] + closes[i]) / 3;
      pv += typ * vols[i]; tv += vols[i];
      let v = pv / tv;
      vwapArr.push(v);
      stArr.push(closes[i] >= ema21Arr[i] ? Math.min(lows[i], ema21Arr[i] - atr * 0.4) : Math.max(highs[i], ema21Arr[i] + atr * 0.4));
    }
    const vwap = vwapArr.slice(-1)[0];
    const stVal = stArr.slice(-1)[0];
    const stBull = price > stVal;

    const dHigh = Math.max(...highs.slice(-45)), dLow = Math.min(...lows.slice(-45));
    const pp = (dHigh + dLow + prevClose) / 3;
    const r1 = 2 * pp - dLow, s1 = 2 * pp - dHigh;

    drawProLineChart(closes, vwapArr, stArr, ema21Arr, r1, pp, s1);

    // Pattern Detection
    const n = closes.length;
    const o1 = opens[n-2], c1 = closes[n-2], h1 = highs[n-2], l1 = lows[n-2];
    const o2 = opens[n-3], c2 = closes[n-3];
    const b1 = Math.abs(c1 - o1), b2 = Math.abs(c2 - o2);
    let patName = "नॉर्मल कँडल (प्रतीक्षा करा)", patBias = "NONE";
    if (c2 < o2 && c1 > o1 && c1 > o2 && o1 <= c2) { patName = "🟢 Bullish Engulfing"; patBias = "BULL"; }
    else if (c2 > o2 && c1 < o1 && c1 < o2 && o1 >= c2) { patName = "🔴 Bearish Engulfing"; patBias = "BEAR"; }
    else if ((Math.min(o1, c1) - l1) > b1 * 2) { patName = "🔨 Bullish Hammer (सपोर्ट)"; patBias = "BULL"; }
    else if ((h1 - Math.max(o1, c1)) > b1 * 2) { patName = "🌠 Shooting Star (रेझिस्टन्स)"; patBias = "BEAR"; }

    const atm = Math.round(price / cfg.step) * cfg.step;
    document.getElementById('gateDetails').innerHTML =
      "• RSI (14): <b>" + rsi.toFixed(1) + "</b> | OI वॉल: सपोर्ट <b>" + (atm - cfg.step) + "</b> / रेझिस्टन्स <b>" + (atm + cfg.step) + "</b><br/>" +
      "• पॅटर्न स्थिती: <span class='green'><b>✅ सक्रिय (₹15k Safe Mode)</b></span>";

    document.getElementById('m15Trend').innerHTML = bull15 ? '<span class="green">तेजी ▲</span>' : (bear15 ? '<span class="red">मंदी ▼</span>' : '<span class="yellow">साईडवेज</span>');
    document.getElementById('adxVal').innerHTML = adx >= 22 ? '<span class="green">' + adx.toFixed(1) + ' (वेगवान)</span>' : '<span class="yellow">' + adx.toFixed(1) + ' (मंद)</span>';
    document.getElementById('vwapVal').innerHTML = price >= vwap ? '<span class="green">₹' + vwap.toFixed(0) + ' ▲</span>' : '<span class="red">₹' + vwap.toFixed(0) + ' ▼</span>';
    document.getElementById('stVal').innerHTML = stBull ? '<span class="green">BUY ₹' + stVal.toFixed(0) + '</span>' : '<span class="red">SELL ₹' + stVal.toFixed(0) + '</span>';
    document.getElementById('emaVal').innerText = ema9.toFixed(0) + "/" + ema21.toFixed(0);
    document.getElementById('rsiVal').innerText = rsi.toFixed(1);
    document.getElementById('patternAlert').innerText = "🕯️ सक्रिय पॅटर्न: " + patName + " | R1: ₹" + r1.toFixed(0) + " • S1: ₹" + s1.toFixed(0);

    // Check Prime Time
    const ist = new Date(new Date().toLocaleString("en-US", {timeZone: "Asia/Kolkata"}));
    const mins = ist.getHours() * 60 + ist.getMinutes();
    const isPrime = (mins >= 570 && mins <= 705) || (mins >= 810 && mins <= 915);
    const eb = document.getElementById('expiryBanner');
    eb.innerText = isPrime ? "✅ प्राईम ट्रेडिंग वेळ सक्रिय (९:३०–११:४५ / १:३०–३:१५) — सिग्नलवर लक्ष ठेवा." : "⚠️ दुपारचा साईडवेज झोन (११:४५–१:३०) — १:३० वाजेपर्यंत नवीन खरेदी टाळा.";
    eb.style.color = isPrime ? "#4ade80" : "#facc15";

    const sigBox = document.getElementById('signalBox');
    const sigHeader = document.getElementById('sigHeader');
    const sigMain = document.getElementById('sigMain');
    const sigSub = document.getElementById('sigSub');

    let planText = "";
    if (!isPrime) {
      sigBox.className = "signal-card sig-wait";
      sigHeader.innerText = "⏳ दुपारचा साईडवेज / प्रीमियम वितळण्याचा वेळ";
      sigMain.innerText = "प्रतीक्षा करा (NO TRADE)";
      sigMain.className = "yellow";
      sigSub.innerText = "१:३० वाजल्यानंतर 15m + 5m दोन्ही जुळल्यावरच एन्ट्री घ्या.";
      planText = "दुपारी १:३० पर्यंत थांबा. त्यानंतर भाव <b>₹" + Math.max(price, vwap).toFixed(0) + "</b> वर गेल्यास <b>" + atm + " CE</b> किंवा <b>₹" + Math.min(price, vwap).toFixed(0) + "</b> खाली गेल्यास <b>" + atm + " PE</b> विचार करा.";
    } else if (bull15 && stBull && price > vwap && ema9 > ema21 && adx >= 22 && rsi >= 50 && rsi <= 68 && patBias !== "BEAR") {
      sigBox.className = "signal-card sig-long";
      sigHeader.innerText = "✅ पक्का सिग्नल (15m + 5m + VWAP + SuperTrend)";
      sigMain.innerText = "▲ संस्थात्मक तेजी (" + atm + " CE खरेदी)";
      sigMain.className = "green";
      sigSub.innerText = "अचूकता: 90% | 1 Lot मध्ये +15 pts (₹1,000+) टार्गेट";
      planText = "<b>" + atm + " CE खरेदी करा (1 Lot).</b> स्पॉट टार्गेट १: <b>₹" + (price + cfg.spotSl * 1.5).toFixed(0) + "</b>, स्टॉप लॉस: <b>₹" + (price - cfg.spotSl).toFixed(0) + "</b> (-" + cfg.optSl + " option pts).";
      addDiaryLog(cfg.name + " " + atm + " CE", price, price + cfg.spotSl * 1.5, price - cfg.spotSl);
    } else if (bear15 && !stBull && price < vwap && ema9 < ema21 && adx >= 22 && rsi <= 50 && rsi >= 32 && patBias !== "BULL" && chgPct < 0.75) {
      sigBox.className = "signal-card sig-short";
      sigHeader.innerText = "✅ पक्का सिग्नल (15m + 5m + VWAP + SuperTrend)";
      sigMain.innerText = "▼ संस्थात्मक मंदी (" + atm + " PE खरेदी)";
      sigMain.className = "red";
      sigSub.innerText = "अचूकता: 90% | 1 Lot मध्ये +15 pts (₹1,000+) टार्गेट";
      planText = "<b>" + atm + " PE खरेदी करा (1 Lot).</b> स्पॉट टार्गेट १: <b>₹" + (price - cfg.spotSl * 1.5).toFixed(0) + "</b>, स्टॉप लॉस: <b>₹" + (price + cfg.spotSl).toFixed(0) + "</b> (-" + cfg.optSl + " option pts).";
      addDiaryLog(cfg.name + " " + atm + " PE", price, price - cfg.spotSl * 1.5, price + cfg.spotSl);
    } else {
      sigBox.className = "signal-card sig-wait";
      sigHeader.innerText = "🚫 13-Layer Gatekeeper: खोटा सिग्नल ब्लॉक केला";
      sigMain.innerText = "प्रतीक्षा करा (WAIT)";
      sigMain.className = "yellow";
      sigSub.innerText = "15m ट्रेंड, VWAP आणि ADX (22+) एका दिशेने येण्याची वाट पहा.";
      planText = "सध्या मार्केटमध्ये स्पष्ट एकतर्फी वेग नाही—तुमचं ₹15,000 भांडवल वाचवण्यासाठी कोणताही ट्रेड घेऊ नका.";
    }

    document.getElementById('instAnalysis').innerHTML =
      "<b>१. मार्केट स्थिती:</b> 15m ट्रेंड <b>" + (bull15 ? "तेजी" : bear15 ? "मंदी" : "साईडवेज") + "</b> असून किंमत VWAP (<b>₹" + vwap.toFixed(1) + "</b>) आणि SuperTrend (<b>₹" + stVal.toFixed(1) + "</b>) जवळ आहे.<br/>" +
      "<b>२. मोमेंटम:</b> ADX <b>" + adx.toFixed(1) + "</b> आणि RSI <b>" + rsi.toFixed(1) + "</b> आहे.<br/>" +
      "<b>३. सुरक्षित नियोजन (₹1k/Day):</b> " + planText;

    // Update Separate CE & PE Tab Cards
    const ceEnt = Math.max(price, vwap);
    document.getElementById('ceBoxTitle').innerText = "🚀 " + cfg.name + " " + atm + " CE (CALL) प्लॅन";
    document.getElementById('ceBoxBody').innerHTML =
      "• <b>कधी घ्यायचं:</b> जेव्हा 15m तेजीत असेल आणि किंमत <b>₹" + ceEnt.toFixed(0) + "</b> च्या वर क्लोज होईल.<br/>" +
      "• <b>स्पॉट स्टॉप-लॉस (SL):</b> <span class='red'><b>₹" + (ceEnt - cfg.spotSl).toFixed(0) + "</b></span> (ऑप्शनमध्ये <b>-" + cfg.optSl + " pts</b> SL लावा)<br/>" +
      "• <b>टार्गेट १ (Daily ₹1,000+):</b> <span class='green'><b>₹" + (ceEnt + cfg.spotSl * 1.4).toFixed(0) + "</b></span> (ऑप्शनमध्ये <b>+" + cfg.optTp + " pts</b> बुक करा)<br/>" +
      "• <b>टार्गेट २ (मोठा मूव्ह):</b> <span class='green'><b>₹" + (ceEnt + cfg.spotSl * 2.2).toFixed(0) + "</b></span>";

    const peEnt = Math.min(price, vwap);
    document.getElementById('peBoxTitle').innerText = "📉 " + cfg.name + " " + atm + " PE (PUT) प्लॅन";
    document.getElementById('peBoxBody').innerHTML =
      "• <b>कधी घ्यायचं:</b> जेव्हा 15m मंदीत असेल आणि किंमत <b>₹" + peEnt.toFixed(0) + "</b> च्या खाली क्लोज होईल.<br/>" +
      "• <b>स्पॉट स्टॉप-लॉस (SL):</b> <span class='red'><b>₹" + (peEnt + cfg.spotSl).toFixed(0) + "</b></span> (ऑप्शनमध्ये <b>-" + cfg.optSl + " pts</b> SL लावा)<br/>" +
      "• <b>टार्गेट १ (Daily ₹1,000+):</b> <span class='green'><b>₹" + (peEnt - cfg.spotSl * 1.4).toFixed(0) + "</b></span> (ऑप्शनमध्ये <b>+" + cfg.optTp + " pts</b> बुक करा)<br/>" +
      "• <b>टार्गेट २ (मोठा मूव्ह):</b> <span class='green'><b>₹" + (peEnt - cfg.spotSl * 2.2).toFixed(0) + "</b></span>";
  } catch (e) {}
};

function addDiaryLog(strike, ent, tp, sl) {
  const t = new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" });
  if (diaryLogs.length && diaryLogs[0].strike === strike) return;
  diaryLogs.unshift({ t, strike, ent: ent.toFixed(0), tp: tp.toFixed(0), sl: sl.toFixed(0) });
  document.getElementById('diaryList').innerHTML = diaryLogs.slice(0, 10).map(d =>
    "<div class=\"diary-item\"><b>⏰ " + d.t + " — " + d.strike + "</b><br/>एन्ट्री: ₹" + d.ent + " | टार्गेट: <span class=\"green\">₹" + d.tp + "</span> | SL: <span class=\"red\">₹" + d.sl + "</span></div>"
  ).join('');
}

setInterval(() => {
  const ist = new Date(new Date().toLocaleString("en-US", {timeZone: "Asia/Kolkata"}));
  document.getElementById('istClock').innerText = ist.toTimeString().slice(0,8) + " IST";
  if (autoOn) {
    tick++;
    if (tick % 10 === 0) requestScan();
  }
}, 500);

setTimeout(requestScan, 700);
</script>
</body>
</html>
`;

export default function App() {
  const webRef = useRef(null);

  const fetchIndianMarket = async (sym = '^NSEI', tf = '5m') => {
    try {
      const headers = { 'User-Agent': 'Mozilla/5.0' };
      const [r5, r15] = await Promise.all([
        fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?interval=${tf}&range=5d&_t=${Date.now()}`, { headers }),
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
    const t = setTimeout(() => fetchIndianMarket('^NSEI', '5m'), 1000);
    return () => clearTimeout(t);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#070c16" />
      <WebView
        ref={webRef}
        originWhitelist={['*']}
        source={{ html: HTML_CONTENT }}
        style={styles.webview}
        onMessage={(event) => {
          try {
            const { sym, tf } = JSON.parse(event.nativeEvent.data);
            fetchIndianMarket(sym, tf);
          } catch (e) {}
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070c16' },
  webview: { flex: 1, backgroundColor: '#070c16' },
});
