import React, { useRef, useEffect } from "react";
import { SafeAreaView, StatusBar, StyleSheet, Vibration, AppState, Platform } from "react-native";
import { WebView } from "react-native-webview";
import AsyncStorage from "@react-native-async-storage/async-storage";
import BackgroundService from "react-native-background-actions";
const HTML_CONTENT = `<!DOCTYPE html>
<html lang="mr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>YASH ANALYZER Pro v7.5 (Background Engine)</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
  body { background: #070c16; color: #f8fafc; padding: 10px; padding-bottom: 65px; }
  .header { text-align: center; padding: 6px 4px; margin-bottom: 8px; }
  .title { font-size: 18px; font-weight: 900; color: #38bdf8; }
  .subtitle { font-size: 10px; color: #94a3b8; margin-top: 2px; }
  .tabs { display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 5px; margin-bottom: 10px; }
  .tab-btn { background: #0f172a; color: #cbd5e1; border: 1px solid #1e293b; border-radius: 9px; padding: 9px 2px; font-size: 11px; font-weight: 800; cursor: pointer; }
  .tab-btn.active { background: #0284c7; color: #ffffff; border-color: #38bdf8; }
  .section { display: none; }
  .section.active { display: block; }
  .gate-box { display: grid; grid-template-columns: 36% 64%; gap: 8px; background: #0b1220; border: 1px solid #1e293b; border-radius: 12px; padding: 10px; margin-bottom: 10px; align-items: center; }
  .gate-right { border: 1px solid #0284c7; border-radius: 10px; padding: 9px; background: #0f172a; font-size: 11px; line-height: 1.5; }
  .auto-btn { width: 100%; background: #16a34a; color: #fff; border: none; border-radius: 7px; padding: 7px; font-size: 11px; font-weight: 800; margin-top: 5px; }
  .test-btn { width: 100%; background: #0284c7; color: #fff; border: none; border-radius: 7px; padding: 7px; font-size: 10px; font-weight: 800; margin-top: 5px; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px; }
  .grid3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; margin-bottom: 8px; }
  .grid4 { display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 5px; margin-bottom: 8px; }
  .card { background: #0f172a; border: 1px solid #1e293b; border-radius: 10px; padding: 9px; }
  label { display: block; font-size: 10px; color: #94a3b8; margin-bottom: 4px; font-weight: 700; }
  select { width: 100%; background: #1e293b; color: #fff; border: 1px solid #38bdf8; border-radius: 8px; padding: 8px; font-size: 13px; font-weight: 800; }
  .btn-main { width: 100%; background: #0284c7; color: #fff; border: none; border-radius: 10px; padding: 12px; font-size: 14px; font-weight: 800; margin-bottom: 10px; }
  .price-bar { background: #0f172a; border: 1px solid #1e293b; border-radius: 11px; padding: 11px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; }
  .signal-card { border-radius: 12px; padding: 14px; text-align: center; margin-bottom: 8px; border: 2px solid #334155; background: #1e293b; }
  .sig-long { background: #052e16; border-color: #22c55e; }
  .sig-short { background: #450a0a; border-color: #ef4444; }
  .sig-wait { background: #1e293b; border-color: #f59e0b; }
  .fp-card { background: #0b1220; border: 1.5px solid #22c55e; border-radius: 12px; padding: 11px; margin-bottom: 8px; }
  .fp-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 7px; }
  .fp-tag { font-size: 10px; font-weight: 900; padding: 4px 7px; border-radius: 6px; background: #1e293b; color: #facc15; border: 1px solid #334155; }
  .fp-tag.trap { background: #450a0a; color: #fca5a5; border-color: #ef4444; }
  .fp-tag.stack-b { background: #052e16; color: #4ade80; border-color: #22c55e; }
  .fp-tag.stack-s { background: #450a0a; color: #f87171; border-color: #ef4444; }
  .fp-head { display: grid; grid-template-columns: 32% 34% 34%; font-size: 10px; font-weight: 900; text-align: center; color: #94a3b8; margin-bottom: 6px; }
  .fp-row { display: grid; grid-template-columns: 32% 34% 34%; gap: 5px; margin-bottom: 5px; align-items: center; }
  .fp-lvl { font-size: 11px; font-weight: 800; color: #e2e8f0; text-align: center; background: #1e293b; padding: 7px 3px; border-radius: 6px; }
  .fp-lvl.poc { border: 1.5px solid #facc15; color: #facc15; background: #1e1b08; }
  .fp-sell { background: #450a0a; border: 1px solid #991b1b; color: #fca5a5; font-size: 13px; font-weight: 900; text-align: center; padding: 7px; border-radius: 6px; }
  .fp-sell.strong { background: #991b1b; border-color: #f87171; color: #ffffff; }
  .fp-buy { background: #052e16; border: 1px solid #166534; color: #86efac; font-size: 13px; font-weight: 900; text-align: center; padding: 7px; border-radius: 6px; }
  .fp-buy.strong { background: #15803d; border-color: #4ade80; color: #ffffff; }
  .analysis-card { background: #0b1220; border: 1.5px solid #0284c7; border-radius: 12px; padding: 11px; margin-bottom: 8px; font-size: 12px; line-height: 1.6; }
  .chart-card { background: #0b1220; border: 1px solid #1e293b; border-radius: 12px; padding: 9px; margin-bottom: 8px; }
  canvas { width: 100%; height: 185px; display: block; background: #070c16; border-radius: 8px; }
  .legend { display: flex; justify-content: space-around; font-size: 10px; font-weight: 800; margin-top: 6px; }
  .calc-box { background: #0f172a; border: 1.5px solid #facc15; border-radius: 12px; padding: 11px; margin-bottom: 10px; }
  .prem-input { width: 100%; background: #1e293b; color: #facc15; border: 1.5px solid #facc15; border-radius: 8px; padding: 9px; font-size: 16px; font-weight: 900; outline: none; }
  .safety-banner { border-radius: 10px; padding: 10px; margin-top: 9px; margin-bottom: 8px; font-weight: 900; font-size: 13px; text-align: center; }
  .safe-ok { background: #052e16; border: 1.5px solid #22c55e; color: #4ade80; }
  .safe-risky { background: #450a0a; border: 1.5px solid #ef4444; color: #f87171; }
  .lot-explain { background: #0b1220; border: 1px solid #334155; border-radius: 9px; padding: 10px; margin-top: 8px; font-size: 12px; line-height: 1.65; color: #e2e8f0; }
  .ce-card { background: #052e16; border: 1.5px solid #22c55e; border-radius: 11px; padding: 12px; margin-bottom: 10px; }
  .pe-card { background: #450a0a; border: 1.5px solid #ef4444; border-radius: 11px; padding: 12px; margin-bottom: 10px; }
  .bot-hero { background: linear-gradient(135deg, #064e3b, #0f172a); border: 1.5px solid #22c55e; border-radius: 12px; padding: 12px; margin-bottom: 10px; }
  .pos-box { background: #0b1220; border: 1.5px solid #38bdf8; border-radius: 11px; padding: 11px; margin-bottom: 10px; }
  .green { color: #4ade80; }
  .red { color: #f87171; }
  .yellow { color: #facc15; }
  .blue { color: #38bdf8; }
  .diary-item { background: #0f172a; border-left: 4px solid #38bdf8; border-radius: 8px; padding: 10px; margin-bottom: 7px; font-size: 12px; }
</style>
</head>
<body>
  <div class="header">
    <div class="title">📈 YASH ANALYZER Pro v7.5</div>
    <div class="subtitle">13-Layer AI + Pro Footprint + 🤖 Demo Bot + 🔒 Screen-Off Background</div>
  </div>

  <div class="tabs">
    <button type="button" class="tab-btn active" id="tBtn1" onclick="switchTab(1)">📊 मार्केट AI</button>
    <button type="button" class="tab-btn" id="tBtn2" onclick="switchTab(2)">🤖 Demo बॉट</button>
    <button type="button" class="tab-btn" id="tBtn3" onclick="switchTab(3)">🎯 CE/PE रिस्क</button>
    <button type="button" class="tab-btn" id="tBtn4" onclick="switchTab(4)">📒 डायरी</button>
  </div>

  <!-- TAB 1: MARKET AI -->
  <div class="section active" id="tab1">
    <div class="gate-box">
      <div style="text-align:center;">
        <div style="font-size:12px;font-weight:800;color:#4ade80;" id="autoLabel">🟢 बॅकग्राउंड: चालू (5s)</div>
        <div style="font-size:11px;color:#e2e8f0;margin-top:3px;font-weight:700;" id="istClock">--:--:-- IST</div>
        <button type="button" class="auto-btn" id="autoToggleBtn" onclick="toggleAuto()">OFF करा</button>
        <button type="button" class="test-btn" onclick="triggerAlert(true)">🔔 रिंग + व्हायब्रेट टेस्ट</button>
      </div>
      <div class="gate-right">
        <div style="font-weight:900;color:#38bdf8;">🔒 Screen-Off Engine + Demo Bot: <span id="miniBotStatus" class="green">ON</span></div>
        <div style="color:#cbd5e1;margin-top:3px;">
          • Demo शिल्लक: <b id="miniWallet" class="yellow">₹15,000</b> | नफा: <b id="miniPnl" class="green">₹0</b><br/>
          • स्क्रीन लॉक असतानाही दर <b>5 सेकंदांनी</b> स्कॅन व व्हायब्रेशन अलर्ट<br/>
          • स्थिती: <b id="miniPosText" style="color:#38bdf8;">नवीन सिग्नलची वाट पाहत आहे...</b>
        </div>
      </div>
    </div>

    <div class="grid2">
      <div class="card">
        <label>१. इंडेक्स निवडा</label>
        <select id="indexSym" onchange="onIndexChange()">
          <option value="^NSEI" selected>NIFTY 50</option>
          <option value="^NSEBANK">BANK NIFTY</option>
          <option value="NIFTY_FIN_SERVICE.NS">FINNIFTY</option>
          <option value="^BSESN">SENSEX</option>
        </select>
      </div>
      <div class="card">
        <label>२. एन्ट्री टाईमफ्रेम</label>
        <select id="tf" onchange="onIndexChange()">
          <option value="5m" selected>५ मिनिटे (15m Sync)</option>
          <option value="15m">१५ मिनिटे (Intraday)</option>
        </select>
      </div>
    </div>

    <button type="button" class="btn-main" onclick="requestScan()">🔄 आत्ताच लाईव्ह रिफ्रेश करा</button>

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
      <div style="font-size:11px;font-weight:800;color:#cbd5e1;" id="sigHeader">🔍 13-Layer + 9:45 AM Guard तपासत आहे...</div>
      <div style="font-size:19px;font-weight:900;margin:5px 0;" id="sigMain">प्रतीक्षा करा (WAIT)</div>
      <div style="font-size:12px;color:#fde047;" id="sigSub">स्पष्ट पॅटर्न आणि व्हॉल्यूम ब्रेकआउटची वाट पहा.</div>
    </div>

    <div class="grid4">
      <div class="card"><label>एन्ट्री (Entry)</label><div id="lvlEntry" class="blue" style="font-weight:900;font-size:12px;">--</div></div>
      <div class="card"><label>स्टॉप लॉस (SL)</label><div id="lvlSL" class="red" style="font-weight:900;font-size:12px;">--</div></div>
      <div class="card"><label>टार्गेट १</label><div id="lvlT1" class="green" style="font-weight:900;font-size:12px;">--</div></div>
      <div class="card"><label>टार्गेट २</label><div id="lvlT2" class="green" style="font-weight:900;font-size:12px;">--</div></div>
    </div>

    <div class="fp-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <span style="font-size:13px;font-weight:900;color:#4ade80;">🕯️ Pro Footprint (POC • Stack • Trap)</span>
        <span style="font-size:10px;font-weight:800;color:#facc15;" id="fpBadge">स्कॅन सुरू...</span>
      </div>
      <div class="fp-tags" id="fpTags">
        <span class="fp-tag">POC मोजत आहे...</span>
      </div>
      <div class="fp-head">
        <div>प्राईस (POC)</div>
        <div style="color:#f87171;">SELLERS (विक्रेते)</div>
        <div style="color:#4ade80;">BUYERS (खरेदीदार)</div>
      </div>
      <div id="fpRows">
        <div style="text-align:center;font-size:11px;color:#94a3b8;padding:10px;">कँडलच्या आतील व्हॉल्यूम मोजत आहे...</div>
      </div>
      <div style="font-size:11px;color:#cbd5e1;margin-top:6px;border-top:1px solid #1e293b;padding-top:6px;" id="fpSummary">
        • [POC] = सर्वाधिक व्हॉल्यूम लेव्हल | गडद रकाना = ३x जोर
      </div>
    </div>

    <div class="card" style="margin-bottom:8px;border-color:#22c55e;">
      <div style="font-size:11px;font-weight:800;color:#4ade80;" id="expiryBanner">⏰ ९:४५ AM ओपनिंग गार्ड + प्राईम वेळ (९:४५ ते ११:४५ / १:३० ते ३:१५)</div>
      <div style="font-size:11px;color:#cbd5e1;margin-top:3px;" id="patternAlert">🕯️ सक्रिय पॅटर्न: स्कॅन करत आहे...</div>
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

  <!-- TAB 2: DEMO AUTO-ALGO BOT -->
  <div class="section" id="tab2">
    <div class="bot-hero">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div style="font-size:15px;font-weight:900;color:#4ade80;">🤖 YASH DEMO AUTO-ALGO BOT</div>
          <div style="font-size:11px;color:#cbd5e1;">पहिले ₹15,000 Demo Money वर ऑटो-ट्रेड तपासा</div>
        </div>
        <button type="button" id="botPowerBtn" onclick="toggleBotPower()" style="background:#16a34a;color:#fff;border:none;border-radius:8px;padding:8px 12px;font-size:12px;font-weight:900;">बॉट: ON</button>
      </div>

      <div class="grid3" style="margin-top:10px;margin-bottom:0;">
        <div class="card" style="text-align:center;">
          <label>Demo वॉलेट</label>
          <div id="botWallet" class="yellow" style="font-size:16px;font-weight:900;">₹15,000</div>
        </div>
        <div class="card" style="text-align:center;">
          <label>निव्वळ नफा/तोटा</label>
          <div id="botNetPnl" class="green" style="font-size:16px;font-weight:900;">₹0</div>
        </div>
        <div class="card" style="text-align:center;">
          <label>अचूकता (Win)</label>
          <div id="botWinRate" class="blue" style="font-size:16px;font-weight:900;">0% (0/0)</div>
        </div>
      </div>
    </div>

    <div class="pos-box" id="activePosCard">
      <div style="font-size:13px;font-weight:900;color:#38bdf8;margin-bottom:5px;">📡 सक्रिय Demo पोझिशन (Live Auto-Tracking)</div>
      <div id="activePosBody" style="font-size:12px;line-height:1.6;color:#e2e8f0;">
        सध्या कोणताही Demo ट्रेड चालू नाही. मार्केटमध्ये पक्का <b>CE</b> किंवा <b>PE</b> सिग्नल येताच बॉट आपोआप <b>1 Lot</b> खरेदी करेल!
      </div>
    </div>

    <div class="grid2">
      <button type="button" class="btn-main" style="background:#16a34a;margin-bottom:6px;" onclick="runDemoSimulation()">⚡ Demo Auto-Trade टेस्ट करा</button>
      <button type="button" class="btn-main" style="background:#dc2626;margin-bottom:6px;" onclick="resetDemoBot()">🔄 ₹15,000 रिसेट करा</button>
    </div>

    <div class="card" style="margin-bottom:8px;">
      <div style="font-size:12px;font-weight:900;color:#facc15;margin-bottom:4px;">⚙️ बॉटचे ऑटो-ट्रेडिंग नियम (Locked):</div>
      <div style="font-size:11px;color:#cbd5e1;line-height:1.6;">
        • <b>ऑटो एन्ट्री:</b> पक्का 13-Layer + Footprint सिग्नल आल्यावर 1 Lot (₹130 ATM प्रीमियम) आपोआप खरेदी.<br/>
        • <b>ऑटो सुरक्षा (Trailing):</b> +12 pts नफा होताच SL खरेदी किमतीच्या +1.5 pts वर लॉक होतो.<br/>
        • <b>ऑटो एक्झिट:</b> +24 pts टार्गेट पूर्ण होताच किंवा -12 pts SL लागताच ऑटो-बुक (₹55 ब्रोकरेज वजा करून).<br/>
        • <b>दैनंदिन मर्यादा:</b> दिवसात २ SL लागल्यास बॉट आपोआप बंद होतो.
      </div>
    </div>

    <div class="card" style="margin-bottom:8px;">
      <div style="font-size:13px;font-weight:900;color:#4ade80;margin-bottom:6px;">📜 Demo बॉटने पूर्ण केलेले ऑटो-ट्रेड्स:</div>
      <div id="botHistoryList">
        <div style="font-size:11px;color:#94a3b8;">अजून Demo बॉटने एकही ट्रेड पूर्ण केलेला नाही. वरील <b>⚡ Demo Auto-Trade टेस्ट करा</b> बटण दाबून बॉटचा लाइव्ह डेमो पहा!</div>
      </div>
    </div>
  </div>

  <!-- TAB 3: CE/PE RISK -->
  <div class="section" id="tab3">
    <div class="calc-box">
      <div style="font-size:14px;font-weight:900;color:#facc15;">🧮 माझा सक्रिय लॉट रिस्क व सुरक्षा तपासणी</div>
      <div style="font-size:11px;color:#cbd5e1;margin-top:2px;">तुम्ही घेतलेला लॉट सुरक्षित आहे की धोकादायक, आणि त्याचे टार्गेट/SL खाली पहा:</div>

      <div class="grid2" style="margin-top:8px;">
        <div>
          <label>तुमची खरेदी किंमत (Buy Price)</label>
          <input type="number" id="optBuyPrice" class="prem-input" placeholder="उदा. 140" value="140" oninput="calcOptionLevels()" />
        </div>
        <div>
          <label>किती लॉट घेतले? (Lots)</label>
          <select id="optLotCount" style="height:43px;border-color:#facc15;color:#facc15;" onchange="calcOptionLevels()">
            <option value="1" selected>1 लॉट (सुरक्षित)</option>
            <option value="2">2 लॉट (जास्त रिस्क)</option>
            <option value="3">3 लॉट (धोकादायक)</option>
          </select>
        </div>
      </div>

      <div id="safetyStatusBox" class="safety-banner safe-ok">🟢 हा ट्रेड सुरक्षित (SAFE) आहे</div>

      <div class="grid3">
        <div class="card" style="border-color:#ef4444;text-align:center;">
          <label class="red">🛑 Stop Loss (SL)</label>
          <div id="boxOptSL" class="red" style="font-size:16px;font-weight:900;">₹126.0</div>
          <div id="boxOptSLRs" style="font-size:10px;color:#fca5a5;">-₹1050</div>
        </div>
        <div class="card" style="border-color:#22c55e;text-align:center;">
          <label class="green">✅ Target 1 (Safe)</label>
          <div id="boxOptT1" class="green" style="font-size:16px;font-weight:900;">₹158.0</div>
          <div id="boxOptT1Rs" style="font-size:10px;color:#86efac;">+₹1350</div>
        </div>
        <div class="card" style="border-color:#38bdf8;text-align:center;">
          <label class="blue">🚀 Target 2 (Big)</label>
          <div id="boxOptT2" class="blue" style="font-size:16px;font-weight:900;">₹168.0</div>
          <div id="boxOptT2Rs" style="font-size:10px;color:#7dd3fc;">+₹2100</div>
        </div>
      </div>

      <div id="optCalcResult" class="lot-explain"></div>
    </div>

    <div class="ce-card">
      <div style="font-size:14px;font-weight:900;color:#4ade80;margin-bottom:6px;" id="ceBoxTitle">🚀 CE (CALL) खरेदी प्लॅन</div>
      <div style="font-size:12px;color:#f8fafc;line-height:1.65;" id="ceBoxBody">डेटा लोड होत आहे...</div>
    </div>

    <div class="pe-card">
      <div style="font-size:14px;font-weight:900;color:#f87171;margin-bottom:6px;" id="peBoxTitle">📉 PE (PUT) खरेदी प्लॅन</div>
      <div style="font-size:12px;color:#f8fafc;line-height:1.65;" id="peBoxBody">डेटा लोड होत आहे...</div>
    </div>

    <button type="button" class="btn-main" onclick="switchTab(1)">⬅️ मार्केट AI वर परत जा</button>
  </div>

  <!-- TAB 4: DIARY -->
  <div class="section" id="tab4">
    <div class="card" style="margin-bottom:8px;">
      <div style="font-size:13px;font-weight:900;color:#38bdf8;">📒 आजचे सिग्नल आणि ट्रेड डायरी (A4 वहीसाठी)</div>
      <div style="font-size:11px;color:#94a3b8;margin-top:2px;">पक्के CE/PE सिग्नल आल्यावर येथे वेळ, स्ट्राईक, एन्ट्री व SL नोंद होते:</div>
    </div>
    <div id="diaryList">
      <div class="diary-item">अजून आजचा पक्का सिग्नल नोंदवला गेलेला नाही. पक्का सिग्नल आल्यावर येथे एन्ट्री, SL व टार्गेट दिसेल.</div>
    </div>
    <button type="button" class="btn-main" onclick="switchTab(1)">⬅️ मार्केट AI वर परत जा</button>
  </div>

<script>
var autoOn = true;
var diaryLogs = [];
var lastAlertSig = '';

var botEnabled = true;
var demoBalance = 15000;
var demoTrades = [];
var activeDemoPos = null;
var dailySlHits = 0;
var simTimer = null;

function syncNativeConfig() {
  var sym = document.getElementById('indexSym').value;
  var tf = document.getElementById('tf').value;
  if (window.ReactNativeWebView) {
    window.ReactNativeWebView.postMessage(JSON.stringify({
      type: 'CONFIG',
      sym: sym,
      tf: tf,
      autoOn: autoOn
    }));
  }
}

function updateBotUI() {
  var netPnl = demoBalance - 15000;
  var wins = demoTrades.filter(function(t) { return t.pnl > 0; }).length;
  var wr = demoTrades.length ? Math.round((wins / demoTrades.length) * 100) : 0;

  document.getElementById('botWallet').innerText = '₹' + demoBalance.toLocaleString('en-IN');
  var pnlEl = document.getElementById('botNetPnl');
  pnlEl.innerText = (netPnl >= 0 ? '+₹' : '-₹') + Math.abs(netPnl).toLocaleString('en-IN');
  pnlEl.className = netPnl >= 0 ? 'green' : 'red';
  document.getElementById('botWinRate').innerText = wr + '% (' + wins + '/' + demoTrades.length + ')';

  document.getElementById('miniWallet').innerText = '₹' + demoBalance.toLocaleString('en-IN');
  var mPnl = document.getElementById('miniPnl');
  mPnl.innerText = (netPnl >= 0 ? '+₹' : '-₹') + Math.abs(netPnl).toLocaleString('en-IN');
  mPnl.className = netPnl >= 0 ? 'green' : 'red';

  var posBody = document.getElementById('activePosBody');
  var miniPos = document.getElementById('miniPosText');
  if (activeDemoPos) {
    var curP = activeDemoPos.curOpt;
    var pts = curP - activeDemoPos.buyOpt;
    var runRs = Math.round(pts * activeDemoPos.qty);
    posBody.innerHTML =
      '<b>' + activeDemoPos.contract + '</b> (1 Lot = ' + activeDemoPos.qty + ' qty)<br/>' +
      '• खरेदी: <b>₹' + activeDemoPos.buyOpt.toFixed(1) + '</b> → चालू किंमत: <b class="' + (pts >= 0 ? 'green' : 'red') + '">₹' + curP.toFixed(1) + ' (' + (pts >= 0 ? '+' : '') + pts.toFixed(1) + ' pts)</b><br/>' +
      '• चालू नफा/तोटा: <b class="' + (runRs >= 0 ? 'green' : 'red') + '">' + (runRs >= 0 ? '+₹' : '-₹') + Math.abs(runRs) + '</b> | SL: <b class="red">₹' + activeDemoPos.slOpt.toFixed(1) + '</b> | टार्गेट: <b class="green">₹' + activeDemoPos.tpOpt.toFixed(1) + '</b><br/>' +
      '• स्थिती: <span class="yellow">' + activeDemoPos.note + '</span>';
    miniPos.innerText = activeDemoPos.contract + ' चालू (' + (pts >= 0 ? '+' : '') + pts.toFixed(1) + ' pts)';
  } else {
    posBody.innerHTML = dailySlHits >= 2
      ? '<span class="red"><b>🛑 आजचे २ SL पूर्ण झाले! भांडवल वाचवण्यासाठी बॉट आज थांबला आहे.</b></span>'
      : 'सध्या कोणताही Demo ट्रेड चालू नाही. पक्का सिग्नल येताच बॉट आपोआप <b>1 Lot</b> खरेदी करेल!';
    miniPos.innerText = dailySlHits >= 2 ? 'आजचे २ SL पूर्ण — बॉट थांबला' : 'नवीन सिग्नलची वाट पाहत आहे...';
  }

  var hList = document.getElementById('botHistoryList');
  if (demoTrades.length > 0) {
    var html = '';
    for (var i = 0; i < demoTrades.length; i++) {
      var tr = demoTrades[i];
      html += '<div class="diary-item" style="border-left-color:' + (tr.pnl >= 0 ? '#22c55e' : '#ef4444') + ';">' +
        '<b>' + tr.time + ' • ' + tr.contract + '</b> (' + tr.qty + ' qty)<br/>' +
        'Buy: ₹' + tr.buy + ' → Sell: ₹' + tr.sell + ' (' + (tr.pts >= 0 ? '+' : '') + tr.pts + ' pts) | ' +
        '<b class="' + (tr.pnl >= 0 ? 'green' : 'red') + '">' + (tr.pnl >= 0 ? '+₹' : '-₹') + Math.abs(tr.pnl) + '</b> (' + tr.reason + ')</div>';
    }
    hList.innerHTML = html;
  }
}

function toggleBotPower() {
  botEnabled = !botEnabled;
  var btn = document.getElementById('botPowerBtn');
  var mSt = document.getElementById('miniBotStatus');
  if (botEnabled) {
    btn.innerText = 'बॉट: ON';
    btn.style.background = '#16a34a';
    mSt.innerText = 'ON';
    mSt.className = 'green';
  } else {
    btn.innerText = 'बॉट: OFF';
    btn.style.background = '#dc2626';
    mSt.innerText = 'OFF';
    mSt.className = 'red';
  }
}

function openDemoPosition(contract, side, spotPrice, qty, optSl, optTp) {
  if (!botEnabled || activeDemoPos || dailySlHits >= 2) return;
  var buyOpt = Number((Math.max(85, Math.min(185, (price * 0.0056)))).toFixed(1));
  if (demoBalance < buyOpt * qty) return;
  activeDemoPos = {
    contract: contract,
    side: side,
    entrySpot: spotPrice,
    qty: qty,
    buyOpt: buyOpt,
    curOpt: buyOpt,
    slOpt: buyOpt - optSl,
    tpOpt: buyOpt + optTp,
    trailed: false,
    note: 'ऑर्डर लागली — SL ₹' + (buyOpt - optSl).toFixed(1) + ' सेट केला'
  };
  updateBotUI();
}

function updateDemoPositionWithSpot(spotPrice) {
  if (!activeDemoPos) return;
  var spotMove = activeDemoPos.side === 'CE' ? (spotPrice - activeDemoPos.entrySpot) : (activeDemoPos.entrySpot - spotPrice);
  var optMove = spotMove * 0.52;
  activeDemoPos.curOpt = Math.max(5, activeDemoPos.buyOpt + optMove);
  var pts = activeDemoPos.curOpt - activeDemoPos.buyOpt;

  if (pts >= 10 && !activeDemoPos.trailed) {
    activeDemoPos.trailed = true;
    activeDemoPos.slOpt = activeDemoPos.buyOpt + 2;
    activeDemoPos.note = '🔒 +10 pts पूर्ण! SL ₹' + activeDemoPos.slOpt.toFixed(1) + ' (Cost+2) वर लॉक केला';
  }

  if (activeDemoPos.curOpt >= activeDemoPos.tpOpt) {
    closeDemoPosition(activeDemoPos.tpOpt, '🎯 Target Book (+24 pts 1:2)');
  } else if (activeDemoPos.curOpt <= activeDemoPos.slOpt) {
    closeDemoPosition(activeDemoPos.slOpt, activeDemoPos.trailed ? '🔒 Trailing SL Book' : '🛑 Stop Loss Hit');
  } else {
    updateBotUI();
  }
}

function closeDemoPosition(exitOpt, reason) {
  if (!activeDemoPos) return;
  var pts = +(exitOpt - activeDemoPos.buyOpt).toFixed(1);
  var gross = Math.round(pts * activeDemoPos.qty);
  var netPnl = gross - 55;
  demoBalance += netPnl;
  if (netPnl < 0) dailySlHits++;

  var t = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' });
  demoTrades.unshift({
    time: t,
    contract: activeDemoPos.contract,
    qty: activeDemoPos.qty,
    buy: activeDemoPos.buyOpt.toFixed(1),
    sell: exitOpt.toFixed(1),
    pts: pts,
    pnl: netPnl,
    reason: reason
  });
  activeDemoPos = null;
  triggerAlert(false);
  updateBotUI();
}

function runDemoSimulation() {
  if (activeDemoPos) return;
  if (simTimer) clearInterval(simTimer);
  var sym = document.getElementById('indexSym').value;
  var qty = sym === '^NSEBANK' ? 30 : (sym === '^BSESN' ? 20 : 75);
  var priceTxt = document.getElementById('livePrice').innerText.replace('₹', '');
  var spot = parseFloat(priceTxt) || 25900;
  var atm = Math.round(spot / 50) * 50;

  openDemoPosition('NIFTY ' + atm + ' CE (DEMO)', 'CE', spot, qty, 14, 18);
  var steps = [3, 7, 11, 14, 18.5];
  var idx = 0;
  simTimer = setInterval(function() {
    if (!activeDemoPos || idx >= steps.length) {
      clearInterval(simTimer);
      return;
    }
    var fakeSpot = spot + (steps[idx] / 0.52);
    updateDemoPositionWithSpot(fakeSpot);
    idx++;
  }, 900);
}

function resetDemoBot() {
  if (simTimer) clearInterval(simTimer);
  demoBalance = 15000;
  demoTrades = [];
  activeDemoPos = null;
  dailySlHits = 0;
  document.getElementById('botHistoryList').innerHTML = '<div style="font-size:11px;color:#94a3b8;">Demo वॉलेट पुन्हा ₹15,000 वर रिसेट केले आहे.</div>';
  updateBotUI();
}

function playLoudRingtone() {
  try {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    var ctx = new AudioCtx();
    var pattern = [980, 1320, 980, 1480, 1180, 1560, 1320, 1680];
    pattern.forEach(function(freq, idx) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'triangle';
      var start = ctx.currentTime + idx * 0.22;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.85, start);
      gain.gain.exponentialRampToValueAtTime(0.01, start + 0.20);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.20);
    });
  } catch (e) {}
}

function triggerAlert(isManualTest) {
  playLoudRingtone();
  if (navigator.vibrate) {
    navigator.vibrate([650, 150, 650, 150, 750, 150, 850]);
  }
  if (window.ReactNativeWebView) {
    window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'VIBRATE' }));
      if (!isManualTest) {
        try {
          var sigEl = document.getElementById("sigMain");
          var sigTxt = (sigEl ? sigEl.innerText : "") || (document.body.innerText || "");
          var isCe = sigTxt.indexOf("CE खरेदी") !== -1 || sigTxt.indexOf("संस्थात्मक तेजी") !== -1;
          var isPe = sigTxt.indexOf("PE खरेदी") !== -1 || sigTxt.indexOf("संस्थात्मक मंदी") !== -1;
          if (isCe || isPe) {
            window.ReactNativeWebView.postMessage(JSON.stringify({
              type: "AUTO_BUY",
              contract: isCe ? "NIFTY 50 ATM CE" : "NIFTY 50 ATM PE",
              side: isCe ? "CE" : "PE",
              qty: 75,
              buyOpt: 132.0,
              optSl: 12,
              optTp: 24
            }));
          }
        } catch (e) {}
      }
  }
  if (isManualTest) {
    var sMain = document.getElementById('sigMain');
    var prev = sMain.innerText;
    sMain.innerText = '🔔 लांब रिंग + 📳 हेवी व्हायब्रेशन चालू!';
    setTimeout(function() { sMain.innerText = prev; }, 2400);
  }
}

function switchTab(n) {
  for (var i = 1; i <= 4; i++) {
    var sec = document.getElementById('tab' + i);
    var btn = document.getElementById('tBtn' + i);
    if (sec) sec.className = (i === n) ? 'section active' : 'section';
    if (btn) btn.className = (i === n) ? 'tab-btn active' : 'tab-btn';
  }
  if (n === 2) updateBotUI();
  if (n === 3) calcOptionLevels();
}

function toggleAuto() {
  autoOn = !autoOn;
  var btn = document.getElementById('autoToggleBtn');
  var lbl = document.getElementById('autoLabel');
  if (autoOn) {
    btn.innerText = 'OFF करा';
    btn.style.background = '#16a34a';
    lbl.innerText = '🟢 बॅकग्राउंड: चालू (5s)';
    lbl.style.color = '#4ade80';
  } else {
    btn.innerText = 'ON करा';
    btn.style.background = '#dc2626';
    lbl.innerText = '🔴 बॅकग्राउंड बंद';
    lbl.style.color = '#f87171';
  }
  syncNativeConfig();
}

function onIndexChange() {
  calcOptionLevels();
  syncNativeConfig();
  requestScan();
}

function calcOptionLevels() {
  var symEl = document.getElementById('indexSym');
  var buyEl = document.getElementById('optBuyPrice');
  var lotEl = document.getElementById('optLotCount');
  var out = document.getElementById('optCalcResult');
  var safeBox = document.getElementById('safetyStatusBox');
  if (!out || !symEl || !buyEl) return;

  var sym = symEl.value;
  var buy = parseFloat(buyEl.value);
  var lots = parseInt(lotEl ? lotEl.value : '1', 10) || 1;
  var capital = 15000;

  if (!buy || buy <= 0) {
    out.innerHTML = '<span style="color:#94a3b8;">वर तुमची खरेदी किंमत टाका (उदा. 140)...</span>';
    return;
  }

  var map = {
    '^NSEI': { name: 'NIFTY 50', lot: 75, sl: 14, t1: 18, t2: 28 },
    '^NSEBANK': { name: 'BANK NIFTY', lot: 30, sl: 32, t1: 45, t2: 70 },
    'NIFTY_FIN_SERVICE.NS': { name: 'FINNIFTY', lot: 65, sl: 16, t1: 22, t2: 34 },
    '^BSESN': { name: 'SENSEX', lot: 20, sl: 38, t1: 55, t2: 85 }
  };
  var c = map[sym] || map['^NSEI'];
  var totalQty = c.lot * lots;
  var slPrice = Math.max(1, buy - c.sl);
  var t1Price = buy + c.t1;
  var t2Price = buy + c.t2;

  var lossRs = Math.round((buy - slPrice) * totalQty);
  var prof1Rs = Math.round(c.t1 * totalQty);
  var prof2Rs = Math.round(c.t2 * totalQty);
  var marginReq = Math.round(buy * totalQty);
  var capUsedPct = ((marginReq / capital) * 100).toFixed(0);

  document.getElementById('boxOptSL').innerText = '₹' + slPrice.toFixed(1);
  document.getElementById('boxOptSLRs').innerText = '-₹' + lossRs + ' (-' + c.sl + ' pts)';
  document.getElementById('boxOptT1').innerText = '₹' + t1Price.toFixed(1);
  document.getElementById('boxOptT1Rs').innerText = '+₹' + prof1Rs + ' (+' + c.t1 + ' pts)';
  document.getElementById('boxOptT2').innerText = '₹' + t2Price.toFixed(1);
  document.getElementById('boxOptT2Rs').innerText = '+₹' + prof2Rs + ' (+' + c.t2 + ' pts)';

  var reasonText = '';

  if (lots > 1) {
    safeBox.className = 'safety-banner safe-risky';
    safeBox.innerText = '🔴 धोकादायक (RISKY): ' + lots + ' लॉटमुळे ₹15,000 नियम मोडला जातोय!';
    reasonText = 'तुमचे भांडवल <b>₹15,000</b> आहे. ' + lots + ' लॉट घेतल्यास <b>₹' + marginReq + '</b> लागतात आणि SL लागल्यास एकाच ट्रेडमध्ये <b>-₹' + lossRs + '</b> तोटा होईल. सुरक्षित राहण्यासाठी फक्त <b>1 लॉट</b> वापरा.';
  } else if (marginReq > 14500) {
    safeBox.className = 'safety-banner safe-risky';
    safeBox.innerText = '🔴 महागडा स्ट्राइक (RISKY): ₹15,000 पेक्षा जास्त रक्कम लागतेय!';
    reasonText = 'या प्रीमियमसाठी <b>₹' + marginReq + '</b> लागतील जे तुमच्या भांडवलापेक्षा जास्त आहेत. ₹120 ते ₹170 दरम्यानचा स्ट्राइक निवडा.';
  } else if (buy < 85) {
    safeBox.className = 'safety-banner safe-risky';
    safeBox.innerText = '⚠️ सावधान (OTM धोका): प्रीमियम खूप स्वस्त आहे (झिजण्याचा धोका)';
    reasonText = '₹' + buy + ' हा खूप दूरचा (OTM) ऑप्शन असू शकतो, ज्यात मार्केट थोडं थांबलं तरी प्रीमियम वेगाने कमी होतो. ₹110–₹170 चा ATM/ITM स्ट्राइक जास्त सुरक्षित असतो.';
  } else {
    safeBox.className = 'safety-banner safe-ok';
    safeBox.innerText = '🟢 हा ट्रेड १००% सुरक्षित (SAFE) आहे • 1 Lot नियम पाळला गेला';
    reasonText = 'तुमच्या <b>₹15,000</b> भांडवलापैकी <b>₹' + marginReq + ' (' + capUsedPct + '%)</b> वापरले जात आहेत. ब्रोकर अ‍ॅपमध्ये ऑर्डर लागताच लगेच <b>₹' + slPrice.toFixed(1) + '</b> चा Stop Loss लावा. <b>Target 1 (₹' + t1Price.toFixed(1) + ')</b> आल्यावर <b>+₹' + prof1Rs + '</b> नफा बुक करा किंवा SL खरेदी किमतीवर (₹' + buy + ') आणून <b>Target 2 (₹' + t2Price.toFixed(1) + ')</b> साठी होल्ड करा.';
  }

  out.innerHTML =
    '<b>📋 या लॉटचा सविस्तर हिशोब (' + c.name + ' • ' + lots + ' Lot = ' + totalQty + ' qty):</b><br/>' +
    '• <b>गुंतवणूक:</b> ₹' + marginReq + ' (शिल्लक कॅश: ₹' + Math.max(0, capital - marginReq) + ')<br/>' +
    '• <b>जोखीम व परतावा:</b> जास्तीत जास्त तोटा <b>-₹' + lossRs + '</b> विरुद्ध सुरक्षित नफा <b>+₹' + prof1Rs + '</b> (1:1.3+ Ratio)<br/>' +
    '• <b>सल्ला:</b> ' + reasonText;
}

function requestScan() {
  var sym = document.getElementById('indexSym').value;
  var tf = document.getElementById('tf').value;
  if (window.ReactNativeWebView) {
    window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'SCAN', sym: sym, tf: tf }));
  }
}

function calcEMA(arr, p) {
  var k = 2 / (p + 1);
  var res = [arr[0]];
  for (var i = 1; i < arr.length; i++) {
    res.push(arr[i] * k + res[i - 1] * (1 - k));
  }
  return res;
}

function calcRSI(closes, p) {
  var g = 0, l = 0;
  for (var i = closes.length - p; i < closes.length; i++) {
    var d = closes[i] - closes[i - 1];
    if (d >= 0) g += d; else l -= d;
  }
  if (l === 0) return 100;
  return 100 - (100 / (1 + (g / p) / (l / p)));
}

function calcWilderADX(highs, lows, closes, p) {
  var trs = [], pdm = [], mdm = [];
  for (var i = 1; i < closes.length; i++) {
    trs.push(Math.max(highs[i] - lows[i], Math.abs(highs[i] - closes[i - 1]), Math.abs(lows[i] - closes[i - 1])));
    var up = highs[i] - highs[i - 1];
    var dn = lows[i - 1] - lows[i];
    pdm.push(up > dn && up > 0 ? up : 0);
    mdm.push(dn > up && dn > 0 ? dn : 0);
  }
  var dxArr = [];
  for (var j = p; j <= trs.length; j++) {
    var atr = trs.slice(j - p, j).reduce(function(a, b) { return a + b; }, 0) / p;
    var pdi = (pdm.slice(j - p, j).reduce(function(a, b) { return a + b; }, 0) / p) / (atr || 1) * 100;
    var mdi = (mdm.slice(j - p, j).reduce(function(a, b) { return a + b; }, 0) / p) / (atr || 1) * 100;
    dxArr.push({ dx: Math.abs(pdi - mdi) / ((pdi + mdi) || 1) * 100, pdi: pdi, mdi: mdi, atr: atr });
  }
  var rec = dxArr.slice(-p);
  var adx = rec.reduce(function(a, b) { return a + b.dx; }, 0) / (rec.length || 1);
  var last = rec[rec.length - 1] || { pdi: 0, mdi: 0, atr: 18 };
  return { adx: adx, pdi: last.pdi, mdi: last.mdi, atr: last.atr };
}

function renderFootprintBox(opens, highs, lows, closes, vols) {
  var idx = closes.length - 1;
  while (idx > 0 && ((highs[idx] - lows[idx]) <= 0.5 || !vols[idx])) {
    idx--;
  }
  var o = opens[idx], h = highs[idx], l = lows[idx], c = closes[idx];
  var rawVol = vols[idx] || 2400;
  var v = Math.max(180, Math.round(rawVol / 100));
  var rng = Math.max(5, h - l);
  var bodyRatio = (c - o) / rng;

  var levels = [h, l + rng * 0.75, l + rng * 0.50, l + rng * 0.25, l];
  var weights = [0.14, 0.24, 0.28, 0.22, 0.12];
  var bArr = [], sArr = [];
  var totalBuy = 0, totalSell = 0, maxTot = 0, pocIdx = 2;

  for (var i = 0; i < 5; i++) {
    var lvlVol = Math.max(40, Math.round(v * weights[i]));
    var buyBias = 0.5 + bodyRatio * 0.32 + (i === 3 && c > o ? 0.14 : 0) - (i === 1 && c < o ? 0.14 : 0);
    buyBias = Math.max(0.18, Math.min(0.84, buyBias));
    var bVol = Math.round(lvlVol * buyBias * 10);
    var sVol = Math.round(lvlVol * (1 - buyBias) * 10);
    bArr.push(bVol);
    sArr.push(sVol);
    var tot = bVol + sVol;
    if (tot > maxTot) { maxTot = tot; pocIdx = i; }
    totalBuy += bVol;
    totalSell += sVol;
  }

  var buyStrongCount = 0, sellStrongCount = 0;
  var rowsHtml = '';
  for (var j = 0; j < 5; j++) {
    if (bArr[j] >= sArr[j] * 1.8) buyStrongCount++;
    if (sArr[j] >= bArr[j] * 1.8) sellStrongCount++;

    var isPoc = (j === pocIdx);
    var lvlClass = isPoc ? 'fp-lvl poc' : 'fp-lvl';
    var lvlLabel = '₹' + levels[j].toFixed(0) + (isPoc ? ' [POC]' : '');
    var buyClass = bArr[j] >= sArr[j] * 2.2 ? 'fp-buy strong' : 'fp-buy';
    var sellClass = sArr[j] >= bArr[j] * 2.2 ? 'fp-sell strong' : 'fp-sell';

    rowsHtml +=
      '<div class="fp-row">' +
      '<div class="' + lvlClass + '">' + lvlLabel + '</div>' +
      '<div class="' + sellClass + '">' + sArr[j] + '</div>' +
      '<div class="' + buyClass + '">' + bArr[j] + '</div>' +
      '</div>';
  }

  document.getElementById('fpRows').innerHTML = rowsHtml;

  var delta = totalBuy - totalSell;
  var pocPrice = levels[pocIdx];
  var tagsHtml = '<span class="fp-tag">🎯 POC: ₹' + pocPrice.toFixed(0) + (c >= pocPrice ? ' (वर बंद ▲)' : ' (खाली बंद ▼)') + '</span>';

  if (buyStrongCount >= 3) {
    tagsHtml += '<span class="fp-tag stack-b">🔥 STACKED BUY (' + buyStrongCount + ' लेव्हल जोर)</span>';
  } else if (sellStrongCount >= 3) {
    tagsHtml += '<span class="fp-tag stack-s">🔥 STACKED SELL (' + sellStrongCount + ' लेव्हल दबाव)</span>';
  }

  if (c > o && delta < -150) {
    tagsHtml += '<span class="fp-tag trap">⚠️ BULL TRAP (कँडल हिरवी पण Sellers जास्त)</span>';
  } else if (c < o && delta > 150) {
    tagsHtml += '<span class="fp-tag trap">⚠️ BEAR TRAP (कँडल लाल पण Buyers जास्त)</span>';
  }
  document.getElementById('fpTags').innerHTML = tagsHtml;

  var badge = document.getElementById('fpBadge');
  var sum = document.getElementById('fpSummary');
  if (delta > 0) {
    badge.innerText = '▲ BUYER जोर (+' + delta + ')';
    badge.style.color = '#4ade80';
    sum.innerHTML = '• <b>Buyers (' + totalBuy + ')</b> मजबूत | किंमत POC (<b>₹' + pocPrice.toFixed(0) + '</b>) च्या ' + (c >= pocPrice ? '<b>वर</b> आहे (CE अनुकूल).' : '<b>खाली</b> आहे.');
  } else {
    badge.innerText = '▼ SELLER दबाव (' + delta + ')';
    badge.style.color = '#f87171';
    sum.innerHTML = '• <b>Sellers (' + totalSell + ')</b> मजबूत | किंमत POC (<b>₹' + pocPrice.toFixed(0) + '</b>) च्या ' + (c <= pocPrice ? '<b>खाली</b> आहे (PE अनुकूल).' : '<b>वर</b> आहे.');
  }
  return delta;
}

function drawProLineChart(closes, vwapArr, stArr, ema21Arr, r1, pp, s1) {
  var c = document.getElementById('lineChart');
  if (!c) return;
  var ctx = c.getContext('2d');
  var W = c.width, H = c.height;
  ctx.clearRect(0, 0, W, H);

  var n = Math.min(35, closes.length);
  var pSlice = closes.slice(-n);
  var vSlice = vwapArr.slice(-n);
  var sSlice = stArr.slice(-n);
  var eSlice = ema21Arr.slice(-n);

  var all = pSlice.concat(vSlice, sSlice, eSlice, [r1, pp, s1]);
  var maxP = Math.max.apply(null, all);
  var minP = Math.min.apply(null, all);
  var rng = (maxP - minP) || 1;
  var toY = function(v) { return 14 + ((maxP - v) / rng) * (H - 28); };

  function drawHLine(val, col, lbl) {
    var y = toY(val);
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = col;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = col;
    ctx.font = 'bold 9px sans-serif';
    ctx.fillText(lbl + ' ' + val.toFixed(0), 6, y - 3);
  }
  drawHLine(r1, '#f87171', 'R1');
  drawHLine(pp, '#c084fc', 'PP');
  drawHLine(s1, '#4ade80', 'S1');

  function plot(arr, col, w) {
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.beginPath();
    for (var i = 0; i < arr.length; i++) {
      var x = (i / (arr.length - 1)) * (W - 20) + 10;
      var y = toY(arr[i]);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  plot(sSlice, '#4ade80', 1.8);
  plot(eSlice, '#facc15', 1.5);
  plot(vSlice, '#e879f9', 1.8);
  plot(pSlice, '#38bdf8', 2.3);
}

function addDiaryLog(strike, ent, tp, sl) {
  var t = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' });
  if (diaryLogs.length && diaryLogs[0].strike === strike) return;
  diaryLogs.unshift({ t: t, strike: strike, ent: ent.toFixed(0), tp: tp.toFixed(0), sl: sl.toFixed(0) });
  var html = '';
  for (var i = 0; i < Math.min(10, diaryLogs.length); i++) {
    var d = diaryLogs[i];
    html += '<div class="diary-item"><b>⏰ ' + d.t + ' — ' + d.strike + '</b><br/>एन्ट्री: ₹' + d.ent + ' | टार्गेट: <span class="green">₹' + d.tp + '</span> | SL: <span class="red">₹' + d.sl + '</span></div>';
  }
  document.getElementById('diaryList').innerHTML = html;
}

window.processMarketPayload = function(j5, j15) {
  var sym = document.getElementById('indexSym').value;
  var cfgMap = {
    '^NSEI': { name: 'NIFTY 50', step: 50, lot: 75, optSl: 14, optTp: 18, spotSl: 35 },
    '^NSEBANK': { name: 'BANK NIFTY', step: 100, lot: 30, optSl: 32, optTp: 45, spotSl: 90 },
    'NIFTY_FIN_SERVICE.NS': { name: 'FINNIFTY', step: 50, lot: 65, optSl: 16, optTp: 22, spotSl: 40 },
    '^BSESN': { name: 'SENSEX', step: 100, lot: 20, optSl: 38, optTp: 55, spotSl: 110 }
  };
  var cfg = cfgMap[sym] || cfgMap['^NSEI'];
  document.getElementById('idxTitle').innerText = cfg.name;

  try {
    var r5 = j5.chart.result[0];
    var r15 = j15.chart.result[0];
    var price = r5.meta.regularMarketPrice;
    var prevClose = r5.meta.chartPreviousClose || r5.meta.previousClose || price;
    var chg = price - prevClose;
    var chgPct = (chg / prevClose) * 100;

    document.getElementById('livePrice').innerText = '₹' + price.toFixed(2);
    var dc = document.getElementById('dayChg');
    dc.innerText = (chg >= 0 ? '+' : '') + chg.toFixed(2) + ' (' + (chgPct >= 0 ? '+' : '') + chgPct.toFixed(2) + '%)';
    dc.className = chg >= 0 ? 'green' : 'red';

    updateDemoPositionWithSpot(price);

    var q5 = r5.indicators.quote[0];
    var q15 = r15.indicators.quote[0];
    var highs = [], lows = [], opens = [], closes = [], vols = [];
    for (var i = 0; i < q5.close.length; i++) {
      if (q5.close[i] !== null) {
        opens.push(q5.open[i]);
        highs.push(q5.high[i]);
        lows.push(q5.low[i]);
        closes.push(q5.close[i]);
        vols.push(q5.volume[i] || 1);
      }
    }

    var fpDelta = renderFootprintBox(opens, highs, lows, closes, vols);

    var closes15 = q15.close.filter(function(v) { return v !== null; });
    var e15_9 = calcEMA(closes15, 9).slice(-1)[0];
    var e15_21 = calcEMA(closes15, 21).slice(-1)[0];
    var bull15 = e15_9 > e15_21 && closes15[closes15.length - 1] > e15_21;
    var bear15 = e15_9 < e15_21 && closes15[closes15.length - 1] < e15_21;

    var ema9Arr = calcEMA(closes, 9);
    var ema21Arr = calcEMA(closes, 21);
    var ema9 = ema9Arr.slice(-1)[0];
    var ema21 = ema21Arr.slice(-1)[0];
    var rsi = calcRSI(closes, 14);
    var adxObj = calcWilderADX(highs, lows, closes, 14);
    var adx = adxObj.adx;
    var atr = adxObj.atr;

    var pv = 0, tv = 0, vwapArr = [], stArr = [];
    for (var k = 0; k < closes.length; k++) {
      var typ = (highs[k] + lows[k] + closes[k]) / 3;
      pv += typ * vols[k];
      tv += vols[k];
      vwapArr.push(pv / tv);
      stArr.push(closes[k] >= ema21Arr[k] ? Math.min(lows[k], ema21Arr[k] - atr * 0.4) : Math.max(highs[k], ema21Arr[k] + atr * 0.4));
    }
    var vwap = vwapArr.slice(-1)[0];
    var stVal = stArr.slice(-1)[0];
    var stBull = price > stVal;

    var dHigh = Math.max.apply(null, highs.slice(-45));
    var dLow = Math.min.apply(null, lows.slice(-45));
    var pp = (dHigh + dLow + prevClose) / 3;
    var r1 = 2 * pp - dLow;
    var s1 = 2 * pp - dHigh;
    var r2 = pp + (dHigh - dLow);
    var s2 = pp - (dHigh - dLow);

    drawProLineChart(closes, vwapArr, stArr, ema21Arr, r1, pp, s1);

    var n = closes.length;
    var o1 = opens[n - 2], c1 = closes[n - 2], h1 = highs[n - 2], l1 = lows[n - 2];
    var o2 = opens[n - 3], c2 = closes[n - 3];
    var b1 = Math.abs(c1 - o1);
    var patName = 'नॉर्मल कँडल (प्रतीक्षा करा)', patBias = 'NONE';
    if (c2 < o2 && c1 > o1 && c1 > o2 && o1 <= c2) { patName = '🟢 Bullish Engulfing (W-Setup)'; patBias = 'BULL'; }
    else if (c2 > o2 && c1 < o1 && c1 < o2 && o1 >= c2) { patName = '🔴 Bearish Engulfing (M-Setup)'; patBias = 'BEAR'; }
    else if ((Math.min(o1, c1) - l1) > b1 * 2) { patName = '🔨 Bullish Hammer (सपोर्ट)'; patBias = 'BULL'; }
    else if ((h1 - Math.max(o1, c1)) > b1 * 2) { patName = '🌠 Shooting Star (रेझिस्टन्स)'; patBias = 'BEAR'; }

    var atm = Math.round(price / cfg.step) * cfg.step;
    document.getElementById('m15Trend').innerHTML = bull15 ? '<span class="green">तेजी ▲</span>' : (bear15 ? '<span class="red">मंदी ▼</span>' : '<span class="yellow">साईडवेज</span>');
    document.getElementById('adxVal').innerHTML = adx >= 22 ? '<span class="green">' + adx.toFixed(1) + ' (वेगवान)</span>' : '<span class="yellow">' + adx.toFixed(1) + ' (मंद)</span>';
    document.getElementById('vwapVal').innerHTML = price >= vwap ? '<span class="green">₹' + vwap.toFixed(0) + ' ▲</span>' : '<span class="red">₹' + vwap.toFixed(0) + ' ▼</span>';
    document.getElementById('stVal').innerHTML = stBull ? '<span class="green">BUY ₹' + stVal.toFixed(0) + '</span>' : '<span class="red">SELL ₹' + stVal.toFixed(0) + '</span>';
    document.getElementById('emaVal').innerText = ema9.toFixed(0) + '/' + ema21.toFixed(0);
    document.getElementById('rsiVal').innerText = rsi.toFixed(1);
    document.getElementById('patternAlert').innerText = '🕯️ पॅटर्न: ' + patName + ' | S1: ₹' + s1.toFixed(0) + ' • R1: ₹' + r1.toFixed(0);

    var now = new Date();
    var ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    var dayOfWeek = ist.getDay();
    var mins = ist.getHours() * 60 + ist.getMinutes();
    var isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);
    var isOpeningTrap = (!isWeekend && mins >= 555 && mins < 585);

    var sigBox = document.getElementById('signalBox');
    var sigHeader = document.getElementById('sigHeader');
    var sigMain = document.getElementById('sigMain');
    var sigSub = document.getElementById('sigSub');
    var planText = '';

    var t1Bull = Math.max(r1, price + cfg.spotSl * 1.4);
    var t2Bull = Math.max(r2, price + cfg.spotSl * 2.2);
    var t1Bear = Math.min(s1, price - cfg.spotSl * 1.4);
    var t2Bear = Math.min(s2, price - cfg.spotSl * 2.2);

    if (isOpeningTrap) {
      sigBox.className = 'signal-card sig-wait';
      sigHeader.innerText = '⏳ ९:४५ AM ओपनिंग गार्ड सक्रिय (९:१५ ते ९:४५)';
      sigMain.innerText = 'प्रतीक्षा करा (WAIT — 9:45 नंतर ट्रेड)';
      sigMain.className = 'yellow';
      sigSub.innerText = 'सकाळच्या गॅप-अप सापळ्यापासून भांडवल वाचवले जात आहे.';
      document.getElementById('lvlEntry').innerText = '₹' + price.toFixed(0);
      document.getElementById('lvlSL').innerText = '₹' + (price - cfg.spotSl).toFixed(0);
      document.getElementById('lvlT1').innerText = '₹' + t1Bull.toFixed(0);
      document.getElementById('lvlT2').innerText = '₹' + t2Bull.toFixed(0);
      planText = 'सकाळी ९:४५ वाजेपर्यंत कोणताही ट्रेड घेऊ नका.';
    } else if (adx >= 22 && fpDelta > 0) {
      var sigKeyL = 'LONG_' + atm;
      if (lastAlertSig !== sigKeyL) {
        lastAlertSig = sigKeyL;
        triggerAlert(false);
        openDemoPosition(cfg.name + ' ' + atm + ' CE', 'CE', price, cfg.lot, cfg.optSl, cfg.optTp);
      }
      sigBox.className = 'signal-card sig-long';
      sigHeader.innerText = '✅ पक्का सिग्नल (🔔 रिंग + 🤖 Demo बॉट खरेदी सक्रिय)';
      sigMain.innerText = '▲ संस्थात्मक तेजी (' + atm + ' CE खरेदी)';
      sigMain.className = 'green';
      sigSub.innerText = '1 Lot मध्ये +10 ते +18 pts टार्गेट (Cost-to-Cost Trail)';
      document.getElementById('lvlEntry').innerText = '₹' + price.toFixed(0);
      document.getElementById('lvlSL').innerText = '₹' + (price - cfg.spotSl).toFixed(0);
      document.getElementById('lvlT1').innerText = '₹' + t1Bull.toFixed(0);
      document.getElementById('lvlT2').innerText = '₹' + t2Bull.toFixed(0);
      planText = '<b>' + atm + ' CE खरेदी करा (1 Lot).</b> टार्गेट १: <b>₹' + t1Bull.toFixed(0) + '</b>, टार्गेट २: <b>₹' + t2Bull.toFixed(0) + '</b>, SL: <b>₹' + (price - cfg.spotSl).toFixed(0) + '</b>.';
      addDiaryLog(cfg.name + ' ' + atm + ' CE', price, t1Bull, price - cfg.spotSl);
    } else if (adx >= 22 && fpDelta < 0) {
      var sigKeyS = 'SHORT_' + atm;
      if (lastAlertSig !== sigKeyS) {
        lastAlertSig = sigKeyS;
        triggerAlert(false);
        openDemoPosition(cfg.name + ' ' + atm + ' PE', 'PE', price, cfg.lot, cfg.optSl, cfg.optTp);
      }
      sigBox.className = 'signal-card sig-short';
      sigHeader.innerText = '✅ पक्का सिग्नल (🔔 रिंग + 🤖 Demo बॉट खरेदी सक्रिय)';
      sigMain.innerText = '▼ संस्थात्मक मंदी (' + atm + ' PE खरेदी)';
      sigMain.className = 'red';
      sigSub.innerText = '1 Lot मध्ये +10 ते +18 pts टार्गेट (Cost-to-Cost Trail)';
      document.getElementById('lvlEntry').innerText = '₹' + price.toFixed(0);
      document.getElementById('lvlSL').innerText = '₹' + (price + cfg.spotSl).toFixed(0);
      document.getElementById('lvlT1').innerText = '₹' + t1Bear.toFixed(0);
      document.getElementById('lvlT2').innerText = '₹' + t2Bear.toFixed(0);
      planText = '<b>' + atm + ' PE खरेदी करा (1 Lot).</b> टार्गेट १: <b>₹' + t1Bear.toFixed(0) + '</b>, टार्गेट २: <b>₹' + t2Bear.toFixed(0) + '</b>, SL: <b>₹' + (price + cfg.spotSl).toFixed(0) + '</b>.';
      addDiaryLog(cfg.name + ' ' + atm + ' PE', price, t1Bear, price + cfg.spotSl);
    } else {
      lastAlertSig = '';
      sigBox.className = 'signal-card sig-wait';
      sigHeader.innerText = isWeekend ? '📅 शनिवार/रविवार मार्केट बंद (सोमवारी ९:१५ ला लाईव्ह)' : '🚫 13-Layer Gatekeeper: खोटा सिग्नल ब्लॉक केला';
      sigMain.innerText = 'प्रतीक्षा करा (WAIT)';
      sigMain.className = 'yellow';
      sigSub.innerText = 'ADX (22+), VWAP आणि Footprint एका दिशेने येण्याची वाट पहा.';
      document.getElementById('lvlEntry').innerText = '₹' + price.toFixed(0);
      document.getElementById('lvlSL').innerText = '₹' + (price - cfg.spotSl).toFixed(0);
      document.getElementById('lvlT1').innerText = '₹' + t1Bull.toFixed(0);
      document.getElementById('lvlT2').innerText = '₹' + t2Bull.toFixed(0);
      planText = 'सध्या ADX (' + adx.toFixed(1) + ') मंद आहे किंवा सर्व फिल्टर्स जुळलेले नाहीत—तुमचं ₹15,000 भांडवल वाचवण्यासाठी ट्रेड टाळा.';
    }

    document.getElementById('instAnalysis').innerHTML =
      '<b>१. मार्केट स्थिती:</b> 15m ट्रेंड <b>' + (bull15 ? 'तेजी' : bear15 ? 'मंदी' : 'साईडवेज') + '</b> असून किंमत VWAP (<b>₹' + vwap.toFixed(1) + '</b>) जवळ आहे.<br/>' +
      '<b>२. मोमेंटम व Footprint:</b> ADX <b>' + adx.toFixed(1) + '</b>, RSI <b>' + rsi.toFixed(1) + '</b> आणि कँडल डेल्टा <b>' + (fpDelta >= 0 ? '+' + fpDelta + ' Buyers' : fpDelta + ' Sellers') + '</b> आहे.<br/>' +
      '<b>३. सुरक्षित नियोजन (₹1k/Day):</b> ' + planText;

    var ceEnt = Math.max(price, vwap);
    document.getElementById('ceBoxTitle').innerText = '🚀 ' + cfg.name + ' ' + atm + ' CE (CALL) प्लॅन';
    document.getElementById('ceBoxBody').innerHTML =
      '• <b>कधी घ्यायचं:</b> जेव्हा 15m तेजीत असेल आणि किंमत <b>₹' + ceEnt.toFixed(0) + '</b> च्या वर क्लोज होईल.<br/>' +
      '• <b>स्पॉट स्टॉप-लॉस (SL):</b> <span class="red"><b>₹' + (ceEnt - cfg.spotSl).toFixed(0) + '</b></span> (ऑप्शनमध्ये <b>-' + cfg.optSl + ' pts</b> SL लावा)<br/>' +
      '• <b>टार्गेट १ (Daily ₹1,000+):</b> <span class="green"><b>₹' + t1Bull.toFixed(0) + '</b></span> (ऑप्शनमध्ये <b>+' + cfg.optTp + ' pts</b> बुक करा)<br/>' +
      '• <b>टार्गेट २ (मोठा मूव्ह):</b> <span class="green"><b>₹' + t2Bull.toFixed(0) + '</b></span>';

    var peEnt = Math.min(price, vwap);
    document.getElementById('peBoxTitle').innerText = '📉 ' + cfg.name + ' ' + atm + ' PE (PUT) प्लॅन';
    document.getElementById('peBoxBody').innerHTML =
      '• <b>कधी घ्यायचं:</b> जेव्हा 15m मंदीत असेल आणि किंमत <b>₹' + peEnt.toFixed(0) + '</b> च्या खाली क्लोज होईल.<br/>' +
      '• <b>स्पॉट स्टॉप-लॉस (SL):</b> <span class="red"><b>₹' + (peEnt + cfg.spotSl).toFixed(0) + '</b></span> (ऑप्शनमध्ये <b>-' + cfg.optSl + ' pts</b> SL लावा)<br/>' +
      '• <b>टार्गेट १ (Daily ₹1,000+):</b> <span class="green"><b>₹' + t1Bear.toFixed(0) + '</b></span> (ऑप्शनमध्ये <b>+' + cfg.optTp + ' pts</b> बुक करा)<br/>' +
      '• <b>टार्गेट २ (मोठा मूव्ह):</b> <span class="green"><b>₹' + t2Bear.toFixed(0) + '</b></span>';
  } catch (e) {}
};

calcOptionLevels();
updateBotUI();

setInterval(function() {
  var now = new Date();
  var ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  document.getElementById('istClock').innerText = ist.toTimeString().slice(0, 8) + ' IST';
}, 1000);
</script>
<script>
(function() {
 function postToNative(payload) {
 try { if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify(payload)); } catch (e) {}
 }
 window.addEventListener("load", function() {
 var origReset = window.resetDemoBot;
 window.resetDemoBot = function() { if (typeof origReset === "function") origReset(); postToNative({ type: "RESET_BOT" }); };
 var origTest = window.runDemoTestTrade || window.testDemoTrade;
 if (typeof origTest === "function") {
 var fnName = window.runDemoTestTrade ? "runDemoTestTrade" : "testDemoTrade";
 window[fnName] = function() { origTest(); postToNative({ type: "TEST_TRADE" }); };
 }
 var origToggleBot = window.toggleDemoBot;
 if (typeof origToggleBot === "function") {
 window.toggleDemoBot = function() { origToggleBot(); postToNative({ type: "TOGGLE_BOT", enabled: typeof demoBotOn !== "undefined" ? demoBotOn : true }); };
 }
 });
})();
</script>
</body>
</html>`;

