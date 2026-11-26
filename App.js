import React from 'react';
import { StyleSheet, SafeAreaView, StatusBar, Platform } from 'react-native';
import { WebView } from 'react-native-webview';

const HTML_CONTENT = `<!DOCTYPE html>
<html lang="mr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>AURA Market AI Pro</title>
  <style>
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
    body { background: #070b14; color: #f8fafc; padding: 12px; margin: 0; padding-bottom: 45px; }
    h2 { text-align: center; color: #38bdf8; margin: 4px 0 2px; font-size: 20px; font-weight: 800; }
    .sub { text-align: center; font-size: 11px; color: #94a3b8; margin-bottom: 10px; }

    .tabs { display: flex; gap: 6px; margin-bottom: 12px; }
    .tab-btn { flex: 1; padding: 11px 6px; background: #0f172a; color: #94a3b8; border: 1px solid #1e293b; border-radius: 8px; font-size: 12.5px; font-weight: 700; text-align: center; cursor: pointer; }
    .tab-btn.active { background: #0284c7; color: #ffffff; border-color: #38bdf8; }

    .card { background: #0f172a; padding: 14px; border-radius: 12px; border: 1px solid #1e293b; margin-bottom: 12px; }
    .card-title { font-size: 14.5px; font-weight: 700; color: #38bdf8; margin-bottom: 8px; }

    label { font-size: 11.5px; color: #cbd5e1; margin-top: 6px; display: block; font-weight: 600; }
    select, input, button { width: 100%; padding: 11px; margin: 4px 0 8px; border-radius: 8px; border: 1px solid #334155; background: #070b14; color: #ffffff; font-size: 13.5px; outline: none; }
    input:focus, select:focus { border-color: #38bdf8; }

    .row { display: flex; gap: 8px; }
    .row > div { flex: 1; }

    .toggle-row { display: flex; gap: 8px; margin: 4px 0 8px; }
    .t-btn { flex: 1; padding: 10px; border-radius: 8px; border: 1px solid #334155; background: #070b14; color: #94a3b8; font-weight: 700; text-align: center; font-size: 13px; cursor: pointer; }
    .t-btn.act-green { background: #064e3b; color: #34d399; border-color: #10b981; }
    .t-btn.act-red { background: #7f1d1d; color: #fca5a5; border-color: #ef4444; }
    .t-btn.act-blue { background: #0c4a6e; color: #38bdf8; border-color: #0284c7; }

    .btn-analyze { background: linear-gradient(90deg, #0284c7, #2563eb); color: white; font-weight: 800; border: none; cursor: pointer; font-size: 14px; margin-top: 4px; }

    .price-banner { display: flex; justify-content: space-between; align-items: center; background: #070b14; padding: 12px; border-radius: 10px; border: 1px solid #1e293b; margin-bottom: 10px; }
    .sym-name { font-size: 16px; font-weight: 800; color: #f8fafc; }
    .sym-sub { font-size: 10.5px; color: #94a3b8; margin-top: 2px; }
    .live-price { font-size: 20px; font-weight: 900; color: #38bdf8; text-align: right; }
    .price-chg { font-size: 11px; font-weight: 700; text-align: right; }

    .signal-box { padding: 14px; border-radius: 12px; text-align: center; margin-bottom: 12px; border: 1.5px solid; }
    .sig-buy { background: #052e16; border-color: #22c55e; color: #4ade80; }
    .sig-sell { background: #450a0a; border-color: #ef4444; color: #f87171; }
    .sig-wait { background: #1e1b0b; border-color: #eab308; color: #facc15; }
    .sig-title { font-size: 17px; font-weight: 900; }
    .sig-conf { font-size: 11.5px; margin-top: 4px; opacity: 0.95; font-weight: 600; }

    .levels-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
    .lvl-box { background: #070b14; border: 1px solid #1e293b; padding: 10px; border-radius: 8px; text-align: center; }
    .lvl-label { font-size: 11px; color: #94a3b8; font-weight: 600; }
    .lvl-val { font-size: 15px; font-weight: 800; margin-top: 3px; }
    .lvl-sub { font-size: 10px; margin-top: 2px; font-weight: 600; }
    .c-entry { color: #38bdf8; }
    .c-sl { color: #f87171; }
    .c-t1 { color: #34d399; }
    .c-t2 { color: #a7f3d0; }

    .ind-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; margin-bottom: 12px; }
    .ind-box { background: #070b14; border: 1px solid #1e293b; padding: 8px 4px; border-radius: 8px; text-align: center; }
    .ind-lbl { font-size: 10px; color: #94a3b8; }
    .ind-val { font-size: 12px; font-weight: 800; margin-top: 2px; color: #f8fafc; }

    .pivot-strip { display: flex; justify-content: space-between; background: #070b14; border: 1px solid #1e293b; border-radius: 8px; padding: 8px 6px; margin-bottom: 12px; text-align: center; }
    .piv-item { flex: 1; border-right: 1px solid #1e293b; }
    .piv-item:last-child { border-right: none; }
    .piv-lbl { font-size: 9.5px; color: #94a3b8; font-weight: 700; }
    .piv-num { font-size: 11.5px; font-weight: 800; margin-top: 2px; }

    .explain-box { background: #070b14; border-left: 3px solid #38bdf8; padding: 12px; border-radius: 8px; font-size: 13px; line-height: 1.65; color: #e2e8f0; }
    .explain-box b { color: #38bdf8; }

    canvas { width: 100%; height: 220px; background: #070b14; border-radius: 8px; border: 1px solid #1e293b; display: block; }
    .chart-legend { display: flex; flex-wrap: wrap; justify-content: space-around; gap: 6px; font-size: 10px; margin-top: 6px; color: #94a3b8; }
    .disclaimer { font-size: 10.5px; color: #64748b; text-align: center; margin-top: 12px; line-height: 1.45; }
    .loader { text-align: center; color: #38bdf8; font-size: 13px; padding: 16px; display: none; }
  </style>
</head>
<body>

  <h2>📈 AURA मार्केट AI Pro</h2>
  <div class="sub">VWAP + SuperTrend + Pivot लेव्हल्ससह संस्थात्मक मराठी विश्लेषक</div>

  <div class="tabs">
    <div class="tab-btn active" id="tabMarketBtn" onclick="switchTab('market')">📊 मार्केट ट्रेंड</div>
    <div class="tab-btn" id="tabOptionBtn" onclick="switchTab('option')">🎯 ऑप्शन ट्रेड (CE/PE)</div>
  </div>

  <!-- TAB 1: MARKET TREND & CHART -->
  <div id="secMarket">
    <div class="card">
      <div class="row">
        <div>
          <label>१. इंडेक्स / शेअर निवडा</label>
          <select id="symbolSelect">
            <option value="^NSEI|NIFTY 50|65|25884.50">NIFTY 50 (इंडेक्स)</option>
            <option value="^NSEBANK|BANK NIFTY|30|53650.00">BANK NIFTY (इंडेक्स)</option>
            <option value="^CNXFIN|FIN NIFTY|60|24850.00">FIN NIFTY (इंडेक्स)</option>
            <option value="^BSESN|SENSEX|20|84900.00">SENSEX (BSE)</option>
            <option value="RELIANCE.NS|RELIANCE|250|1320.00">रिलायन्स (Reliance)</option>
            <option value="HDFCBANK.NS|HDFC BANK|550|1780.00">एचडीएफसी बँक (HDFC)</option>
            <option value="SBIN.NS|SBI|750|845.00">स्टेट बँक (SBI)</option>
          </select>
        </div>
        <div>
          <label>२. टाईमफ्रेम</label>
          <select id="tfSelect">
            <option value="15m|5d">१५ मिनिटे (Intraday)</option>
            <option value="5m|5d">५ मिनिटे (Scalping)</option>
            <option value="60m|1mo">१ तास (Swing)</option>
            <option value="1d|6mo">१ दिवस (Positional)</option>
          </select>
        </div>
      </div>

      <button class="btn-analyze" onclick="runAnalysis()">🔍 संस्थात्मक मार्केट तपासा</button>
    </div>

    <div class="loader" id="loaderBox">⏳ VWAP, SuperTrend आणि Pivot डेटा तपासला जात आहे...</div>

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
        <div class="sig-title" id="signalTitle">🚀 तेजीचा ट्रेंड (BUY / CE झोन)</div>
        <div class="sig-conf" id="signalSub">अचूकता स्कोर: 85% | VWAP + SuperTrend + EMA</div>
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
          <div class="lvl-label">✅ टार्गेट १ (Pivot / 1.5x)</div>
          <div class="lvl-val c-t1" id="lvlT1">-</div>
        </div>
        <div class="lvl-box">
          <div class="lvl-label">🏆 टार्गेट २ (Pivot / 2.5x)</div>
          <div class="lvl-val c-t2" id="lvlT2">-</div>
        </div>
      </div>

      <!-- 6 INSTITUTIONAL INDICATORS GRID -->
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
        <div class="ind-box">
          <div class="ind-lbl">Pivot Point (PP)</div>
          <div class="ind-val" id="indPP" style="color:#c084fc;">-</div>
        </div>
      </div>

      <!-- PIVOT SUPPORT & RESISTANCE STRIP -->
      <div class="pivot-strip">
        <div class="piv-item">
          <div class="piv-lbl">S2 (मजबूत आधार)</div>
          <div class="piv-num" id="pivS2" style="color:#34d399;">-</div>
        </div>
        <div class="piv-item">
          <div class="piv-lbl">S1 (सपोर्ट १)</div>
          <div class="piv-num" id="pivS1" style="color:#6ee7b7;">-</div>
        </div>
        <div class="piv-item">
          <div class="piv-lbl">PP (मध्यबिंदू)</div>
          <div class="piv-num" id="pivPP" style="color:#c084fc;">-</div>
        </div>
        <div class="piv-item">
          <div class="piv-lbl">R1 (अडथळा १)</div>
          <div class="piv-num" id="pivR1" style="color:#fca5a5;">-</div>
        </div>
        <div class="piv-item">
          <div class="piv-lbl">R2 (मजबूत अडथळा)</div>
          <div class="piv-num" id="pivR2" style="color:#f87171;">-</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">🧠 संस्थात्मक मराठी विश्लेषण (VWAP + SuperTrend + Pivot)</div>
        <div class="explain-box" id="marathiExplanation"></div>
      </div>

      <div class="card">
        <div class="card-title" id="chartCardTitle">📊 लाईव्ह प्राईस, VWAP व SuperTrend चार्ट</div>
        <canvas id="priceChart" width="360" height="220"></canvas>
        <div class="chart-legend">
          <span style="color:#38bdf8;">━ प्राईस</span>
          <span style="color:#e879f9;">━ VWAP</span>
          <span style="color:#22c55e;">━ SuperTrend</span>
          <span style="color:#f59e0b;">━ 21 EMA</span>
        </div>
      </div>
    </div>
  </div>

  <!-- TAB 2: DEDICATED OPTION TRADE PLANNER (CE / PE) -->
  <div id="secOption" style="display:none;">
    <div class="card">
      <div class="card-title">🎯 माझा ऑप्शन ट्रेड (CE / PE प्लॅनर)</div>

      <label>१. कोणता इंडेक्स आहे?</label>
      <select id="optIndex" onchange="updateLotSize()">
        <option value="^NSEI|NIFTY|65">NIFTY 50 (लॉट साईज: 65)</option>
        <option value="^NSEBANK|BANK NIFTY|30">BANK NIFTY (लॉट साईज: 30)</option>
        <option value="^CNXFIN|FIN NIFTY|60">FIN NIFTY (लॉट साईज: 60)</option>
      </select>

      <label>२. ऑप्शन प्रकार (CE की PE?)</label>
      <div class="toggle-row">
        <div class="t-btn act-green" id="btnOptCE" onclick="setOptType('CE')">📈 CE (Call - वर जाणार)</div>
        <div class="t-btn" id="btnOptPE" onclick="setOptType('PE')">📉 PE (Put - खाली पडणार)</div>
      </div>

      <label>३. तुम्ही काय केले आहे? (Buy की Sell?)</label>
      <div class="toggle-row">
        <div class="t-btn act-blue" id="btnActionBuy" onclick="setOptAction('BUY')">🛒 BUY केले (खरेदी)</div>
        <div class="t-btn" id="btnActionSell" onclick="setOptAction('SELL')">🏷️ SELL केले (विक्री)</div>
      </div>

      <div class="row">
        <div>
          <label>४. स्ट्राईक प्राईस (Strike)</label>
          <input type="number" id="optStrike" value="25900" placeholder="उदा. 25900">
        </div>
        <div>
          <label>५. तुमची प्रीमियम किंमत (₹)</label>
          <input type="number" id="optPremium" value="195.85" step="0.05" placeholder="उदा. 195.85">
        </div>
      </div>

      <div class="row">
        <div>
          <label>६. किती लॉट (Lots) घेतले?</label>
          <input type="number" id="optLots" value="1" min="1">
        </div>
        <div>
          <label>७. एका लॉटमधील शेअर्स (Qty)</label>
          <input type="number" id="optLotSize" value="65">
        </div>
      </div>

      <button class="btn-analyze" onclick="analyzeOptionTrade()">🛡️ माझा ट्रेड तपासा (SL व नफा पहा)</button>
    </div>

    <div id="optResultBox" style="display:none;">
      <div class="signal-box sig-buy" id="optVerdictBanner">
        <div class="sig-title" id="optVerdictTitle">ट्रेड विश्लेषण तयार</div>
        <div class="sig-conf" id="optVerdictSub">VWAP, SuperTrend आणि तुमच्या पोझिशननुसार रिपोर्ट</div>
      </div>

      <div class="levels-grid">
        <div class="lvl-box">
          <div class="lvl-label">💰 एकूण गुंतवणूक (Qty × भाव)</div>
          <div class="lvl-val c-entry" id="optCapital">₹0</div>
          <div class="lvl-sub" style="color:#94a3b8;" id="optTotalQty">एकूण Qty: 65</div>
        </div>
        <div class="lvl-box">
          <div class="lvl-label">🛑 प्रीमियम Stop Loss (SL)</div>
          <div class="lvl-val c-sl" id="optSLPrice">₹0</div>
          <div class="lvl-sub c-sl" id="optMaxLoss">कमाल तोटा: -₹0</div>
        </div>
        <div class="lvl-box">
          <div class="lvl-label">✅ पहिले टार्गेट (Target 1)</div>
          <div class="lvl-val c-t1" id="optT1Price">₹0</div>
          <div class="lvl-sub c-t1" id="optT1Profit">नफा: +₹0</div>
        </div>
        <div class="lvl-box">
          <div class="lvl-label">🏆 दुसरे टार्गेट (Target 2)</div>
          <div class="lvl-val c-t2" id="optT2Price">₹0</div>
          <div class="lvl-sub c-t2" id="optT2Profit">नफा: +₹0</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">🛡️ सुरक्षितपणे पैसे कसे काढायचे? (मराठी गाईड)</div>
        <div class="explain-box" id="optMarathiGuide"></div>
      </div>
    </div>
  </div>

  <div class="disclaimer">
    ⚠️ <b>महत्त्वाची सूचना:</b> हा अ‍ॅप केवळ तांत्रिक विश्लेषण (Technical Analysis) आणि शिक्षणासाठी आहे. हा SEBI नोंदणीकृत सल्ला नाही. ट्रेड घेण्यापूर्वी स्वतःची जोखीम तपासा व स्टॉप लॉस नक्की लावा.
  </div>

  <script>
    var latestMarketData = {
      price: 25884.50, ema9: 25860, ema21: 25830,
      vwap: 25845, stVal: 25790, stDir: 1,
      pp: 25850, r1: 25940, r2: 26020, s1: 25760, s2: 25680,
      rsi: 56, atr: 48, sym: '^NSEI'
    };
    var currentOptType = 'CE';
    var currentOptAction = 'BUY';

    function switchTab(tab) {
      document.getElementById('secMarket').style.display = tab === 'market' ? 'block' : 'none';
      document.getElementById('secOption').style.display = tab === 'option' ? 'block' : 'none';
      document.getElementById('tabMarketBtn').classList.toggle('active', tab === 'market');
      document.getElementById('tabOptionBtn').classList.toggle('active', tab === 'option');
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
      for (var i = 1; i < data.length; i++) {
        ema.push(data[i] * k + ema[i - 1] * (1 - k));
      }
      return ema;
    }

    function calcRSI(closes, period) {
      if (closes.length <= period) return 54;
      var gains = 0, losses = 0;
      for (var i = closes.length - period; i < closes.length; i++) {
        var diff = closes[i] - closes[i - 1];
        if (diff >= 0) gains += diff;
        else losses -= diff;
      }
      if (losses === 0) return 100;
      var rs = (gains / period) / (losses / period);
      return 100 - (100 / (1 + rs));
    }

    function calcATR(highs, lows, closes, period) {
      var trs = [];
      for (var i = 1; i < closes.length; i++) {
        var tr = Math.max(
          highs[i] - lows[i],
          Math.abs(highs[i] - closes[i - 1]),
          Math.abs(lows[i] - closes[i - 1])
        );
        trs.push(tr);
      }
      var slice = trs.slice(-period);
      var sum = slice.reduce(function(a, b) { return a + b; }, 0);
      return sum / (slice.length || 1);
    }

    // 1. INSTITUTIONAL VWAP CALCULATION
    function calcVWAP(highs, lows, closes, volumes) {
      var cumPV = 0;
      var cumVol = 0;
      var vwapArr = [];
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

    // 2. INSTITUTIONAL SUPERTREND (10, 3) CALCULATION
    function calcSuperTrend(highs, lows, closes, period, mult) {
      var len = closes.length;
      var tr = [highs[0] - lows[0]];
      for (var i = 1; i < len; i++) {
        tr.push(Math.max(
          highs[i] - lows[i],
          Math.abs(highs[i] - closes[i - 1]),
          Math.abs(lows[i] - closes[i - 1])
        ));
      }
      var atr = [tr[0]];
      for (var i = 1; i < len; i++) {
        atr.push((atr[i - 1] * (period - 1) + tr[i]) / period);
      }

      var finalUpper = new Array(len).fill(0);
      var finalLower = new Array(len).fill(0);
      var st = new Array(len).fill(0);
      var dir = new Array(len).fill(1);

      for (var i = 0; i < len; i++) {
        var hl2 = (highs[i] + lows[i]) / 2;
        var basicUpper = hl2 + mult * atr[i];
        var basicLower = hl2 - mult * atr[i];

        if (i === 0) {
          finalUpper[i] = basicUpper;
          finalLower[i] = basicLower;
          st[i] = basicLower;
          dir[i] = 1;
        } else {
          finalUpper[i] = (basicUpper < finalUpper[i - 1] || closes[i - 1] > finalUpper[i - 1]) ? basicUpper : finalUpper[i - 1];
          finalLower[i] = (basicLower > finalLower[i - 1] || closes[i - 1] < finalLower[i - 1]) ? basicLower : finalLower[i - 1];

          if (dir[i - 1] === 1) {
            if (closes[i] < finalLower[i]) {
              dir[i] = -1;
              st[i] = finalUpper[i];
            } else {
              dir[i] = 1;
              st[i] = finalLower[i];
            }
          } else {
            if (closes[i] > finalUpper[i]) {
              dir[i] = 1;
              st[i] = finalLower[i];
            } else {
              dir[i] = -1;
              st[i] = finalUpper[i];
            }
          }
        }
      }
      return { values: st, directions: dir };
    }

    // 3. STANDARD PIVOT POINTS (SUPPORT & RESISTANCE)
    function calcPivotPoints(highs, lows, closes) {
      var lookback = Math.min(26, closes.length - 1);
      var sliceH = highs.slice(-lookback - 1, -1);
      var sliceL = lows.slice(-lookback - 1, -1);
      var H = sliceH.length ? Math.max.apply(null, sliceH) : highs[highs.length - 1];
      var L = sliceL.length ? Math.min.apply(null, sliceL) : lows[lows.length - 1];
      var C = closes[closes.length - 2] || closes[closes.length - 1];

      var pp = (H + L + C) / 3;
      var r1 = (2 * pp) - L;
      var s1 = (2 * pp) - H;
      var r2 = pp + (H - L);
      var s2 = pp - (H - L);
      return { pp: pp, r1: r1, r2: r2, s1: s1, s2: s2 };
    }

    function fetchWithTimeout(url, ms) {
      return new Promise(function(resolve, reject) {
        var timer = setTimeout(function() { reject(new Error('timeout')); }, ms);
        fetch(url).then(function(res) {
          clearTimeout(timer);
          resolve(res);
        }).catch(function(err) {
          clearTimeout(timer);
          reject(err);
        });
      });
    }

    async function fetchMarketJSON(yahooSym, interval, range) {
      var u1 = 'https://query1.finance.yahoo.com/v8/finance/chart/' + encodeURIComponent(yahooSym) + '?interval=' + interval + '&range=' + range;
      var u2 = 'https://query2.finance.yahoo.com/v8/finance/chart/' + encodeURIComponent(yahooSym) + '?interval=' + interval + '&range=' + range;
      var endpoints = [
        u1,
        u2,
        'https://api.allorigins.win/raw?url=' + encodeURIComponent(u1),
        'https://corsproxy.io/?' + encodeURIComponent(u1),
        'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(u1)
      ];
      for (var i = 0; i < endpoints.length; i++) {
        try {
          var res = await fetchWithTimeout(endpoints[i], 3500);
          if (res.ok) {
            var data = await res.json();
            if (data && data.chart && data.chart.result && data.chart.result[0]) {
              return { json: data, isLive: true };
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
      var w = canvas.width;
      var h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      var count = Math.min(closes.length, 45);
      var cSlice = closes.slice(-count);
      var vSlice = vwapArr.slice(-count);
      var stValSlice = stObj.values.slice(-count);
      var stDirSlice = stObj.directions.slice(-count);
      var e21Slice = ema21Arr.slice(-count);

      var allVals = cSlice.concat(vSlice, stValSlice, e21Slice);
      var minVal = Math.min.apply(null, allVals);
      var maxVal = Math.max.apply(null, allVals);
      var pad = (maxVal - minVal) * 0.14 || 10;
      minVal -= pad;
      maxVal += pad;

      function getY(val) {
        return h - ((val - minVal) / (maxVal - minVal)) * (h - 22) - 11;
      }

      // Grid lines
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (var g = 1; g <= 4; g++) {
        var gy = (h / 5) * g;
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Pivot R1, PP, S1 Dashed Lines
      function drawPivotLine(val, color, label) {
        if (val >= minVal && val <= maxVal) {
          var py = getY(val);
          ctx.save();
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(8, py);
          ctx.lineTo(w - 48, py);
          ctx.stroke();
          ctx.restore();
          ctx.fillStyle = color;
          ctx.font = 'bold 9px sans-serif';
          ctx.fillText(label, 10, py - 2);
        }
      }
      drawPivotLine(pivots.r1, '#f87171', 'R1');
      drawPivotLine(pivots.pp, '#c084fc', 'PP');
      drawPivotLine(pivots.s1, '#34d399', 'S1');

      function plotLine(arr, color, width) {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.beginPath();
        for (var i = 0; i < arr.length; i++) {
          var x = (i / (arr.length - 1)) * (w - 52) + 8;
          var y = getY(arr[i]);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 21 EMA & VWAP
      plotLine(e21Slice, '#f59e0b', 1.3);
      plotLine(vSlice, '#e879f9', 1.8);

      // SuperTrend colored segments
      for (var i = 1; i < stValSlice.length; i++) {
        var x1 = ((i - 1) / (stValSlice.length - 1)) * (w - 52) + 8;
        var y1 = getY(stValSlice[i - 1]);
        var x2 = (i / (stValSlice.length - 1)) * (w - 52) + 8;
        var y2 = getY(stValSlice[i]);
        ctx.strokeStyle = stDirSlice[i] === 1 ? '#22c55e' : '#ef4444';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // Close Price Line
      plotLine(cSlice, '#38bdf8', 2.4);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px sans-serif';
      ctx.fillText(maxVal.toFixed(0), w - 44, 14);
      ctx.fillText(((maxVal + minVal) / 2).toFixed(0), w - 44, h / 2);
      ctx.fillText(minVal.toFixed(0), w - 44, h - 6);
    }

    async function runAnalysis() {
      var symParts = document.getElementById('symbolSelect').value.split('|');
      var yahooSym = symParts[0];
      var displayName = symParts[1];
      var basePrice = parseFloat(symParts[3]) || 25884.50;

      var tfParts = document.getElementById('tfSelect').value.split('|');
      var interval = tfParts[0];
      var range = tfParts[1];

      var loader = document.getElementById('loaderBox');
      var resSec = document.getElementById('resultSection');
      loader.style.display = 'block';
      resSec.style.display = 'none';

      var closes = [], highs = [], lows = [], volumes = [], prevClose = basePrice, isLive = false;
      var fetched = await fetchMarketJSON(yahooSym, interval, range);

      if (fetched && fetched.json) {
        try {
          var result = fetched.json.chart.result[0];
          var q = result.indicators.quote[0];
          for (var i = 0; i < q.close.length; i++) {
            if (q.close[i] !== null && q.high[i] !== null && q.low[i] !== null) {
              closes.push(q.close[i]);
              highs.push(q.high[i]);
              lows.push(q.low[i]);
              volumes.push(q.volume ? (q.volume[i] || 0) : 0);
            }
          }
          prevClose = result.meta.chartPreviousClose || closes[0];
          isLive = closes.length > 10;
        } catch (e) { isLive = false; }
      }

      if (!isLive || closes.length < 15) {
        var fb = buildFallbackSeries(basePrice);
        closes = fb.closes; highs = fb.highs; lows = fb.lows; volumes = fb.volumes; prevClose = fb.prevClose;
        isLive = false;
      }

      var lastPrice = closes[closes.length - 1];
      var ema9Arr = calcEMA(closes, 9);
      var ema21Arr = calcEMA(closes, 21);
      var ema9 = ema9Arr[ema9Arr.length - 1];
      var ema21 = ema21Arr[ema21Arr.length - 1];
      var rsi = calcRSI(closes, 14);
      var atr = calcATR(highs, lows, closes, 14);

      // Calculate Institutional Indicators
      var vwapArr = calcVWAP(highs, lows, closes, volumes);
      var vwap = vwapArr[vwapArr.length - 1];

      var stObj = calcSuperTrend(highs, lows, closes, 10, 3);
      var stVal = stObj.values[stObj.values.length - 1];
      var stDir = stObj.directions[stObj.directions.length - 1];

      var pivots = calcPivotPoints(highs, lows, closes);

      latestMarketData = {
        price: lastPrice, ema9: ema9, ema21: ema21,
        vwap: vwap, stVal: stVal, stDir: stDir,
        pp: pivots.pp, r1: pivots.r1, r2: pivots.r2, s1: pivots.s1, s2: pivots.s2,
        rsi: rsi, atr: atr, sym: yahooSym
      };

      var chg = lastPrice - prevClose;
      var chgPct = ((chg / prevClose) * 100).toFixed(2);
      var marketOpen = isIndianMarketOpen();

      document.getElementById('resName').innerText = displayName;
      document.getElementById('resTime').innerText = (isLive ? '🟢 लाईव्ह डेटा' : '🟡 ऑफलाईन/सिम्युलेटेड') + (marketOpen ? ' • बाजार चालू' : ' • बाजार बंद');
      document.getElementById('resPrice').innerText = '₹' + lastPrice.toFixed(2);
      var chgEl = document.getElementById('resChange');
      chgEl.innerText = (chg >= 0 ? '+' : '') + chg.toFixed(2) + ' (' + chgPct + '%)';
      chgEl.style.color = chg >= 0 ? '#34d399' : '#f87171';

      // Institutional Confluence Scoring (VWAP + SuperTrend + EMA + RSI)
      var bullScore = 0;
      var bearScore = 0;
      if (lastPrice > vwap) bullScore += 30; else bearScore += 30;
      if (stDir === 1) bullScore += 35; else bearScore += 35;
      if (ema9 > ema21) bullScore += 20; else bearScore += 20;
      if (rsi > 52 && rsi < 75) bullScore += 15;
      else if (rsi < 48 && rsi > 25) bearScore += 15;

      var banner = document.getElementById('signalBanner');
      var title = document.getElementById('signalTitle');
      var sub = document.getElementById('signalSub');
      var sl, t1, t2, expText = '';

      if (bullScore >= 65) {
        banner.className = 'signal-box sig-buy';
        title.innerText = '🚀 संस्थात्मक तेजी (STRONG BUY / CE)';
        sub.innerText = 'अचूकता स्कोर: ' + bullScore + '% | VWAP वर + SuperTrend BUY';
        // Smart SL using SuperTrend & Pivot S1
        var rawSL = Math.min(stVal, lastPrice - atr * 1.2);
        sl = Math.max(rawSL, lastPrice - atr * 2.2);
        // Smart Targets using Pivot R1/R2 or ATR
        t1 = (pivots.r1 > lastPrice + atr * 0.8) ? pivots.r1 : (lastPrice + atr * 1.8);
        t2 = (pivots.r2 > t1 + atr * 0.8) ? pivots.r2 : (lastPrice + atr * 3.0);

        expText = '<b>१. VWAP स्थिती (संस्थात्मक खरेदी):</b> किंमत VWAP (₹' + vwap.toFixed(1) + ') च्या <b>वर</b> ट्रेड करत आहे, याचा अर्थ मोठे खरेदीदार (Institutions) बाजारात सक्रिय आहेत.<br>' +
                  '<b>२. SuperTrend (10,3) सिग्नल:</b> सुपरट्रेंड सध्या <b>हिरवा (BUY)</b> असून ₹' + stVal.toFixed(1) + ' वर मजबूत डायनॅमिक सपोर्ट देत आहे.<br>' +
                  '<b>३. Pivot सपोर्ट व टार्गेट:</b> पुढचा मोठा अडथळा (Resistance R1) <b>₹' + pivots.r1.toFixed(1) + '</b> आणि R2 <b>₹' + pivots.r2.toFixed(1) + '</b> जवळ आहे. खालील आधार (S1) <b>₹' + pivots.s1.toFixed(1) + '</b> वर आहे.<br>' +
                  '<b>४. ट्रेड सल्ला:</b> VWAP किंवा SuperTrend जवळ पुलबॅक मिळाल्यास <b>CE (Call)</b> खरेदीचा विचार करा आणि ₹' + sl.toFixed(1) + ' चा कडक स्टॉप लॉस ठेवा.';
      } else if (bearScore >= 65) {
        banner.className = 'signal-box sig-sell';
        title.innerText = '🔻 संस्थात्मक मंदी (STRONG SELL / PE)';
        sub.innerText = 'अचूकता स्कोर: ' + bearScore + '% | VWAP खाली + SuperTrend SELL';
        var rawSL = Math.max(stVal, lastPrice + atr * 1.2);
        sl = Math.min(rawSL, lastPrice + atr * 2.2);
        t1 = (pivots.s1 < lastPrice - atr * 0.8) ? pivots.s1 : (lastPrice - atr * 1.8);
        t2 = (pivots.s2 < t1 - atr * 0.8) ? pivots.s2 : (lastPrice - atr * 3.0);

        expText = '<b>१. VWAP स्थिती (संस्थात्मक विक्री):</b> किंमत VWAP (₹' + vwap.toFixed(1) + ') च्या <b>खाली</b> घसरली आहे, म्हणजेच मोठे विक्रेते वरच्या भावात माल विकत आहेत.<br>' +
                  '<b>२. SuperTrend (10,3) सिग्नल:</b> सुपरट्रेंड सध्या <b>लाल (SELL)</b> असून ₹' + stVal.toFixed(1) + ' वर कडक अडथळा तयार करत आहे.<br>' +
                  '<b>३. Pivot सपोर्ट व टार्गेट:</b> खालचा पहिला आधार (Support S1) <b>₹' + pivots.s1.toFixed(1) + '</b> आणि S2 <b>₹' + pivots.s2.toFixed(1) + '</b> वर आहे. वरचा अडथळा (R1) <b>₹' + pivots.r1.toFixed(1) + '</b> वर आहे.<br>' +
                  '<b>४. ट्रेड सल्ला:</b> किंमत VWAP च्या खाली असेपर्यंत <b>PE (Put)</b> मध्ये संधी शोधा आणि ₹' + sl.toFixed(1) + ' चा स्टॉप लॉस पाळा.';
      } else {
        banner.className = 'signal-box sig-wait';
        title.innerText = '⚠️ साईडवेज / कन्फर्मेशनची वाट पहा';
        sub.innerText = 'VWAP व SuperTrend विरुद्ध दिशेला | घाई करू नका';
        sl = lastPrice - atr * 1.5;
        t1 = pivots.r1;
        t2 = pivots.s1;

        expText = '<b>१. संमिश्र संकेत (No Trade Zone):</b> किंमत VWAP (₹' + vwap.toFixed(1) + ') आणि SuperTrend (₹' + stVal.toFixed(1) + ') च्या मध्ये अडकली आहे.<br>' +
                  '<b>२. Pivot रेंज:</b> बाजार सध्या Pivot Point <b>₹' + pivots.pp.toFixed(1) + '</b> जवळ फिरत आहे. वर <b>R1 (₹' + pivots.r1.toFixed(1) + ')</b> तुटल्यावरच तेजी आणि खाली <b>S1 (₹' + pivots.s1.toFixed(1) + ')</b> तुटल्यावरच मंदी येईल.<br>' +
                  '<b>३. ऑप्शन बायर्ससाठी इशारा:</b> अशा साईडवेज मार्केटमध्ये प्रीमियम वेगाने कमी होतो (Theta Decay), त्यामुळे दोन्ही इंडिकेटर्स एकाच दिशेला येईपर्यंत थांबा.';
      }

      document.getElementById('lvlEntry').innerText = '₹' + lastPrice.toFixed(1);
      document.getElementById('lvlSL').innerText = '₹' + sl.toFixed(1);
      document.getElementById('lvlT1').innerText = '₹' + t1.toFixed(1);
      document.getElementById('lvlT2').innerText = '₹' + t2.toFixed(1);

      // Update Indicator Boxes
      var vwapEl = document.getElementById('indVwap');
      vwapEl.innerText = '₹' + vwap.toFixed(0) + (lastPrice >= vwap ? ' ▲' : ' ▼');
      vwapEl.style.color = lastPrice >= vwap ? '#34d399' : '#f87171';

      var stEl = document.getElementById('indST');
      stEl.innerText = (stDir === 1 ? 'BUY ₹' : 'SELL ₹') + stVal.toFixed(0);
      stEl.style.color = stDir === 1 ? '#34d399' : '#f87171';

      document.getElementById('indEma').innerText = ema9.toFixed(0) + ' / ' + ema21.toFixed(0);
      document.getElementById('indRsi').innerText = rsi.toFixed(1);
      document.getElementById('indAtr').innerText = atr.toFixed(1) + ' pts';
      document.getElementById('indPP').innerText = '₹' + pivots.pp.toFixed(0);

      // Update Pivot Strip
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

      // Institutional Trend Check using VWAP + SuperTrend
      var isBullish = (latestMarketData.price > latestMarketData.vwap) && (latestMarketData.stDir === 1);
      var isBearish = (latestMarketData.price < latestMarketData.vwap) && (latestMarketData.stDir === -1);

      var isTradeAligned = false;
      if (currentOptAction === 'BUY') {
        isTradeAligned = (currentOptType === 'CE' && isBullish) || (currentOptType === 'PE' && isBearish);
      } else {
        isTradeAligned = (currentOptType === 'PE' && isBullish) || (currentOptType === 'CE' && isBearish);
      }

      var slPrice, t1Price, t2Price, maxLoss, t1Profit, t2Profit;
      if (currentOptAction === 'BUY') {
        var slPts = Math.max(12, prem * 0.22);
        slPrice = Math.max(5, prem - slPts);
        t1Price = prem + slPts * 1.5;
        t2Price = prem + slPts * 2.5;
        maxLoss = (prem - slPrice) * totalQty;
        t1Profit = (t1Price - prem) * totalQty;
        t2Profit = (t2Price - prem) * totalQty;
      } else {
        var slPts = Math.max(15, prem * 0.25);
        slPrice = prem + slPts;
        t1Price = Math.max(5, prem - slPts * 1.4);
        t2Price = Math.max(2, prem - slPts * 2.2);
        maxLoss = (slPrice - prem) * totalQty;
        t1Profit = (prem - t1Price) * totalQty;
        t2Profit = (prem - t2Price) * totalQty;
      }

      var vBanner = document.getElementById('optVerdictBanner');
      var vTitle = document.getElementById('optVerdictTitle');
      var vSub = document.getElementById('optVerdictSub');

      if (isTradeAligned) {
        vBanner.className = 'signal-box sig-buy';
        vTitle.innerText = '✅ पोझिशन सुरक्षित (VWAP + SuperTrend सोबत)';
        vSub.innerText = idxName + ' ' + strike + ' ' + currentOptType + ' (' + currentOptAction + ') संस्थात्मक ट्रेंडनुसार योग्य आहे';
      } else {
        vBanner.className = 'signal-box sig-sell';
        vTitle.innerText = '⚠️ सावधान! पोझिशन ट्रेंडच्या विरुद्ध आहे';
        vSub.innerText = 'VWAP (₹' + latestMarketData.vwap.toFixed(0) + ') व SuperTrend विरुद्ध दिशेला आहेत — कडक SL पाळा';
      }

      document.getElementById('optCapital').innerText = '₹' + totalCap.toFixed(0);
      document.getElementById('optTotalQty').innerText = 'एकूण Qty: ' + totalQty + ' (' + lots + ' लॉट)';
      document.getElementById('optSLPrice').innerText = '₹' + slPrice.toFixed(2);
      document.getElementById('optMaxLoss').innerText = 'कमाल तोटा: -₹' + maxLoss.toFixed(0);
      document.getElementById('optT1Price').innerText = '₹' + t1Price.toFixed(2);
      document.getElementById('optT1Profit').innerText = 'नफा: +₹' + t1Profit.toFixed(0);
      document.getElementById('optT2Price').innerText = '₹' + t2Price.toFixed(2);
      document.getElementById('optT2Profit').innerText = 'नफा: +₹' + t2Profit.toFixed(0);

      var guideHtml = '<b>१. संस्थात्मक लेव्हल चेक:</b> स्पॉट प्राईस <b>₹' + latestMarketData.price.toFixed(1) + '</b> असून VWAP <b>₹' + latestMarketData.vwap.toFixed(1) + '</b> आणि SuperTrend <b>₹' + latestMarketData.stVal.toFixed(1) + '</b> वर आहे.<br>' +
                      '<b>२. Pivot लक्ष:</b> स्पॉट चार्टवर वरचा अडथळा <b>R1 (₹' + latestMarketData.r1.toFixed(0) + ')</b> आणि खालचा आधार <b>S1 (₹' + latestMarketData.s1.toFixed(0) + ')</b> या लेव्हलजवळ आल्यास ऑप्शनमध्ये प्रॉफिट बुक करा.<br>' +
                      '<b>३. स्टॉप लॉस नियम:</b> तुमच्या ₹' + prem.toFixed(2) + ' प्रीमियमसाठी <b>₹' + slPrice.toFixed(2) + '</b> हा सिस्टीम SL नक्की लावा, जेणेकरून नुकसान ₹' + maxLoss.toFixed(0) + ' च्या पुढे जाणार नाही.';

      document.getElementById('optMarathiGuide').innerHTML = guideHtml;
      document.getElementById('optResultBox').style.display = 'block';
    }

    window.onload = function() {
      runAnalysis();
    };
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
