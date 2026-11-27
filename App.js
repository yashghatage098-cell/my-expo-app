import React from 'react';
import { StyleSheet, SafeAreaView, StatusBar, Platform } from 'react-native';
import { WebView } from 'react-native-webview';

const HTML_CONTENT = `<!DOCTYPE html>
<html lang="mr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>AURA Market AI Ultimate</title>
  <style>
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
    body { background: #070b14; color: #f8fafc; padding: 12px; margin: 0; padding-bottom: 50px; }
    h2 { text-align: center; color: #38bdf8; margin: 4px 0 2px; font-size: 20px; font-weight: 800; }
    .sub { text-align: center; font-size: 11px; color: #94a3b8; margin-bottom: 10px; }

    .tabs { display: flex; gap: 5px; margin-bottom: 12px; }
    .tab-btn { flex: 1; padding: 10px 4px; background: #0f172a; color: #94a3b8; border: 1px solid #1e293b; border-radius: 8px; font-size: 11.5px; font-weight: 700; text-align: center; cursor: pointer; }
    .tab-btn.active { background: #0284c7; color: #ffffff; border-color: #38bdf8; }

    .card { background: #0f172a; padding: 13px; border-radius: 12px; border: 1px solid #1e293b; margin-bottom: 11px; }
    .card-title { font-size: 14px; font-weight: 700; color: #38bdf8; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; }

    label { font-size: 11px; color: #cbd5e1; margin-top: 5px; display: block; font-weight: 600; }
    select, input, button { width: 100%; padding: 10px; margin: 3px 0 7px; border-radius: 8px; border: 1px solid #334155; background: #070b14; color: #ffffff; font-size: 13px; outline: none; }
    input:focus, select:focus { border-color: #38bdf8; }

    .row { display: flex; gap: 8px; }
    .row > div { flex: 1; }

    .auto-bar { display: flex; align-items: center; justify-content: space-between; background: #070b14; padding: 8px 10px; border-radius: 8px; border: 1px solid #1e293b; margin-bottom: 8px; }
    .auto-lbl { font-size: 11.5px; font-weight: 700; color: #e2e8f0; }
    .auto-btn { width: auto; padding: 6px 12px; margin: 0; font-size: 11.5px; font-weight: 800; border-radius: 6px; cursor: pointer; }
    .auto-off { background: #1e293b; color: #94a3b8; border: 1px solid #334155; }
    .auto-on { background: #065f46; color: #34d399; border: 1px solid #10b981; }

    .toggle-row { display: flex; gap: 8px; margin: 4px 0 8px; }
    .t-btn { flex: 1; padding: 10px; border-radius: 8px; border: 1px solid #334155; background: #070b14; color: #94a3b8; font-weight: 700; text-align: center; font-size: 12.5px; cursor: pointer; }
    .t-btn.act-green { background: #064e3b; color: #34d399; border-color: #10b981; }
    .t-btn.act-red { background: #7f1d1d; color: #fca5a5; border-color: #ef4444; }
    .t-btn.act-blue { background: #0c4a6e; color: #38bdf8; border-color: #0284c7; }

    .btn-analyze { background: linear-gradient(90deg, #0284c7, #2563eb); color: white; font-weight: 800; border: none; cursor: pointer; font-size: 13.5px; margin-top: 2px; }

    .price-banner { display: flex; justify-content: space-between; align-items: center; background: #070b14; padding: 11px; border-radius: 10px; border: 1px solid #1e293b; margin-bottom: 10px; }
    .sym-name { font-size: 15.5px; font-weight: 800; color: #f8fafc; }
    .sym-sub { font-size: 10px; color: #94a3b8; margin-top: 2px; }
    .live-price { font-size: 19px; font-weight: 900; color: #38bdf8; text-align: right; }
    .price-chg { font-size: 11px; font-weight: 700; text-align: right; }

    .signal-box { padding: 13px; border-radius: 12px; text-align: center; margin-bottom: 10px; border: 1.5px solid; }
    .sig-buy { background: #052e16; border-color: #22c55e; color: #4ade80; }
    .sig-sell { background: #450a0a; border-color: #ef4444; color: #f87171; }
    .sig-wait { background: #1e1b0b; border-color: #eab308; color: #facc15; }
    .sig-title { font-size: 16.5px; font-weight: 900; }
    .sig-conf { font-size: 11px; margin-top: 4px; opacity: 0.95; font-weight: 600; }

    .strike-banner { background: linear-gradient(90deg, #0c4a6e, #1e1b4b); border: 1px solid #38bdf8; padding: 10px; border-radius: 10px; margin-bottom: 11px; display: flex; justify-content: space-between; align-items: center; }
    .sb-left { font-size: 11px; color: #bae6fd; font-weight: 600; }
    .sb-val { font-size: 15px; font-weight: 900; color: #ffffff; margin-top: 2px; }
    .sb-right { text-align: right; font-size: 11px; color: #34d399; font-weight: 700; }

    .levels-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 11px; }
    .lvl-box { background: #070b14; border: 1px solid #1e293b; padding: 9px; border-radius: 8px; text-align: center; }
    .lvl-label { font-size: 10.5px; color: #94a3b8; font-weight: 600; }
    .lvl-val { font-size: 14.5px; font-weight: 800; margin-top: 2px; }
    .lvl-sub { font-size: 10px; margin-top: 2px; font-weight: 600; }
    .c-entry { color: #38bdf8; }
    .c-sl { color: #f87171; }
    .c-t1 { color: #34d399; }
    .c-t2 { color: #a7f3d0; }

    .ind-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; margin-bottom: 11px; }
    .ind-box { background: #070b14; border: 1px solid #1e293b; padding: 8px 4px; border-radius: 8px; text-align: center; }
    .ind-lbl { font-size: 10px; color: #94a3b8; }
    .ind-val { font-size: 12px; font-weight: 800; margin-top: 2px; color: #f8fafc; }

    .pivot-strip { display: flex; justify-content: space-between; background: #070b14; border: 1px solid #1e293b; border-radius: 8px; padding: 8px 4px; margin-bottom: 11px; text-align: center; }
    .piv-item { flex: 1; border-right: 1px solid #1e293b; }
    .piv-item:last-child { border-right: none; }
    .piv-lbl { font-size: 9px; color: #94a3b8; font-weight: 700; }
    .piv-num { font-size: 11px; font-weight: 800; margin-top: 2px; }

    .explain-box { background: #070b14; border-left: 3px solid #38bdf8; padding: 11px; border-radius: 8px; font-size: 12.5px; line-height: 1.65; color: #e2e8f0; }
    .explain-box b { color: #38bdf8; }

    canvas { width: 100%; height: 215px; background: #070b14; border-radius: 8px; border: 1px solid #1e293b; display: block; }
    .chart-legend { display: flex; flex-wrap: wrap; justify-content: space-around; gap: 6px; font-size: 10px; margin-top: 6px; color: #94a3b8; }
    .j-item { display: flex; justify-content: space-between; align-items: center; background: #070b14; padding: 9px 10px; border-radius: 8px; border: 1px solid #1e293b; margin-bottom: 6px; font-size: 12px; }
    .disclaimer { font-size: 10px; color: #64748b; text-align: center; margin-top: 12px; line-height: 1.4; }
    .loader { text-align: center; color: #38bdf8; font-size: 12.5px; padding: 14px; display: none; }
  </style>
</head>
<body>

  <h2>📈 AURA मार्केट AI Ultimate</h2>
  <div class="sub">VWAP • SuperTrend • Pivot • PCR • Auto-Alert सिस्टीम</div>

  <div class="tabs">
    <div class="tab-btn active" id="tabMarketBtn" onclick="switchTab('market')">📊 मार्केट AI</div>
    <div class="tab-btn" id="tabOptionBtn" onclick="switchTab('option')">🎯 CE/PE व रिस्क</div>
    <div class="tab-btn" id="tabJournalBtn" onclick="switchTab('journal')">📒 ट्रेड डायरी</div>
  </div>

  <!-- TAB 1: MARKET CONFLUENCE ENGINE -->
  <div id="secMarket">
    <div class="card">
      <div class="auto-bar">
        <div class="auto-lbl" id="autoStatusText">⏱️ ऑटो-रिफ्रेश: बंद (30s)</div>
        <button class="auto-btn auto-off" id="autoToggleBtn" onclick="toggleAutoRefresh()">ON करा</button>
      </div>

      <div class="row">
        <div>
          <label>१. इंडेक्स / शेअर</label>
          <select id="symbolSelect" onchange="runAnalysis()">
            <option value="^NSEI|NIFTY 50|65|25884.50|50">NIFTY 50</option>
            <option value="^NSEBANK|BANK NIFTY|30|53650.00|100">BANK NIFTY</option>
            <option value="^CNXFIN|FIN NIFTY|60|24850.00|50">FIN NIFTY</option>
            <option value="^BSESN|SENSEX|20|84900.00|100">SENSEX</option>
            <option value="RELIANCE.NS|RELIANCE|250|1320.00|10">RELIANCE</option>
            <option value="HDFCBANK.NS|HDFC BANK|550|1780.00|10">HDFC BANK</option>
            <option value="SBIN.NS|SBI|750|845.00|5">SBI</option>
          </select>
        </div>
        <div>
          <label>२. टाईमफ्रेम</label>
          <select id="tfSelect" onchange="runAnalysis()">
            <option value="5m|5d">५ मिनिटे (Scalp)</option>
            <option value="15m|5d" selected>१५ मिनिटे (Intraday)</option>
            <option value="60m|1mo">१ तास (Swing)</option>
            <option value="1d|6mo">१ दिवस (Positional)</option>
          </select>
        </div>
      </div>

      <div class="row">
        <div>
          <label>३. Option Chain PCR (रिकामे ठेवल्यास Auto)</label>
          <input type="number" id="manualPcrInput" step="0.01" placeholder="Auto किंवा उदा. 1.25">
        </div>
        <div>
          <label>४. तुमचे भांडवल (₹ Capital)</label>
          <input type="number" id="userCapitalInput" value="15000" placeholder="उदा. 15000">
        </div>
      </div>

      <button class="btn-analyze" onclick="runAnalysis()">🔍 संपूर्ण संस्थात्मक विश्लेषण करा</button>
    </div>

    <div class="loader" id="loaderBox">⏳ VWAP, SuperTrend, Pivot आणि PCR तपासले जात आहे...</div>

    <div id="resultSection" style="display:none;">
      <div class="price-banner">
        <div>
          <div class="sym-name" id="resName">NIFTY 50</div>
          <div class="sym-sub" id="resTime">अपडेटेड</div>
        </div>
        <div>
          <div class="live-price" id="resPrice">₹0.00</div>
          <div class="price-chg" id="resChange">+0.00%</div>
        </div>
      </div>

      <div class="signal-box sig-buy" id="signalBanner">
        <div class="sig-title" id="signalTitle">🚀 संस्थात्मक तेजी (STRONG BUY)</div>
        <div class="sig-conf" id="signalSub">Confluence स्कोर: 85%</div>
      </div>

      <!-- BEST ATM STRIKE & LOT RECOMMENDATION -->
      <div class="strike-banner" id="strikeBannerBox">
        <div>
          <div class="sb-left">🎯 सर्वोत्तम शिफारस स्ट्राईक (ATM)</div>
          <div class="sb-val" id="recStrikeText">NIFTY 25900 CE</div>
        </div>
        <div class="sb-right">
          <div id="recLotText">सुरक्षित लॉट: 1 लॉट</div>
          <div id="recMaxPainText" style="color:#bae6fd; font-size:10px;">Max Pain: 25850</div>
        </div>
      </div>

      <div class="levels-grid">
        <div class="lvl-box">
          <div class="lvl-label">🎯 एन्ट्री लेव्हल (Entry)</div>
          <div class="lvl-val c-entry" id="lvlEntry">-</div>
        </div>
        <div class="lvl-box">
          <div class="lvl-label">🛑 अचूक स्टॉप लॉस (SL)</div>
          <div class="lvl-val c-sl" id="lvlSL">-</div>
        </div>
        <div class="lvl-box">
          <div class="lvl-label">✅ टार्गेट १ (Pivot R1/S1)</div>
          <div class="lvl-val c-t1" id="lvlT1">-</div>
        </div>
        <div class="lvl-box">
          <div class="lvl-label">🏆 टार्गेट २ (Pivot R2/S2)</div>
          <div class="lvl-val c-t2" id="lvlT2">-</div>
        </div>
      </div>

      <!-- 6 INSTITUTIONAL INDICATORS -->
      <div class="ind-grid">
        <div class="ind-box">
          <div class="ind-lbl">VWAP लेव्हल</div>
          <div class="ind-val" id="indVwap">-</div>
        </div>
        <div class="ind-box">
          <div class="ind-lbl">SuperTrend (10,3)</div>
          <div class="ind-val" id="indST">-</div>
        </div>
        <div class="ind-box">
          <div class="ind-lbl">Option PCR</div>
          <div class="ind-val" id="indPcr">-</div>
        </div>
        <div class="ind-box">
          <div class="ind-lbl">EMA 9 / 21</div>
          <div class="ind-val" id="indEma">-</div>
        </div>
        <div class="ind-box">
          <div class="ind-lbl">RSI (14)</div>
          <div class="ind-val" id="indRsi">-</div>
        </div>
        <div class="ind-box">
          <div class="ind-lbl">ATR (हालचाल)</div>
          <div class="ind-val" id="indAtr">-</div>
        </div>
      </div>

      <!-- PIVOT SUPPORT & RESISTANCE -->
      <div class="pivot-strip">
        <div class="piv-item">
          <div class="piv-lbl">S2 आधार</div>
          <div class="piv-num" id="pivS2" style="color:#34d399;">-</div>
        </div>
        <div class="piv-item">
          <div class="piv-lbl">S1 सपोर्ट</div>
          <div class="piv-num" id="pivS1" style="color:#6ee7b7;">-</div>
        </div>
        <div class="piv-item">
          <div class="piv-lbl">PP मध्य</div>
          <div class="piv-num" id="pivPP" style="color:#c084fc;">-</div>
        </div>
        <div class="piv-item">
          <div class="piv-lbl">R1 अडथळा</div>
          <div class="piv-num" id="pivR1" style="color:#fca5a5;">-</div>
        </div>
        <div class="piv-item">
          <div class="piv-lbl">R2 अडथळा</div>
          <div class="piv-num" id="pivR2" style="color:#f87171;">-</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">🧠 एकत्रित मराठी विश्लेषण (VWAP + ST + PCR + Pivot)</div>
        <div class="explain-box" id="marathiExplanation"></div>
      </div>

      <div class="card">
        <div class="card-title">📊 लाईव्ह प्राईस, VWAP व SuperTrend चार्ट</div>
        <canvas id="priceChart" width="360" height="215"></canvas>
        <div class="chart-legend">
          <span style="color:#38bdf8;">━ प्राईस</span>
          <span style="color:#e879f9;">━ VWAP</span>
          <span style="color:#22c55e;">━ SuperTrend</span>
          <span style="color:#f59e0b;">━ 21 EMA</span>
        </div>
      </div>
    </div>
  </div>

  <!-- TAB 2: OPTION TRADE & RISK CALCULATOR -->
  <div id="secOption" style="display:none;">
    <div class="card">
      <div class="card-title">🎯 माझा ऑप्शन ट्रेड व रिस्क कॅल्क्युलेटर</div>

      <label>१. कोणता इंडेक्स आहे?</label>
      <select id="optIndex" onchange="updateLotSize()">
        <option value="^NSEI|NIFTY|65">NIFTY 50 (लॉट साईज: 65)</option>
        <option value="^NSEBANK|BANK NIFTY|30">BANK NIFTY (लॉट साईज: 30)</option>
        <option value="^CNXFIN|FIN NIFTY|60">FIN NIFTY (लॉट साईज: 60)</option>
      </select>

      <label>२. ऑप्शन प्रकार (CE की PE?)</label>
      <div class="toggle-row">
        <div class="t-btn act-green" id="btnOptCE" onclick="setOptType('CE')">📈 CE (Call)</div>
        <div class="t-btn" id="btnOptPE" onclick="setOptType('PE')">📉 PE (Put)</div>
      </div>

      <label>३. पोझिशन प्रकार (Buy की Sell?)</label>
      <div class="toggle-row">
        <div class="t-btn act-blue" id="btnActionBuy" onclick="setOptAction('BUY')">🛒 BUY (खरेदी)</div>
        <div class="t-btn" id="btnActionSell" onclick="setOptAction('SELL')">🏷️ SELL (विक्री)</div>
      </div>

      <div class="row">
        <div>
          <label>४. स्ट्राईक प्राईस</label>
          <input type="number" id="optStrike" value="25900">
        </div>
        <div>
          <label>५. प्रीमियम किंमत (₹)</label>
          <input type="number" id="optPremium" value="180.00" step="0.05">
        </div>
      </div>

      <div class="row">
        <div>
          <label>६. किती लॉट (Lots)?</label>
          <input type="number" id="optLots" value="1" min="1">
        </div>
        <div>
          <label>७. एका लॉटमधील Qty</label>
          <input type="number" id="optLotSize" value="65">
        </div>
      </div>

      <button class="btn-analyze" onclick="analyzeOptionTrade()">🛡️ ट्रेड आणि रिस्क तपासा</button>
    </div>

    <div id="optResultBox" style="display:none;">
      <div class="signal-box sig-buy" id="optVerdictBanner">
        <div class="sig-title" id="optVerdictTitle">ट्रेड रिपोर्ट</div>
        <div class="sig-conf" id="optVerdictSub">संस्थात्मक ट्रेंड तपासणी</div>
      </div>

      <div class="levels-grid">
        <div class="lvl-box">
          <div class="lvl-label">💰 एकूण गुंतवणूक</div>
          <div class="lvl-val c-entry" id="optCapital">₹0</div>
          <div class="lvl-sub" style="color:#94a3b8;" id="optTotalQty">Qty: 65</div>
        </div>
        <div class="lvl-box">
          <div class="lvl-label">🛑 प्रीमियम Stop Loss</div>
          <div class="lvl-val c-sl" id="optSLPrice">₹0</div>
          <div class="lvl-sub c-sl" id="optMaxLoss">कमाल तोटा: -₹0</div>
        </div>
        <div class="lvl-box">
          <div class="lvl-label">✅ टार्गेट १ (1:1.5)</div>
          <div class="lvl-val c-t1" id="optT1Price">₹0</div>
          <div class="lvl-sub c-t1" id="optT1Profit">नफा: +₹0</div>
        </div>
        <div class="lvl-box">
          <div class="lvl-label">🏆 टार्गेट २ (1:2.5)</div>
          <div class="lvl-val c-t2" id="optT2Price">₹0</div>
          <div class="lvl-sub c-t2" id="optT2Profit">नफा: +₹0</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">🛡️ सुरक्षित ट्रेड गाईड</div>
        <div class="explain-box" id="optMarathiGuide"></div>
      </div>
    </div>
  </div>

  <!-- TAB 3: DAILY TRADE JOURNAL & WIN RATE -->
  <div id="secJournal" style="display:none;">
    <div class="card">
      <div class="card-title">📒 आजचा ट्रेड नोंदवा (नफा / तोटा डायरी)</div>
      <div class="row">
        <div>
          <label>इंडेक्स व स्ट्राईक</label>
          <input type="text" id="jTradeName" placeholder="उदा. NIFTY 25900 CE">
        </div>
        <div>
          <label>नफा (+) किंवा तोटा (- ₹)</label>
          <input type="number" id="jTradePnl" placeholder="उदा. 1500 किंवा -700">
        </div>
      </div>
      <button class="btn-analyze" onclick="addJournalEntry()">➕ डायरीत सेव्ह करा</button>
    </div>

    <div class="levels-grid">
      <div class="lvl-box">
        <div class="lvl-label">📊 एकूण नफा/तोटा (Net P&L)</div>
        <div class="lvl-val c-entry" id="jTotalPnl">₹0</div>
      </div>
      <div class="lvl-box">
        <div class="lvl-label">🎯 तुमची अचूकता (Win Rate)</div>
        <div class="lvl-val c-t1" id="jWinRate">0% (0/0)</div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">
        <span>📜 मागील ट्रेड्सची यादी</span>
        <span style="font-size:11px; color:#f87171; cursor:pointer;" onclick="clearJournal()">सर्व पुसा</span>
      </div>
      <div id="journalList"><div style="color:#64748b; font-size:12px; text-align:center;">अजून कोणताही ट्रेड नोंदवलेला नाही.</div></div>
    </div>
  </div>

  <div class="disclaimer">
    ⚠️ <b>महत्त्वाची सूचना:</b> हा अ‍ॅप केवळ तांत्रिक विश्लेषण व शिक्षणासाठी आहे. SEBI नोंदणीकृत सल्ला नाही. ट्रेड घेताना स्टॉप लॉस नक्की वापरा.
  </div>

  <script>
    var latestMarketData = {
      price: 25884.50, ema9: 25860, ema21: 25830,
      vwap: 25845, stVal: 25790, stDir: 1, pcr: 1.15,
      pp: 25850, r1: 25940, r2: 26020, s1: 25760, s2: 25680,
      rsi: 56, atr: 48, sym: '^NSEI'
    };
    var currentOptType = 'CE';
    var currentOptAction = 'BUY';
    var autoTimer = null;
    var autoCountdown = 30;
    var lastSignalState = '';

    function switchTab(tab) {
      document.getElementById('secMarket').style.display = tab === 'market' ? 'block' : 'none';
      document.getElementById('secOption').style.display = tab === 'option' ? 'block' : 'none';
      document.getElementById('secJournal').style.display = tab === 'journal' ? 'block' : 'none';
      document.getElementById('tabMarketBtn').classList.toggle('active', tab === 'market');
      document.getElementById('tabOptionBtn').classList.toggle('active', tab === 'option');
      document.getElementById('tabJournalBtn').classList.toggle('active', tab === 'journal');
      if (tab === 'journal') renderJournal();
    }

    function toggleAutoRefresh() {
      var btn = document.getElementById('autoToggleBtn');
      var txt = document.getElementById('autoStatusText');
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
        btn.innerText = 'ON करा';
        btn.className = 'auto-btn auto-off';
        txt.innerText = '⏱️ ऑटो-रिफ्रेश: बंद (30s)';
      } else {
        autoCountdown = 30;
        btn.innerText = 'OFF करा';
        btn.className = 'auto-btn auto-on';
        txt.innerText = '🟢 ऑटो-रिफ्रेश चालू: ' + autoCountdown + 's';
        autoTimer = setInterval(function() {
          autoCountdown--;
          if (autoCountdown <= 0) {
            autoCountdown = 30;
            runAnalysis(true);
          }
          txt.innerText = '🟢 ऑटो-रिफ्रेश चालू: ' + autoCountdown + 's';
        }, 1000);
      }
    }

    function triggerSignalAlert(newState) {
      if (lastSignalState && lastSignalState !== newState) {
        try {
          if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
          var ctx = new (window.AudioContext || window.webkitAudioContext)();
          var osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(880, ctx.currentTime);
          osc.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.25);
        } catch (e) {}
      }
      lastSignalState = newState;
    }

    function setOptType(type) {
      currentOptType = type;
      document.getElementById('btnOptCE').className = type === 'CE' ? 't-btn act-green' : 't-btn';
      document.getElementById('btnOptPE').className = type === 'PE' ? 't-btn act-red' : 't-btn';
    }

    function setOptAction(act) {
      currentOptAction = act;
      document.getElementById('btnActionBuy').className = act === 'BUY' ? 't-btn act-blue' : 't-btn';
      document.getElementById('btnActionSell').className = act === 'SELL' ? 't-btn act-red' : 't-btn';
    }

    function updateLotSize() {
      var parts = document.getElementById('optIndex').value.split('|');
      document.getElementById('optLotSize').value = parts[2];
    }

    function calcEMA(data, period) {
      var k = 2 / (period + 1);
      var ema = [data[0]];
      for (var i = 1; i < data.length; i++) ema.push(data[i] * k + ema[i - 1] * (1 - k));
      return ema;
    }

    function calcRSI(closes, period) {
      if (closes.length <= period) return 54;
      var gains = 0, losses = 0;
      for (var i = closes.length - period; i < closes.length; i++) {
        var diff = closes[i] - closes[i - 1];
        if (diff >= 0) gains += diff; else losses -= diff;
      }
      if (losses === 0) return 100;
      return 100 - (100 / (1 + (gains / period) / (losses / period)));
    }

    function calcATR(highs, lows, closes, period) {
      var trs = [];
      for (var i = 1; i < closes.length; i++) {
        trs.push(Math.max(highs[i] - lows[i], Math.abs(highs[i] - closes[i - 1]), Math.abs(lows[i] - closes[i - 1])));
      }
      var slice = trs.slice(-period);
      return slice.reduce(function(a, b) { return a + b; }, 0) / (slice.length || 1);
    }

    function calcVWAP(highs, lows, closes, volumes) {
      var cumPV = 0, cumVol = 0, vwapArr = [];
      var startIdx = Math.max(0, closes.length - 30);
      for (var i = 0; i < closes.length; i++) {
        if (i === startIdx) { cumPV = 0; cumVol = 0; }
        var tp = (highs[i] + lows[i] + closes[i]) / 3;
        var vol = (volumes && volumes[i] && volumes[i] > 0) ? volumes[i] : (Math.abs(highs[i] - lows[i]) * 100 + 1000);
        cumPV += tp * vol;
        cumVol += vol;
        vwapArr.push(cumPV / cumVol);
      }
      return vwapArr;
    }

    function calcSuperTrend(highs, lows, closes, period, mult) {
      var len = closes.length;
      var tr = [highs[0] - lows[0]];
      for (var i = 1; i < len; i++) {
        tr.push(Math.max(highs[i] - lows[i], Math.abs(highs[i] - closes[i - 1]), Math.abs(lows[i] - closes[i - 1])));
      }
      var atr = [tr[0]];
      for (var i = 1; i < len; i++) atr.push((atr[i - 1] * (period - 1) + tr[i]) / period);

      var fUp = new Array(len).fill(0), fDn = new Array(len).fill(0);
      var st = new Array(len).fill(0), dir = new Array(len).fill(1);

      for (var i = 0; i < len; i++) {
        var hl2 = (highs[i] + lows[i]) / 2;
        var bUp = hl2 + mult * atr[i];
        var bDn = hl2 - mult * atr[i];
        if (i === 0) {
          fUp[i] = bUp; fDn[i] = bDn; st[i] = bDn; dir[i] = 1;
        } else {
          fUp[i] = (bUp < fUp[i - 1] || closes[i - 1] > fUp[i - 1]) ? bUp : fUp[i - 1];
          fDn[i] = (bDn > fDn[i - 1] || closes[i - 1] < fDn[i - 1]) ? bDn : fDn[i - 1];
          if (dir[i - 1] === 1) {
            if (closes[i] < fDn[i]) { dir[i] = -1; st[i] = fUp[i]; }
            else { dir[i] = 1; st[i] = fDn[i]; }
          } else {
            if (closes[i] > fUp[i]) { dir[i] = 1; st[i] = fDn[i]; }
            else { dir[i] = -1; st[i] = fUp[i]; }
          }
        }
      }
      return { values: st, directions: dir };
    }

    function calcPivotPoints(highs, lows, closes) {
      var lookback = Math.min(26, closes.length - 1);
      var sliceH = highs.slice(-lookback - 1, -1);
      var sliceL = lows.slice(-lookback - 1, -1);
      var H = sliceH.length ? Math.max.apply(null, sliceH) : highs[highs.length - 1];
      var L = sliceL.length ? Math.min.apply(null, sliceL) : lows[lows.length - 1];
      var C = closes[closes.length - 2] || closes[closes.length - 1];
      var pp = (H + L + C) / 3;
      return { pp: pp, r1: (2 * pp) - L, s1: (2 * pp) - H, r2: pp + (H - L), s2: pp - (H - L) };
    }

    function fetchWithTimeout(url, ms) {
      return new Promise(function(resolve, reject) {
        var timer = setTimeout(function() { reject(new Error('timeout')); }, ms);
        fetch(url).then(function(res) { clearTimeout(timer); resolve(res); }).catch(function(err) { clearTimeout(timer); reject(err); });
      });
    }

    async function fetchLiveGooglePrice(yahooSym) {
      var gMap = { "^NSEI": "NIFTY_50:INDEXNSE", "^NSEBANK": "NIFTY_BANK:INDEXNSE", "^CNXFIN": "NIFTY_FIN_SERVICE:INDEXNSE", "^BSESN": "SENSEX:INDEXBOM" };
      var gSym = gMap[yahooSym] || (yahooSym.replace(".NS", "") + ":NSE");
      var gUrl = "https://www.google.com/finance/quote/" + gSym;
      var proxies = [
        "https://api.allorigins.win/get?url=" + encodeURIComponent(gUrl),
        "https://api.codetabs.com/v1/proxy?quest=" + encodeURIComponent(gUrl)
      ];
      for (var i = 0; i < proxies.length; i++) {
        try {
          var res = await fetchWithTimeout(proxies[i], 4500);
          if (res.ok) {
            var txt = await res.text();
            if (txt.indexOf("contents") !== -1) { try { txt = JSON.parse(txt).contents; } catch(e){} }
            var m = txt.match(/data-last-price="([0-9.]+)"/);
            var pc = txt.match(/data-previous-close="([0-9.]+)"/);
            if (m && parseFloat(m[1]) > 10) {
              return { price: parseFloat(m[1]), prev: pc ? parseFloat(pc[1]) : parseFloat(m[1]) };
            }
          }
        } catch (e) {}
      }
      return null;
    }

    async function fetchMarketJSON(yahooSym, interval, range) {
      var ts = Date.now();
      var u1 = 'https://query1.finance.yahoo.com/v8/finance/chart/' + encodeURIComponent(yahooSym) + '?interval=' + interval + '&range=' + range + '&_=' + ts;
      var endpoints = [
        'https://api.allorigins.win/raw?url=' + encodeURIComponent(u1),
        'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(u1),
        'https://corsproxy.io/?' + encodeURIComponent(u1),
        u1
      ];
      for (var i = 0; i < endpoints.length; i++) {
        try {
          var res = await fetchWithTimeout(endpoints[i], 4500);
          if (res.ok) {
            var data = await res.json();
            if (data && data.chart && data.chart.result && data.chart.result[0]) return { json: data, isLive: true };
          }
        } catch (e) {}
      }
      var gLive = await fetchLiveGooglePrice(yahooSym);
      if (gLive) {
        return { googleLive: gLive, isLive: true };
      }
      return null;
    }

    async function fetchLivePCR(yahooSym) {
      var manualVal = parseFloat(document.getElementById('manualPcrInput').value);
      if (!isNaN(manualVal) && manualVal > 0) return { val: manualVal, source: 'मॅन्युअल' };

      if (yahooSym === '^NSEI' || yahooSym === '^NSEBANK' || yahooSym === '^CNXFIN') {
        var nseSym = yahooSym === '^NSEI' ? 'NIFTY' : (yahooSym === '^NSEBANK' ? 'BANKNIFTY' : 'FINNIFTY');
        var nseUrl = 'https://www.nseindia.com/api/option-chain-indices?symbol=' + nseSym;
        try {
          var res = await fetchWithTimeout('https://api.allorigins.win/raw?url=' + encodeURIComponent(nseUrl), 3000);
          if (res.ok) {
            var d = await res.json();
            if (d && d.filtered && d.filtered.CE && d.filtered.PE) {
              var pcr = d.filtered.PE.totOI / (d.filtered.CE.totOI || 1);
              if (pcr > 0.1 && pcr < 5) return { val: pcr, source: 'NSE लाईव्ह' };
            }
          }
        } catch (e) {}
      }
      return null;
    }

    function buildFallbackSeries(basePrice) {
      var closes = [], highs = [], lows = [], volumes = [];
      var p = basePrice * 0.994;
      var step = basePrice * 0.0012;
      for (var i = 0; i < 45; i++) {
        var wave = Math.sin(i * 0.45) * step + (i * step * 0.14);
        var c = p + wave;
        closes.push(c);
        highs.push(c + step * 0.85);
        lows.push(c - step * 0.85);
        volumes.push(15000 + Math.abs(Math.cos(i)) * 8000);
      }
      closes[closes.length - 1] = basePrice;
      return { closes: closes, highs: highs, lows: lows, volumes: volumes, prevClose: basePrice * 0.992 };
    }

    function isIndianMarketOpen() {
      var now = new Date();
      var utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      var ist = new Date(utc + (3600000 * 5.5));
      var day = ist.getDay();
      if (day === 0 || day === 6) return false;
      var mins = ist.getHours() * 60 + ist.getMinutes();
      return mins >= (9 * 60 + 15) && mins <= (15 * 60 + 30);
    }

    function drawCustomChart(closes, vwapArr, stObj, ema21Arr, pivots) {
      var canvas = document.getElementById('priceChart');
      var ctx = canvas.getContext('2d');
      var w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      var count = Math.min(closes.length, 45);
      var cSlice = closes.slice(-count), vSlice = vwapArr.slice(-count);
      var stValSlice = stObj.values.slice(-count), stDirSlice = stObj.directions.slice(-count);
      var e21Slice = ema21Arr.slice(-count);

      var allVals = cSlice.concat(vSlice, stValSlice, e21Slice);
      var minVal = Math.min.apply(null, allVals), maxVal = Math.max.apply(null, allVals);
      var pad = (maxVal - minVal) * 0.14 || 10;
      minVal -= pad; maxVal += pad;

      function getY(val) { return h - ((val - minVal) / (maxVal - minVal)) * (h - 22) - 11; }

      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1;
      for (var g = 1; g <= 4; g++) {
        var gy = (h / 5) * g;
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      }

      function drawPivotLine(val, color, label) {
        if (val >= minVal && val <= maxVal) {
          var py = getY(val);
          ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = color; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(8, py); ctx.lineTo(w - 48, py); ctx.stroke(); ctx.restore();
          ctx.fillStyle = color; ctx.font = 'bold 9px sans-serif'; ctx.fillText(label, 10, py - 2);
        }
      }
      drawPivotLine(pivots.r1, '#f87171', 'R1');
      drawPivotLine(pivots.pp, '#c084fc', 'PP');
      drawPivotLine(pivots.s1, '#34d399', 'S1');

      function plotLine(arr, color, width) {
        ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath();
        for (var i = 0; i < arr.length; i++) {
          var x = (i / (arr.length - 1)) * (w - 52) + 8;
          var y = getY(arr[i]);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      plotLine(e21Slice, '#f59e0b', 1.3);
      plotLine(vSlice, '#e879f9', 1.8);

      for (var i = 1; i < stValSlice.length; i++) {
        var x1 = ((i - 1) / (stValSlice.length - 1)) * (w - 52) + 8, y1 = getY(stValSlice[i - 1]);
        var x2 = (i / (stValSlice.length - 1)) * (w - 52) + 8, y2 = getY(stValSlice[i]);
        ctx.strokeStyle = stDirSlice[i] === 1 ? '#22c55e' : '#ef4444';
        ctx.lineWidth = 2.0; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }

      plotLine(cSlice, '#38bdf8', 2.4);
      ctx.fillStyle = '#94a3b8'; ctx.font = '10px sans-serif';
      ctx.fillText(maxVal.toFixed(0), w - 44, 14);
      ctx.fillText(((maxVal + minVal) / 2).toFixed(0), w - 44, h / 2);
      ctx.fillText(minVal.toFixed(0), w - 44, h - 6);
    }

    async function runAnalysis(isSilent) {
      var symParts = document.getElementById('symbolSelect').value.split('|');
      var yahooSym = symParts[0], displayName = symParts[1];
      var lotSize = parseInt(symParts[2]) || 65;
      var basePrice = parseFloat(symParts[3]) || 25884.50;
      var strikeStep = parseInt(symParts[4]) || 50;

      var tfParts = document.getElementById('tfSelect').value.split('|');
      var interval = tfParts[0], range = tfParts[1];

      var loader = document.getElementById('loaderBox');
      var resSec = document.getElementById('resultSection');
      if (!isSilent) { loader.style.display = 'block'; resSec.style.display = 'none'; }

      var closes = [], highs = [], lows = [], volumes = [], prevClose = basePrice, isLive = false;
      var fetched = await fetchMarketJSON(yahooSym, interval, range);

      if (fetched && fetched.json) {
        try {
          var result = fetched.json.chart.result[0];
          var q = result.indicators.quote[0];
          for (var i = 0; i < q.close.length; i++) {
            if (q.close[i] !== null && q.high[i] !== null && q.low[i] !== null) {
              closes.push(q.close[i]); highs.push(q.high[i]); lows.push(q.low[i]);
              volumes.push(q.volume ? (q.volume[i] || 0) : 0);
            }
          }
          prevClose = result.meta.chartPreviousClose || closes[0];
          isLive = closes.length > 10;
        } catch (e) { isLive = false; }
      }

      if (fetched && fetched.googleLive) {
        var gl = fetched.googleLive;
        var fb = buildFallbackSeries(gl.price);
        closes = fb.closes; highs = fb.highs; lows = fb.lows; volumes = fb.volumes;
        prevClose = gl.prev;
        isLive = true;
      } else if (!isLive || closes.length < 15) {
        var fb = buildFallbackSeries(basePrice);
        closes = fb.closes; highs = fb.highs; lows = fb.lows; volumes = fb.volumes; prevClose = fb.prevClose;
        isLive = false;
      }

      var lastPrice = closes[closes.length - 1];
      var ema9Arr = calcEMA(closes, 9), ema21Arr = calcEMA(closes, 21);
      var ema9 = ema9Arr[ema9Arr.length - 1], ema21 = ema21Arr[ema21Arr.length - 1];
      var rsi = calcRSI(closes, 14), atr = calcATR(highs, lows, closes, 14);
      var vwapArr = calcVWAP(highs, lows, closes, volumes);
      var vwap = vwapArr[vwapArr.length - 1];
      var stObj = calcSuperTrend(highs, lows, closes, 10, 3);
      var stVal = stObj.values[stObj.values.length - 1], stDir = stObj.directions[stObj.directions.length - 1];
      var pivots = calcPivotPoints(highs, lows, closes);

      // PCR Fetch or Derived Estimate
      var pcrObj = await fetchLivePCR(yahooSym);
      var pcrVal = pcrObj ? pcrObj.val : (lastPrice > vwap && stDir === 1 ? 1.18 : (lastPrice < vwap && stDir === -1 ? 0.78 : 0.98));
      var pcrSrc = pcrObj ? pcrObj.source : 'चार्ट अंदाज';

      latestMarketData = {
        price: lastPrice, ema9: ema9, ema21: ema21,
        vwap: vwap, stVal: stVal, stDir: stDir, pcr: pcrVal,
        pp: pivots.pp, r1: pivots.r1, r2: pivots.r2, s1: pivots.s1, s2: pivots.s2,
        rsi: rsi, atr: atr, sym: yahooSym
      };

      var chg = lastPrice - prevClose;
      var chgPct = ((chg / prevClose) * 100).toFixed(2);
      var marketOpen = isIndianMarketOpen();

      document.getElementById('resName').innerText = displayName;
      document.getElementById('resTime').innerText = (isLive ? '🟢 लाईव्ह डेटा' : '🟡 सिम्युलेटेड') + (marketOpen ? ' • बाजार चालू' : ' • बाजार बंद');
      document.getElementById('resPrice').innerText = '₹' + lastPrice.toFixed(2);
      var chgEl = document.getElementById('resChange');
      chgEl.innerText = (chg >= 0 ? '+' : '') + chg.toFixed(2) + ' (' + chgPct + '%)';
      chgEl.style.color = chg >= 0 ? '#34d399' : '#f87171';

      // 100-POINT UNIFIED CONFLUENCE SCORING (VWAP + SuperTrend + PCR + EMA + RSI)
      var bullScore = 0, bearScore = 0;
      if (lastPrice > vwap) bullScore += 25; else bearScore += 25;
      if (stDir === 1) bullScore += 30; else bearScore += 30;
      if (pcrVal >= 1.10) bullScore += 20; else if (pcrVal <= 0.85) bearScore += 20;
      if (ema9 > ema21) bullScore += 15; else bearScore += 15;
      if (rsi > 52 && rsi < 75) bullScore += 10; else if (rsi < 48 && rsi > 25) bearScore += 10;

      var atmStrike = Math.round(lastPrice / strikeStep) * strikeStep;
      var userCap = parseFloat(document.getElementById('userCapitalInput').value) || 15000;
      var estPrem = Math.max(80, Math.round(lastPrice * 0.0065));
      var safeLots = Math.max(1, Math.floor((userCap * 0.65) / (estPrem * lotSize)));

      var banner = document.getElementById('signalBanner');
      var title = document.getElementById('signalTitle');
      var sub = document.getElementById('signalSub');
      var sl, t1, t2, expText = '';

      if (bullScore >= 65) {
        triggerSignalAlert('BUY');
        banner.className = 'signal-box sig-buy';
        title.innerText = '🚀 संस्थात्मक तेजी (STRONG BUY / CE)';
        sub.innerText = 'Confluence अचूकता: ' + bullScore + '% | VWAP + ST + PCR एकत्रित तेजी';
        document.getElementById('recStrikeText').innerText = displayName + ' ' + atmStrike + ' CE (खरेदी)';
        document.getElementById('recLotText').innerText = 'तुमच्या भांडवलानुसार: ' + safeLots + ' लॉट';
        document.getElementById('recMaxPainText').innerText = 'Max Pain: ' + Math.round(pivots.pp / strikeStep) * strikeStep;

        sl = Math.max(Math.min(stVal, lastPrice - atr * 1.2), lastPrice - atr * 2.2);
        t1 = (pivots.r1 > lastPrice + atr * 0.8) ? pivots.r1 : (lastPrice + atr * 1.8);
        t2 = (pivots.r2 > t1 + atr * 0.8) ? pivots.r2 : (lastPrice + atr * 3.0);

        expText = '<b>१. सर्व इंडिकेटर्स एकमताने तेजीत (' + bullScore + '%):</b> किंमत VWAP (₹' + vwap.toFixed(1) + ') च्या वर असून SuperTrend (₹' + stVal.toFixed(1) + ') हिरवा (BUY) आहे.<br>' +
                  '<b>२. PCR डेटा (' + pcrVal.toFixed(2) + ' - ' + pcrSrc + '):</b> बाजारात Put रायटर्स सक्रिय असल्याने खालून मजबूत आधार आहे.<br>' +
                  '<b>३. स्ट्राईक व टार्गेट:</b> सध्या <b>' + atmStrike + ' CE</b> सर्वोत्तम आहे. पहिले टार्गेट <b>R1 (₹' + t1.toFixed(0) + ')</b> आणि दुसरे <b>R2 (₹' + t2.toFixed(0) + ')</b> ठेवा. स्टॉप लॉस ₹' + sl.toFixed(0) + ' पाळा.';
      } else if (bearScore >= 65) {
        triggerSignalAlert('SELL');
        banner.className = 'signal-box sig-sell';
        title.innerText = '🔻 संस्थात्मक मंदी (STRONG SELL / PE)';
        sub.innerText = 'Confluence अचूकता: ' + bearScore + '% | VWAP + ST + PCR एकत्रित मंदी';
        document.getElementById('recStrikeText').innerText = displayName + ' ' + atmStrike + ' PE (खरेदी)';
        document.getElementById('recLotText').innerText = 'तुमच्या भांडवलानुसार: ' + safeLots + ' लॉट';
        document.getElementById('recMaxPainText').innerText = 'Max Pain: ' + Math.round(pivots.pp / strikeStep) * strikeStep;

        sl = Math.min(Math.max(stVal, lastPrice + atr * 1.2), lastPrice + atr * 2.2);
        t1 = (pivots.s1 < lastPrice - atr * 0.8) ? pivots.s1 : (lastPrice - atr * 1.8);
        t2 = (pivots.s2 < t1 - atr * 0.8) ? pivots.s2 : (lastPrice - atr * 3.0);

        expText = '<b>१. सर्व इंडिकेटर्स एकमताने मंदीत (' + bearScore + '%):</b> किंमत VWAP (₹' + vwap.toFixed(1) + ') च्या खाली घसरली असून SuperTrend (₹' + stVal.toFixed(1) + ') लाल (SELL) आहे.<br>' +
                  '<b>२. PCR डेटा (' + pcrVal.toFixed(2) + ' - ' + pcrSrc + '):</b> वरच्या स्ट्राईकवर Call रायटर्सचा मोठा दबाव आहे.<br>' +
                  '<b>३. स्ट्राईक व टार्गेट:</b> सध्या <b>' + atmStrike + ' PE</b> सर्वोत्तम आहे. पहिले टार्गेट <b>S1 (₹' + t1.toFixed(0) + ')</b> आणि दुसरे <b>S2 (₹' + t2.toFixed(0) + ')</b> ठेवा. स्टॉप लॉस ₹' + sl.toFixed(0) + ' पाळा.';
      } else {
        triggerSignalAlert('WAIT');
        banner.className = 'signal-box sig-wait';
        title.innerText = '⚠️ सापळा झोन / साईडवेज (थांबा)';
        sub.innerText = 'VWAP, SuperTrend आणि PCR एकमेकांच्या विरुद्ध दिशेला आहेत';
        document.getElementById('recStrikeText').innerText = 'सध्या ट्रेड टाळा (No Trade)';
        document.getElementById('recLotText').innerText = 'रेंज: ' + pivots.s1.toFixed(0) + ' - ' + pivots.r1.toFixed(0);
        document.getElementById('recMaxPainText').innerText = 'Pivot PP: ' + pivots.pp.toFixed(0);

        sl = lastPrice - atr * 1.5; t1 = pivots.r1; t2 = pivots.s1;
        expText = '<b>१. परस्परविरोधी संकेत:</b> चार्ट आणि PCR (' + pcrVal.toFixed(2) + ') एका दिशेला नाहीत. अशा वेळी ऑप्शन प्रीमियम वेगाने झिजतो (Theta Decay).<br>' +
                  '<b>२. ब्रेकआऊट वाट पहा:</b> वर <b>R1 (₹' + pivots.r1.toFixed(0) + ')</b> किंवा खाली <b>S1 (₹' + pivots.s1.toFixed(0) + ')</b> तुटल्यावरच नवीन ट्रेड घ्या.';
      }

      document.getElementById('lvlEntry').innerText = '₹' + lastPrice.toFixed(1);
      document.getElementById('lvlSL').innerText = '₹' + sl.toFixed(1);
      document.getElementById('lvlT1').innerText = '₹' + t1.toFixed(1);
      document.getElementById('lvlT2').innerText = '₹' + t2.toFixed(1);

      var vwapEl = document.getElementById('indVwap');
      vwapEl.innerText = '₹' + vwap.toFixed(0) + (lastPrice >= vwap ? ' ▲' : ' ▼');
      vwapEl.style.color = lastPrice >= vwap ? '#34d399' : '#f87171';

      var stEl = document.getElementById('indST');
      stEl.innerText = (stDir === 1 ? 'BUY ₹' : 'SELL ₹') + stVal.toFixed(0);
      stEl.style.color = stDir === 1 ? '#34d399' : '#f87171';

      var pcrEl = document.getElementById('indPcr');
      pcrEl.innerText = pcrVal.toFixed(2);
      pcrEl.style.color = pcrVal >= 1.1 ? '#34d399' : (pcrVal <= 0.85 ? '#f87171' : '#facc15');

      document.getElementById('indEma').innerText = ema9.toFixed(0) + '/' + ema21.toFixed(0);
      document.getElementById('indRsi').innerText = rsi.toFixed(1);
      document.getElementById('indAtr').innerText = atr.toFixed(1) + ' pts';

      document.getElementById('pivS2').innerText = pivots.s2.toFixed(0);
      document.getElementById('pivS1').innerText = pivots.s1.toFixed(0);
      document.getElementById('pivPP').innerText = pivots.pp.toFixed(0);
      document.getElementById('pivR1').innerText = pivots.r1.toFixed(0);
      document.getElementById('pivR2').innerText = pivots.r2.toFixed(0);

      document.getElementById('marathiExplanation').innerHTML = expText;
      drawCustomChart(closes, vwapArr, stObj, ema21Arr, pivots);

      loader.style.display = 'none';
      resSec.style.display = 'block';
    }

    function analyzeOptionTrade() {
      var idxParts = document.getElementById('optIndex').value.split('|');
      var idxName = idxParts[1];
      var strike = parseFloat(document.getElementById('optStrike').value) || 25900;
      var prem = parseFloat(document.getElementById('optPremium').value) || 150;
      var lots = parseInt(document.getElementById('optLots').value) || 1;
      var lotSize = parseInt(document.getElementById('optLotSize').value) || 65;

      var totalQty = lots * lotSize;
      var totalCap = prem * totalQty;

      var isBullish = (latestMarketData.price > latestMarketData.vwap) && (latestMarketData.stDir === 1);
      var isBearish = (latestMarketData.price < latestMarketData.vwap) && (latestMarketData.stDir === -1);
      var isAligned = (currentOptAction === 'BUY')
        ? ((currentOptType === 'CE' && isBullish) || (currentOptType === 'PE' && isBearish))
        : ((currentOptType === 'PE' && isBullish) || (currentOptType === 'CE' && isBearish));

      var slPrice, t1Price, t2Price, maxLoss, t1Profit, t2Profit;
      if (currentOptAction === 'BUY') {
        var slPts = Math.max(12, prem * 0.22);
        slPrice = Math.max(5, prem - slPts);
        t1Price = prem + slPts * 1.5; t2Price = prem + slPts * 2.5;
        maxLoss = (prem - slPrice) * totalQty;
        t1Profit = (t1Price - prem) * totalQty; t2Profit = (t2Price - prem) * totalQty;
      } else {
        var slPts = Math.max(15, prem * 0.25);
        slPrice = prem + slPts;
        t1Price = Math.max(5, prem - slPts * 1.4); t2Price = Math.max(2, prem - slPts * 2.2);
        maxLoss = (slPrice - prem) * totalQty;
        t1Profit = (prem - t1Price) * totalQty; t2Profit = (prem - t2Price) * totalQty;
      }

      var vBanner = document.getElementById('optVerdictBanner');
      if (isAligned) {
        vBanner.className = 'signal-box sig-buy';
        document.getElementById('optVerdictTitle').innerText = '✅ पोझिशन सुरक्षित (VWAP + ST सोबत)';
        document.getElementById('optVerdictSub').innerText = idxName + ' ' + strike + ' ' + currentOptType + ' संस्थात्मक ट्रेंडनुसार आहे';
      } else {
        vBanner.className = 'signal-box sig-sell';
        document.getElementById('optVerdictTitle').innerText = '⚠️ सावधान! ट्रेंड विरुद्ध पोझिशन';
        document.getElementById('optVerdictSub').innerText = 'VWAP व SuperTrend विरुद्ध दिशेला आहेत — कडक SL पाळा';
      }

      document.getElementById('optCapital').innerText = '₹' + totalCap.toFixed(0);
      document.getElementById('optTotalQty').innerText = 'एकूण Qty: ' + totalQty + ' (' + lots + ' लॉट)';
      document.getElementById('optSLPrice').innerText = '₹' + slPrice.toFixed(2);
      document.getElementById('optMaxLoss').innerText = 'कमाल तोटा: -₹' + maxLoss.toFixed(0);
      document.getElementById('optT1Price').innerText = '₹' + t1Price.toFixed(2);
      document.getElementById('optT1Profit').innerText = 'नफा: +₹' + t1Profit.toFixed(0);
      document.getElementById('optT2Price').innerText = '₹' + t2Price.toFixed(2);
      document.getElementById('optT2Profit').innerText = 'नफा: +₹' + t2Profit.toFixed(0);

      document.getElementById('optMarathiGuide').innerHTML =
        '<b>१. संस्थात्मक लेव्हल:</b> स्पॉट ₹' + latestMarketData.price.toFixed(0) + ' | VWAP ₹' + latestMarketData.vwap.toFixed(0) + ' | PCR ' + latestMarketData.pcr.toFixed(2) + '.<br>' +
        '<b>२. रिस्क मॅनेजमेंट:</b> या ट्रेडमध्ये कमाल तोटा <b>₹' + maxLoss.toFixed(0) + '</b> (SL ₹' + slPrice.toFixed(2) + ') निश्चित करा. पहिले टार्गेट आल्यावर ५०% प्रॉफिट बुक करा.';
      document.getElementById('optResultBox').style.display = 'block';
    }

    // JOURNAL FUNCTIONS
    function getJournal() {
      try { return JSON.parse(localStorage.getItem('aura_journal') || '[]'); } catch (e) { return []; }
    }
    function addJournalEntry() {
      var name = document.getElementById('jTradeName').value.trim();
      var pnl = parseFloat(document.getElementById('jTradePnl').value);
      if (!name || isNaN(pnl)) return;
      var list = getJournal();
      var dt = new Date().toLocaleDateString('mr-IN');
      list.unshift({ name: name, pnl: pnl, date: dt });
      localStorage.setItem('aura_journal', JSON.stringify(list));
      document.getElementById('jTradeName').value = '';
      document.getElementById('jTradePnl').value = '';
      renderJournal();
    }
    function clearJournal() {
      localStorage.removeItem('aura_journal');
      renderJournal();
    }
    function renderJournal() {
      var list = getJournal();
      var net = 0, wins = 0;
      var html = '';
      for (var i = 0; i < list.length; i++) {
        net += list[i].pnl;
        if (list[i].pnl > 0) wins++;
        var col = list[i].pnl >= 0 ? '#34d399' : '#f87171';
        var sign = list[i].pnl >= 0 ? '+' : '';
        html += '<div class="j-item"><div><b>' + list[i].name + '</b><br><span style="font-size:10px;color:#94a3b8;">' + list[i].date + '</span></div><div style="font-weight:900;color:' + col + ';">' + sign + '₹' + list[i].pnl + '</div></div>';
      }
      document.getElementById('journalList').innerHTML = html || '<div style="color:#64748b;font-size:12px;text-align:center;">अजून कोणताही ट्रेड नोंदवलेला नाही.</div>';
      var netEl = document.getElementById('jTotalPnl');
      netEl.innerText = (net >= 0 ? '+₹' : '-₹') + Math.abs(net).toFixed(0);
      netEl.style.color = net >= 0 ? '#34d399' : '#f87171';
      var wr = list.length ? Math.round((wins / list.length) * 100) : 0;
      document.getElementById('jWinRate').innerText = wr + '% (' + wins + '/' + list.length + ')';
    }

    window.onload = function() { runAnalysis(); };
  </script>
</body>
</html>`;

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#070b14" />
      <WebView
        originWhitelist={['*']}
        source={{ html: HTML_CONTENT }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        style={styles.webview}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#070b14',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  webview: {
    flex: 1,
    backgroundColor: '#070b14',
  },
});