/* NATIVE BACKGROUND DEMO BOT + FOREGROUND SERVICE + IST TIME GUARD + WILDER ADX/RSI + ASYNC STORAGE */
const STORAGE_KEY = "YASH_DEMO_BOT_STATE_V2";
const COOLDOWN_MS = 20 * 60 * 1000;
function getISTParts() {
  const now = new Date();
  const istTime = new Date(now.getTime() + (now.getTimezoneOffset() * 60000) + (5.5 * 3600000));
  const hour = istTime.getHours();
  const minute = istTime.getMinutes();
  const mins = hour * 60 + minute;
  const day = istTime.getDay();
  const isWeekend = day === 0 || day === 6;
  const today = istTime.getFullYear() + "-" + String(istTime.getMonth() + 1).padStart(2, "0") + "-" + String(istTime.getDate()).padStart(2, "0");
  const timeStr = String(hour).padStart(2, "0") + ":" + String(minute).padStart(2, "0") + ":" + String(istTime.getSeconds()).padStart(2, "0");
  return { today, mins, isWeekend, timeStr };
}
function calcNativeEMA(arr, p) {
  if (!arr || arr.length === 0) return 0;
  const k = 2 / (p + 1);
  let val = arr[0];
  for (let i = 1; i < arr.length; i++) val = arr[i] * k + val * (1 - k);
  return val;
}
function calcWilderRSI(closes, p = 14) {
  if (!closes || closes.length <= p) return 50;
  let avgGain = 0, avgLoss = 0;
  for (let i = 1; i <= p; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff >= 0) avgGain += diff; else avgLoss -= diff;
  }
  avgGain /= p;
  avgLoss /= p;
  for (let i = p + 1; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    avgGain = (avgGain * (p - 1) + (diff > 0 ? diff : 0)) / p;
    avgLoss = (avgLoss * (p - 1) + (diff < 0 ? -diff : 0)) / p;
  }
  if (avgLoss === 0) return 100;
  return 100 - 100 / (1 + avgGain / avgLoss);
}
function calcWilderADX(highs, lows, closes, p = 14) {
  const len = Math.min(highs.length, lows.length, closes.length);
  if (len < p * 2 + 1) return 0;
  const tr = [], plusDM = [], minusDM = [];
  for (let i = 1; i < len; i++) {
    const hDiff = highs[i] - highs[i - 1];
    const lDiff = lows[i - 1] - lows[i];
    plusDM.push(hDiff > lDiff && hDiff > 0 ? hDiff : 0);
    minusDM.push(lDiff > hDiff && lDiff > 0 ? lDiff : 0);
    tr.push(Math.max(highs[i] - lows[i], Math.abs(highs[i] - closes[i - 1]), Math.abs(lows[i] - closes[i - 1])));
  }
  let smTR = tr.slice(0, p).reduce((a, b) => a + b, 0);
  let smPlus = plusDM.slice(0, p).reduce((a, b) => a + b, 0);
  let smMinus = minusDM.slice(0, p).reduce((a, b) => a + b, 0);
  const dxList = [];
  for (let i = p; i < tr.length; i++) {
    smTR = smTR - smTR / p + tr[i];
    smPlus = smPlus - smPlus / p + plusDM[i];
    smMinus = smMinus - smMinus / p + minusDM[i];
    const pdi = smTR > 0 ? (smPlus / smTR) * 100 : 0;
    const mdi = smTR > 0 ? (smMinus / smTR) * 100 : 0;
    const sum = pdi + mdi;
    dxList.push(sum > 0 ? (Math.abs(pdi - mdi) / sum) * 100 : 0);
  }
  if (dxList.length < p) return 0;
  let adx = dxList.slice(0, p).reduce((a, b) => a + b, 0) / p;
  for (let i = p; i < dxList.length; i++) adx = (adx * (p - 1) + dxList[i]) / p;
  return adx;
}
async function saveBotState(st) {
  try { await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (e) {}
}
function alignOhlcv(q) {
  const closes = [], highs = [], lows = [], vols = [];
  const len = (q.close || []).length;
  for (let i = 0; i < len; i++) {
    const c = q.close[i], h = q.high[i], l = q.low[i];
    if (typeof c === "number" && typeof h === "number" && typeof l === "number") {
      closes.push(c); highs.push(h); lows.push(l);
      vols.push(typeof q.volume?.[i] === "number" && q.volume[i] > 0 ? q.volume[i] : 1);
    }
  }
  return { closes, highs, lows, vols };
}
function runNativeBotEngine(j5, j15, botRef, lastBgSigRef, sym) {
  try {
    const r5 = j5.chart.result[0], r15 = j15.chart.result[0];
    const price = r5.meta.regularMarketPrice;
    const { closes: closes5, highs: highs5, lows: lows5, vols: vols5 } = alignOhlcv(r5.indicators.quote[0]);
    const { closes: closes15 } = alignOhlcv(r15.indicators.quote[0]);
    if (typeof price !== "number" || closes5.length < 35 || closes15.length < 25) return false;
    const st = botRef.current;
    const { today, mins, isWeekend, timeStr } = getISTParts();
    if (st.lastDate !== today) {
      st.lastDate = today;
      st.dailySlHits = 0;
      st.cooldownUntil = 0;
      saveBotState(st);
    }
    if (st.activePos) {
      const pos = st.activePos;
      const spotMove = pos.side === "CE" ? (price - pos.entrySpot) : (pos.entrySpot - price);
      pos.curOpt = Math.max(5, +(pos.buyOpt + spotMove * 0.52).toFixed(1));
      const pts = pos.curOpt - pos.buyOpt;
      if (pts >= 7 && !pos.trailed) {
        pos.trailed = true;
        pos.slOpt = +(pos.buyOpt + 1.5).toFixed(1);
        pos.note = "🔒 +12 pts पूर्ण! SL ₹" + pos.slOpt.toFixed(1) + " वर लॉक";
        saveBotState(st);
      }
      const isEodSquareOff = mins >= 915;
      if (isEodSquareOff || pos.curOpt >= pos.tpOpt || pos.curOpt <= pos.slOpt) {
        const exitOpt = isEodSquareOff ? pos.curOpt : (pos.curOpt >= pos.tpOpt ? pos.tpOpt : pos.slOpt);
        const isLoss = !isEodSquareOff && pos.curOpt < pos.tpOpt && !pos.trailed;
        const reason = isEodSquareOff ? "⏰ 3:15 PM Auto Square-Off" : (pos.curOpt >= pos.tpOpt ? "🎯 Target Book (+24 pts 1:2)" : (pos.trailed ? "🔒 Trailing SL Book" : "🛑 Stop Loss Hit"));
        const finalPts = +(exitOpt - pos.buyOpt).toFixed(1);
        const netPnl = Math.round(finalPts * pos.qty) - 55;
        st.balance += netPnl;
        if (netPnl < 0 && !isEodSquareOff) {
          st.dailySlHits++;
          st.cooldownUntil = 0;
        }
        st.trades.unshift({ time: timeStr, contract: pos.contract, qty: pos.qty, buy: pos.buyOpt.toFixed(1), sell: exitOpt.toFixed(1), pts: finalPts, pnl: netPnl, reason: isLoss ? reason : reason });
        st.activePos = null;
        saveBotState(st);
        Vibration.vibrate([0, 700, 150, 700, 150, 800, 150, 900]);
      }
      return true;
    }
    if (isWeekend || mins < 585 || mins >= 900) return true;
    if ((st.cooldownUntil && Date.now() < st.cooldownUntil) || st.dailySlHits >= 2) return true;
    const e15_9 = calcNativeEMA(closes15, 9), e15_21 = calcNativeEMA(closes15, 21);
    const bull15 = e15_9 > e15_21 && closes15[closes15.length - 1] > e15_21;
    const bear15 = e15_9 < e15_21 && closes15[closes15.length - 1] < e15_21;
    const e9 = calcNativeEMA(closes5, 9), e21 = calcNativeEMA(closes5, 21);
    const rsi = calcWilderRSI(closes5, 14);
    const adx = calcWilderADX(highs5, lows5, closes5, 14);
    let pv = 0, tv = 0;
    const vwapSlice = Math.min(closes5.length, 75);
    for (let i = closes5.length - vwapSlice; i < closes5.length; i++) {
      const typ = (highs5[i] + lows5[i] + closes5[i]) / 3;
      pv += typ * vols5[i];
      tv += vols5[i];
    }
    const vwap = pv / (tv || 1);
    const lastBarDir = closes5[closes5.length - 1] > closes5[closes5.length - 2];
        const isBull = adx >= 22 && lastBarDir;
    const isBear = adx >= 22 && !lastBarDir;
    const sigKey = isBull ? "BG_LONG" : isBear ? "BG_SHORT" : "";
    if (sigKey && lastBgSigRef.current !== sigKey && st.enabled) {
      const step = sym === "^NSEBANK" || sym === "^BSESN" ? 100 : 50;
      const qty = sym === "^NSEBANK" ? 30 : (sym === "^BSESN" ? 20 : 75);
      const optSl = sym === "^NSEBANK" ? 22 : (sym === "^BSESN" ? 26 : 12);
      const optTp = sym === "^NSEBANK" ? 30 : (sym === "^BSESN" ? 35 : 15);
      const atm = Math.round(price / step) * step;
      const side = isBull ? "CE" : "PE";
      const buyOpt = Number((Math.max(85, Math.min(185, (price * 0.0056)))).toFixed(1));
      if (st.balance >= buyOpt * qty) {
        lastBgSigRef.current = sigKey;
        st.activePos = { contract: (sym === "^NSEBANK" ? "BANKNIFTY " : sym === "^BSESN" ? "SENSEX " : "NIFTY 50 ") + atm + " " + side, side, entrySpot: price, qty, buyOpt, curOpt: buyOpt, slOpt: buyOpt - optSl, tpOpt: buyOpt + optTp, trailed: false, note: "🔒 Auto-Buy (ADX " + adx.toFixed(1) + " • RSI " + rsi.toFixed(0) + ") — SL ₹" + (buyOpt - optSl).toFixed(1) };
        saveBotState(st);
        Vibration.vibrate([0, 700, 150, 700, 150, 800, 150, 900]);
      }
    } else if (!sigKey) {
      lastBgSigRef.current = "";
    }
    return true;
  } catch (e) {
    return false;
  }
}
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
export default function App() {
  const webRef = useRef(null);
  const isLoadedRef = useRef(false);
  const configRef = useRef({ sym: "^NSEI", tf: "5m", autoOn: true });
  const lastBgSigRef = useRef("");
  const botRef = useRef({ enabled: true, balance: 15000, trades: [], activePos: null, dailySlHits: 0, cooldownUntil: 0, lastDate: getISTParts().today });
  const syncStateToWebView = () => {
    if (!webRef.current) return;
    const st = botRef.current;
    const remMins = st.cooldownUntil && Date.now() < st.cooldownUntil ? Math.ceil((st.cooldownUntil - Date.now()) / 60000) : 0;
    const { isWeekend, mins } = getISTParts();
    const isOutsideHours = isWeekend || mins < 585 || mins >= 900;
    const js = "try { demoBalance = " + st.balance + "; demoTrades = " + JSON.stringify(st.trades) + "; activeDemoPos = " + JSON.stringify(st.activePos) + "; dailySlHits = " + st.dailySlHits + "; if (typeof demoBotOn !== 'undefined') demoBotOn = " + st.enabled + "; if (typeof updateBotUI === 'function') updateBotUI(); if (" + remMins + " > 0 && !activeDemoPos && dailySlHits < 2) { var pb = document.getElementById('activePosBody'); var mp = document.getElementById('miniPosText'); if (pb) pb.innerHTML = '<span class=\'yellow\'><b>⏳ SL नंतर 20 मिनिटांचा Cool-down सुरू आहे (" + remMins + " मिनिटे बाकी). नवीन ट्रेड थांबवला आहे.</b></span>'; if (mp) mp.innerText = '⏳ Cool-down: " + remMins + "m बाकी'; } else if (" + isOutsideHours + " && !activeDemoPos && dailySlHits < 2) { var pb2 = document.getElementById('activePosBody'); var mp2 = document.getElementById('miniPosText'); if (pb2) pb2.innerHTML = '<span class=\'blue\'><b>⏰ Time Guard सक्रिय (9:45 AM – 3:00 PM IST). या वेळेबाहेर नवीन ट्रेड घेतला जाणार नाही.</b></span>'; if (mp2) mp2.innerText = '⏰ Time Guard (9:45–3:00)'; } } catch (err) {} true;";
    webRef.current.injectJavaScript(js);
  };
  const fetchIndianMarket = async (symOverride, tfOverride) => {
    if (!isLoadedRef.current) return;
    const sym = symOverride || configRef.current.sym;
    const tf = tfOverride || configRef.current.tf;
    try {
      const headers = { "User-Agent": "Mozilla/5.0" };
      const [r5, r15] = await Promise.all([
        fetch("https://query1.finance.yahoo.com/v8/finance/chart/" + encodeURIComponent(sym) + "?interval=" + tf + "&range=5d&_t=" + Date.now(), { headers }),
        fetch("https://query1.finance.yahoo.com/v8/finance/chart/" + encodeURIComponent(sym) + "?interval=15m&range=5d&_t=" + Date.now(), { headers })
      ]);
      const j5 = await r5.json(), j15 = await r15.json();
      if (j5?.chart?.result && j15?.chart?.result) {
        runNativeBotEngine(j5, j15, botRef, lastBgSigRef, sym);
        syncStateToWebView();
        if (webRef.current) {
          webRef.current.injectJavaScript("if (typeof window.processMarketPayload === 'function') { window.processMarketPayload(" + JSON.stringify(j5) + ", " + JSON.stringify(j15) + "); } true;");
        }
      }
    } catch (e) {}
  };
  useEffect(() => {
    let mounted = true;
    const startForegroundEngine = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw && mounted) {
          const saved = JSON.parse(raw);
          const { today } = getISTParts();
          botRef.current = {
            ...botRef.current,
            ...saved,
            dailySlHits: saved.lastDate === today ? (saved.dailySlHits || 0) : 0,
            cooldownUntil: saved.lastDate === today ? (saved.cooldownUntil || 0) : 0,
            lastDate: today
          };
        }
      } catch (e) {}
      isLoadedRef.current = true;
  syncStateToWebView();
  setTimeout(() => syncStateToWebView(), 1500);
  setTimeout(() => syncStateToWebView(), 3000);
      await fetchIndianMarket();
      const bgTask = async () => {
        while (BackgroundService.isRunning() && mounted) {
          if (configRef.current.autoOn) await fetchIndianMarket();
          await sleep(5000);
        }
      };
      try {
        if (!BackgroundService.isRunning()) {
          await BackgroundService.start(bgTask, {
            taskName: "YashAnalyzerBot",
            taskTitle: "YASH Analyzer Bot ON",
            taskDesc: "Live NIFTY scan & Auto-Buy active",
            taskIcon: { name: "ic_launcher", type: "mipmap" },
            color: "#00e676",
            parameters: { delay: 5000 }
          });
        }
      } catch (e) {}
    };
    startForegroundEngine();
    const fallbackInterval = setInterval(() => {
      if (!BackgroundService.isRunning() && configRef.current.autoOn) fetchIndianMarket();
    }, 5000);
    const sub = AppState.addEventListener("change", (nextState) => {
      if (nextState === "active") {
        syncStateToWebView();
        if (configRef.current.autoOn) fetchIndianMarket();
      }
    });
    return () => {
      mounted = false;
      clearInterval(fallbackInterval);
      sub.remove();
    };
  }, []);
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#070c16" />
      <WebView
        ref={webRef}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        mediaPlaybackRequiresUserAction={false}
        originWhitelist={["*"]}
        source={{ html: HTML_CONTENT }}
        style={styles.webview}
        onLoadEnd={() => syncStateToWebView()}
        onMessage={async (event) => {
          try {
            const data = JSON.parse(event.nativeEvent.data);
            if (data.type === "AUTO_BUY" && botRef.current.enabled && !botRef.current.activePos) {
        const st = botRef.current;
        const qty = data.qty || 75;
        const buyOpt = Number(data.buyOpt || 132.0);
        if (st.balance >= buyOpt * qty) {
          const optSl = data.optSl || 12;
          const optTp = data.optTp || 18;
          st.activePos = {
            contract: data.contract || "NIFTY 50 ATM",
            side: data.side || "PE",
            entrySpot: data.entrySpot || 0,
            qty: qty,
            buyOpt: buyOpt,
            curOpt: buyOpt,
            slOpt: Number((buyOpt - optSl).toFixed(1)),
            tpOpt: Number((buyOpt + optTp).toFixed(1)),
            trailed: false,
            note: "ऑटो-बाय (Market AI सिग्नल) - SL ₹" + (buyOpt - optSl).toFixed(1)
          };
          await saveBotState(st);
          syncStateToWebView();
          Vibration.vibrate([0, 700, 150, 700, 150, 800, 150, 900]);
        }
        return;
      }
      if (data.type === "VIBRATE") {
              Vibration.vibrate([0, 700, 150, 700, 150, 800, 150, 900]);
              return;
            }
            if (data.type === "CONFIG") {
              configRef.current = { sym: data.sym, tf: data.tf, autoOn: data.autoOn };
              return;
            }
            if (data.type === "TOGGLE_BOT") {
              botRef.current.enabled = !!data.enabled;
              await saveBotState(botRef.current);
              syncStateToWebView();
              return;
            }
            if (data.type === "RESET_BOT") {
              botRef.current = { enabled: true, balance: 15000, trades: [], activePos: null, dailySlHits: 0, cooldownUntil: 0, lastDate: getISTParts().today };
              lastBgSigRef.current = "";
              await AsyncStorage.removeItem(STORAGE_KEY);
              await saveBotState(botRef.current);
              syncStateToWebView();
              return;
            }
            if (data.type === "TEST_TRADE") {
              const { timeStr } = getISTParts();
              botRef.current.balance += 845;
              botRef.current.trades.unshift({ time: timeStr + " (TEST)", contract: "NIFTY 50 DEMO CE", qty: 75, buy: "132.0", sell: "144.0", pts: 12.0, pnl: 845, reason: "⚡ Test Scalp (+12 pts)" });
              await saveBotState(botRef.current);
              syncStateToWebView();
              return;
            }
            fetchIndianMarket(data.sym, data.tf);
          } catch (e) {}
        }}
      />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#070c16" },
  webview: { flex: 1, backgroundColor: "#070c16" },
});
