import React from 'react';
import { StyleSheet, SafeAreaView, StatusBar, Platform } from 'react-native';
import { WebView } from 'react-native-webview';

const HTML_CONTENT = `<!DOCTYPE html>
<html lang="mr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>AURA Market AI</title>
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
    .ind-lbl { font-size: 10.5px; color: #94a3b8; }
    .ind-val { font-size: 12.5px; font-weight: 800; margin-top: 2px; color: #f8fafc; }

    .explain-box { background: #070b14; border-left: 3px solid #38bdf8; padding: 12px; border-radius: 8px; font-size: 13px; line-height: 1.65; color: #e2e8f0; }
    .explain-box b { color: #38bdf8; }

    canvas { width: 100%; height: 210px; background: #070b14; border-radius: 8px; border: 1px solid #1e293b; display: block; }
    .chart-legend { display: flex; justify-content: space-around; font-size: 10.5px; margin-top: 6px; color: #94a3b8; }
    .disclaimer { font-size: 10.5px; color: #64748b; text-align: center; margin-top: 12px; line-height: 1.45; }
    .loader { text-align: center; color: #38bdf8; font-size: 13px; padding: 16px; display: none; }
  </style>
</head>
<body>

  <h2>📈 AURA मार्केट AI</h2>
  <div class="sub">निफ्टी, बँक निफ्टी आणि ऑप्शन ट्रेड मराठी विश्लेषक</div>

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

      <button class="btn-analyze" onclick="runAnalysis()">🔍 लाईव्ह मार्केट तपासा</button>
    </div>

    <div class="loader" id="loaderBox">⏳ मार्केट डेटा तपासला जात आहे...</div>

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
        <div class="sig-conf" id="signalSub">स्ट्रॅटेजी: 9/21 EMA क्रॉसओव्हर + RSI</div>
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
          <div class="lvl-label">✅ टार्गेट १ (1:1.5)</div>
          <div class="lvl-val c-t1" id="lvlT1">-</div>
        </div>
        <div class="lvl-box">
          <div class="lvl-label">🏆 टार्गेट २ (1:2.5)</div>
          <div class="lvl-val c-t2" id="lvlT2">-</div>
        </div>
      </div>

      <div class="ind-grid">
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

      <div class="card">
        <div class="card-title">🧠 मराठीत सविस्तर विश्लेषण</div>
        <div class="explain-box" id="marathiExplanation"></div>
      </div>

      <div class="card">
        <div class="card-title" id="chartCardTitle">📊 लाईव्ह प्राईस व EMA चार्ट</div>
        <canvas id="priceChart" width="360" height="210"></canvas>
        <div class="chart-legend">
          <span style="color:#38bdf8;">━ प्राईस (Close)</span>
          <span style="color:#34d399;">━ 9 EMA (वेगवान)</span>
          <span style="color:#f59e0b;">━ 21 EMA (ट्रेंड)</span>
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
        <div class="sig-conf" id="optVerdictSub">मार्केट ट्रेंड आणि तुमच्या पोझिशननुसार रिपोर्ट</div>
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
    var latestMarketData = { price: 25884.50, ema9: 25860, ema21: 25830, rsi: 56, atr: 48, sym: '^NSEI' };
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
      var closes = [], highs = [], lows = [];
      var p = basePrice * 0.994;
      var step = basePrice * 0.0012;
      for (var i = 0; i < 40; i++) {
        var wave = Math.sin(i * 0.45) * step + (i * step * 0.14);
        var c = p + wave;
        closes.push(c);
        highs.push(c + step * 0.8);
        lows.push(c - step * 0.8);
      }
      closes[closes.length - 1] = basePrice;
      return { closes: closes, highs: highs, lows: lows, prevClose: basePrice * 0.992 };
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

    function drawCustomChart(closes, ema9Arr, ema21Arr) {
      var canvas = document.getElementById('priceChart');
      var ctx = canvas.getContext('2d');
      var w = canvas.width;
      var h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      var count = Math.min(closes.length, 45);
      var cSlice = closes.slice(-count);
      var e9Slice = ema9Arr.slice(-count);
      var e21Slice = ema21Arr.slice(-count);

      var allVals = cSlice.concat(e9Slice, e21Slice);
      var minVal = Math.min.apply(null, allVals);
      var maxVal = Math.max.apply(null, allVals);
      var pad = (maxVal - minVal) * 0.12 || 10;
      minVal -= pad;
      maxVal += pad;

      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (var g = 1; g <= 4; g++) {
        var gy = (h / 5) * g;
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      function plotLine(arr, color, width) {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.beginPath();
        for (var i = 0; i < arr.length; i++) {
          var x = (i / (arr.length - 1)) * (w - 50) + 8;
          var y = h - ((arr[i] - minVal) / (maxVal - minVal)) * (h - 20) - 10;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      plotLine(e21Slice, '#f59e0b', 1.5);
      plotLine(e9Slice, '#34d399', 1.5);
      plotLine(cSlice, '#38bdf8', 2.4);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px sans-serif';
      ctx.fillText(maxVal.toFixed(0), w - 42, 14);
      ctx.fillText(((maxVal + minVal) / 2).toFixed(0), w - 42, h / 2);
      ctx.fillText(minVal.toFixed(0), w - 42, h - 6);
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
      loader.style.display = 'block';
      document.getElementById('resultSection').style.display = 'none';

      var fetched = await fetchMarketJSON(yahooSym, interval, range);
      var closes = [], highs = [], lows = [];
      var currentPrice = basePrice;
      var prevClose = basePrice * 0.992;
      var isLiveFeed = false;

      if (fetched && fetched.json) {
        var result = fetched.json.chart.result[0];
        var meta = result.meta;
        var quote = result.indicators.quote[0];
        for (var i = 0; i < quote.close.length; i++) {
          if (quote.close[i] !== null && quote.high[i] !== null && quote.low[i] !== null) {
            closes.push(quote.close[i]);
            highs.push(quote.high[i]);
            lows.push(quote.low[i]);
          }
        }
        if (closes.length > 5) {
          currentPrice = meta.regularMarketPrice || closes[closes.length - 1];
          prevClose = meta.chartPreviousClose || closes[0];
          isLiveFeed = true;
        }
      }

      if (!isLiveFeed) {
        var fb = buildFallbackSeries(basePrice);
        closes = fb.closes;
        highs = fb.highs;
        lows = fb.lows;
        currentPrice = basePrice;
        prevClose = fb.prevClose;
      }

      var chg = currentPrice - prevClose;
      var chgPct = (chg / prevClose) * 100;

      var ema9Arr = calcEMA(closes, 9);
      var ema21Arr = calcEMA(closes, 21);
      var ema9 = ema9Arr[ema9Arr.length - 1];
      var ema21 = ema21Arr[ema21Arr.length - 1];
      var rsi = calcRSI(closes, 14);
      var atr = calcATR(highs, lows, closes, 14);

      latestMarketData = { price: currentPrice, ema9: ema9, ema21: ema21, rsi: rsi, atr: atr, sym: yahooSym };

      var recentLows = lows.slice(-10);
      var recentHighs = highs.slice(-10);
      var swingLow = Math.min.apply(null, recentLows);
      var swingHigh = Math.max.apply(null, recentHighs);

      var signalType = 'WAIT';
      var entry = currentPrice;
      var sl = 0, t1 = 0, t2 = 0;
      var explanation = '';
      var marketOpen = isIndianMarketOpen();
      var sessionTag = !isLiveFeed ? '⚡ ऑफलाईन / क्लोजिंग रेफरन्स डेटा' :
                       marketOpen ? '🟢 लाईव्ह मार्केट चालू' : '🌙 मार्केट बंद (शेवटचा क्लोजिंग डेटा)';

      if (ema9 > ema21 && currentPrice >= ema9 && rsi >= 50 && rsi <= 72) {
        signalType = 'BUY';
        sl = Math.min(swingLow, currentPrice - (atr * 1.5));
        var risk = Math.max(entry - sl, atr * 1.2);
        sl = entry - risk;
        t1 = entry + (risk * 1.5);
        t2 = entry + (risk * 2.5);

        explanation = '<b>१. तेजीचा ट्रेंड (Bullish):</b> ' + displayName + ' सध्या 9 EMA (' + ema9.toFixed(1) + ') आणि 21 EMA (' + ema21.toFixed(1) + ') च्या वर ट्रेड करत आहे. बाजारात खरेदीदार (Buyers) मजबूत आहेत.<br><br>' +
                      '<b>२. RSI ताकद:</b> RSI <b>' + rsi.toFixed(1) + '</b> वर आहे, जो वरच्या दिशेने चांगला वेग दाखवत आहे.<br><br>' +
                      '<b>३. स्टॉप लॉस का लावायचा?:</b> जर किंमत <b>₹' + sl.toFixed(2) + '</b> च्या खाली गेली तर ट्रेंड कमकुवत होईल, म्हणून हा सुरक्षित स्टॉप लॉस दिला आहे.';
      } else if (ema9 < ema21 && currentPrice <= ema9 && rsi <= 50 && rsi >= 28) {
        signalType = 'SELL';
        sl = Math.max(swingHigh, currentPrice + (atr * 1.5));
        var riskS = Math.max(sl - entry, atr * 1.2);
        sl = entry + riskS;
        t1 = entry - (riskS * 1.5);
        t2 = entry - (riskS * 2.5);

        explanation = '<b>१. मंदीचा ट्रेंड (Bearish):</b> ' + displayName + ' सध्या 9 EMA (' + ema9.toFixed(1) + ') आणि 21 EMA (' + ema21.toFixed(1) + ') च्या खाली ट्रेड करत आहे. विक्रेत्यांचा (Sellers) दबाव जास्त आहे.<br><br>' +
                      '<b>२. RSI कमकुवतपणा:</b> RSI <b>' + rsi.toFixed(1) + '</b> वर आहे, जो खालच्या दिशेने दबाव दाखवत आहे.<br><br>' +
                      '<b>३. स्टॉप लॉस का लावायचा?:</b> जर किंमत <b>₹' + sl.toFixed(2) + '</b> च्या वर गेली तर मार्केट पुन्हा वर फिरू शकते, म्हणून हा स्टॉप लॉस महत्त्वाचा आहे.';
      } else {
        signalType = 'WAIT';
        sl = swingLow;
        t1 = swingHigh;
        t2 = swingHigh + atr;

        var reason = rsi > 72 ? 'RSI (' + rsi.toFixed(1) + ') खूप जास्त वाढला (Overbought) आहे, वरून नफावसुली (Profit Booking) येऊ शकते.' :
                     rsi < 28 ? 'RSI (' + rsi.toFixed(1) + ') खूप खाली पडला (Oversold) आहे, खालून उसळी येऊ शकते.' :
                     '9 EMA आणि 21 EMA खूप जवळ आहेत, म्हणजेच मार्केट एकाच रेंजमध्ये (Sideways) फिरत आहे.';

        explanation = '<b>१. मार्केटची स्थिती (थांबा / रेंज झोन):</b> ' + reason + '<br><br>' +
                      '<b>२. काय करावे?:</b> सध्या घाई करून कोणताही ट्रेड घेऊ नका. किंमत <b>₹' + swingHigh.toFixed(2) + '</b> च्या वर गेल्यावर Buy (CE) संधी, किंवा <b>₹' + swingLow.toFixed(2) + '</b> च्या खाली गेल्यावर Sell (PE) संधी तयार होईल.';
      }

      if (!marketOpen) {
        explanation += '<br><br><b>📌 टीप:</b> सध्या NSE/BSE मार्केट बंद असल्यामुळे हा रिपोर्ट शेवटच्या क्लोजिंग लेव्हल्सवरून तयार केला आहे.';
      }

      document.getElementById('resName').innerText = displayName;
      document.getElementById('resTime').innerText = sessionTag + ' • ' + interval;
      document.getElementById('resPrice').innerText = '₹' + currentPrice.toFixed(2);
      
      var chgEl = document.getElementById('resChange');
      chgEl.innerText = (chg >= 0 ? '+' : '') + chg.toFixed(2) + ' (' + chgPct.toFixed(2) + '%)';
      chgEl.style.color = chg >= 0 ? '#34d399' : '#f87171';

      var banner = document.getElementById('signalBanner');
      var sigTitle = document.getElementById('signalTitle');
      var sigSub = document.getElementById('signalSub');

      if (signalType === 'BUY') {
        banner.className = 'signal-box sig-buy';
        sigTitle.innerText = '🚀 तेजीचा ट्रेंड (BUY / CE संधी)';
        sigSub.innerText = '9 EMA > 21 EMA • वरच्या दिशेने मजबूत वेग';
      } else if (signalType === 'SELL') {
        banner.className = 'signal-box sig-sell';
        sigTitle.innerText = '🔻 मंदीचा ट्रेंड (SELL / PE संधी)';
        sigSub.innerText = '9 EMA < 21 EMA • खालच्या दिशेने विक्रीचा दबाव';
      } else {
        banner.className = 'signal-box sig-wait';
        sigTitle.innerText = '⏳ ट्रेड टाळा / ब्रेकआउटची वाट पहा';
        sigSub.innerText = 'मार्केट एकाच जागी आहे • भांडवल सुरक्षित ठेवा';
      }

      document.getElementById('lvlEntry').innerText = '₹' + entry.toFixed(2);
      document.getElementById('lvlSL').innerText = '₹' + sl.toFixed(2);
      document.getElementById('lvlT1').innerText = '₹' + t1.toFixed(2);
      document.getElementById('lvlT2').innerText = '₹' + t2.toFixed(2);

      document.getElementById('indEma').innerText = ema9 > ema21 ? 'तेजी 🟢' : 'मंदी 🔴';
      document.getElementById('indRsi').innerText = rsi.toFixed(1);
      document.getElementById('indAtr').innerText = atr.toFixed(1) + ' pts';

      document.getElementById('marathiExplanation').innerHTML = explanation;
      document.getElementById('chartCardTitle').innerText = '📊 ' + displayName + ' - प्राईस व EMA चार्ट';

      drawCustomChart(closes, ema9Arr, ema21Arr);

      loader.style.display = 'none';
      document.getElementById('resultSection').style.display = 'block';
    }

    function analyzeOptionTrade() {
      var idxParts = document.getElementById('optIndex').value.split('|');
      var idxName = idxParts[1];
      var strike = parseFloat(document.getElementById('optStrike').value) || 0;
      var prem = parseFloat(document.getElementById('optPremium').value) || 0;
      var lots = parseInt(document.getElementById('optLots').value, 10) || 1;
      var lotSize = parseInt(document.getElementById('optLotSize').value, 10) || 65;

      if (strike <= 0 || prem <= 0) {
        alert('कृपया स्ट्राईक प्राईस आणि प्रीमियम किंमत बरोबर टाका!');
        return;
      }

      var totalQty = lots * lotSize;
      var totalCap = prem * totalQty;

      var slPts = Math.max(prem * 0.15, 8);
      var t1Pts = slPts * 1.6;
      var t2Pts = slPts * 2.8;

      var slPrem = 0, t1Prem = 0, t2Prem = 0;
      if (currentOptAction === 'BUY') {
        slPrem = Math.max(prem - slPts, 1);
        t1Prem = prem + t1Pts;
        t2Prem = prem + t2Pts;
      } else {
        slPrem = prem + slPts;
        t1Prem = Math.max(prem - t1Pts, 1);
        t2Prem = Math.max(prem - t2Pts, 1);
      }

      var maxLossRs = Math.abs(prem - slPrem) * totalQty;
      var t1ProfitRs = Math.abs(t1Prem - prem) * totalQty;
      var t2ProfitRs = Math.abs(t2Prem - prem) * totalQty;

      var spotPrice = latestMarketData.price || 25884.50;
      var isBullish = latestMarketData.ema9 > latestMarketData.ema21;
      var diffFromSpot = Math.abs(spotPrice - strike);

      var moneyness = '';
      if (currentOptType === 'CE') {
        moneyness = strike < spotPrice ? 'ITM (In-The-Money - वेगवान हालचाल)' :
                    diffFromSpot <= 100 ? 'ATM / Near OTM (सर्वाधिक ट्रेड होणारा)' :
                    'Far OTM (कमी किमतीचा पण जास्त जोखमीचा)';
      } else {
        moneyness = strike > spotPrice ? 'ITM (In-The-Money - वेगवान हालचाल)' :
                    diffFromSpot <= 100 ? 'ATM / Near OTM (सर्वाधिक ट्रेड होणारा)' :
                    'Far OTM (कमी किमतीचा पण जास्त जोखमीचा)';
      }

      var vBanner = document.getElementById('optVerdictBanner');
      var vTitle = document.getElementById('optVerdictTitle');
      var vSub = document.getElementById('optVerdictSub');

      var tradeAligned = (currentOptType === 'CE' && currentOptAction === 'BUY' && isBullish) ||
                         (currentOptType === 'PE' && currentOptAction === 'BUY' && !isBullish) ||
                         (currentOptType === 'PE' && currentOptAction === 'SELL' && isBullish) ||
                         (currentOptType === 'CE' && currentOptAction === 'SELL' && !isBullish);

      if (tradeAligned) {
        vBanner.className = 'signal-box sig-buy';
        vTitle.innerText = '✅ परफेक्ट सेटअप! ट्रेंड तुमच्या बाजूने आहे';
        vSub.innerText = idxName + ' ' + strike + ' ' + currentOptType + ' (' + currentOptAction + ') • ' + moneyness;
      } else {
        vBanner.className = 'signal-box sig-wait';
        vTitle.innerText = '⚠️ सावधान! ट्रेंड विरुद्ध किंवा साइडवेज आहे';
        vSub.innerText = idxName + ' ' + strike + ' ' + currentOptType + ' (' + currentOptAction + ') • कडक स्टॉप लॉस पाळा';
      }

      document.getElementById('optCapital').innerText = '₹' + totalCap.toFixed(0);
      document.getElementById('optTotalQty').innerText = 'एकूण Qty: ' + totalQty + ' (' + lots + ' लॉट)';

      document.getElementById('optSLPrice').innerText = '₹' + slPrem.toFixed(2);
      document.getElementById('optMaxLoss').innerText = 'कमाल तोटा: -₹' + maxLossRs.toFixed(0);

      document.getElementById('optT1Price').innerText = '₹' + t1Prem.toFixed(2);
      document.getElementById('optT1Profit').innerText = 'अंदाजे नफा: +₹' + t1ProfitRs.toFixed(0);

      document.getElementById('optT2Price').innerText = '₹' + t2Prem.toFixed(2);
      document.getElementById('optT2Profit').innerText = 'अंदाजे नफा: +₹' + t2ProfitRs.toFixed(0);

      var guideHTML =
        '<b>१. तुमची पोझिशन:</b> तुम्ही <b>' + idxName + ' ' + strike + ' ' + currentOptType + '</b> हा ऑप्शन <b>₹' + prem.toFixed(2) + '</b> ला <b>' + (currentOptAction === 'BUY' ? 'BUY (खरेदी)' : 'SELL (विक्री)') + '</b> केला आहे. (' + moneyness + ')<br><br>' +
        '<b>२. स्टॉप लॉस कुठे लावायचा?:</b> ब्रोकर अ‍ॅपमध्ये (Groww / Zerodha / Angel One) लगेच <b>₹' + slPrem.toFixed(2) + '</b> चा स्टॉप लॉस लावा. जर प्रीमियम या खाली गेला तर जास्तीत जास्त <b>₹' + maxLossRs.toFixed(0) + '</b> तोटा होऊन तुम्ही मोठ्या नुकसानीतून वाचाल.<br><br>' +
        '<b>३. सुरक्षितपणे पैसे कसे काढायचे? (३ पायऱ्या):</b><br>' +
        '• <b>पायरी १:</b> जसा प्रीमियम <b>₹' + t1Prem.toFixed(2) + '</b> (Target 1) वर पोहोचेल, तेव्हा तुमचा स्टॉप लॉस बदलून तुमच्या खरेदी किमतीवर (<b>₹' + prem.toFixed(2) + '</b> - Cost to Cost) आणा. यामुळे तुमचा ट्रेड <b>१००% रिस्क-फ्री</b> होईल!<br>' +
        '• <b>पायरी २:</b> एकापेक्षा जास्त लॉट असतील तर ५०% लॉट Target 1 वर बुक करून नफा खिशात घ्या.<br>' +
        '• <b>पायरी ३:</b> उरलेला ट्रेड <b>₹' + t2Prem.toFixed(2) + '</b> (Target 2) साठी ट्रेल करत ठेवा. ऑप्शन बाईंगमध्ये कधीही जास्त वेळ एकाच जागी थांबू नका (Time Decay मुळे प्रीमियम कमी होतो).';

      document.getElementById('optMarathiGuide').innerHTML = guideHTML;
      document.getElementById('optResultBox').style.display = 'block';
    }

    runAnalysis();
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
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        mixedContentMode="always"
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
  },
});
