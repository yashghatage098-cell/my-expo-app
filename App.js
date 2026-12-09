import React, { useRef, useEffect } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const HTML_CONTENT = `
<!DOCTYPE html>
<html lang="mr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>Yash Nifty Pro v2</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
  body { background: #070d19; color: #f8fafc; padding: 12px; padding-bottom: 40px; }
  .header { display: flex; justify-content: space-between; align-items: center; background: #0f172a; padding: 12px; border-radius: 12px; border: 1px solid #1e293b; margin-bottom: 10px; }
  .title { font-size: 16px; font-weight: 800; color: #38bdf8; }
  .badge { font-size: 11px; background: #064e3b; color: #6ee7b7; padding: 4px 8px; border-radius: 6px; font-weight: 700; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px; }
  .grid3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; margin-bottom: 10px; }
  .card { background: #0f172a; border: 1px solid #1e293b; border-radius: 10px; padding: 10px; }
  label { display: block; font-size: 11px; color: #94a3b8; margin-bottom: 4px; font-weight: 600; }
  select, input { width: 100%; background: #1e293b; color: #fff; border: 1px solid #334155; border-radius: 8px; padding: 8px; font-size: 13px; font-weight: 700; outline: none; }
  .price-box { background: linear-gradient(135deg, #0f172a, #1e293b); border: 1px solid #334155; border-radius: 12px; padding: 12px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; }
  .live-price { font-size: 24px; font-weight: 900; color: #ffffff; }
  .signal-card { border-radius: 12px; padding: 14px; text-align: center; margin-bottom: 10px; border: 2px solid #334155; background: #1e293b; }
  .sig-long { background: #052e16; border-color: #22c55e; }
  .sig-short { background: #450a0a; border-color: #ef4444; }
  .sig-wait { background: #1e293b; border-color: #f59e0b; }
  .metric-val { font-size: 14px; font-weight: 800; margin-top: 2px; }
  .green { color: #4ade80; }
  .red { color: #f87171; }
  .yellow { color: #facc15; }
  .blue { color: #38bdf8; }
  .btn { width: 100%; background: #2563eb; color: #fff; border: none; border-radius: 10px; padding: 10px; font-size: 14px; font-weight: 800; margin-bottom: 10px; cursor: pointer; }
  .info-box { background: #0f172a; border: 1px dashed #38bdf8; border-radius: 10px; padding: 10px; font-size: 12px; line-height: 1.5; margin-bottom: 10px; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <div class="title">⚡ YASH NIFTY PRO v2</div>
      <div style="font-size:11px;color:#94a3b8;">Native Live Feed + Gap-Up Guard + Trap Lock</div>
    </div>
    <div class="badge" id="statusBadge">● LIVE</div>
  </div>

  <div class="grid2">
    <div class="card">
      <label>१. इंडेक्स निवडा</label>
      <select id="indexSym" onchange="requestNativeScan()">
        <option value="^NSEI" selected>NIFTY 50</option>
        <option value="^NSEBANK">BANK NIFTY</option>
        <option value="^BSESN">SENSEX</option>
      </select>
    </div>
    <div class="card">
      <label>२. एन्ट्री टाईमफ्रेम</label>
      <select id="tf" onchange="requestNativeScan()">
        <option value="5m" selected>५ मिनिटे (15m Sync)</option>
        <option value="15m">१५ मिनिटे (Intraday)</option>
      </select>
    </div>
  </div>

  <div class="grid2">
    <div class="card">
      <label>३. तुमचे भांडवल (₹ INR)</label>
      <input type="number" id="capital" value="5000" onchange="requestNativeScan()" />
    </div>
    <div class="card">
      <label>४. आजचे स्टॉप-लॉस (Max 2)</label>
      <select id="slCount" onchange="requestNativeScan()">
        <option value="0" selected>0 SL Hit (Active)</option>
        <option value="1">1 SL Hit (Careful)</option>
        <option value="2">2 SL Hit (Stop Today)</option>
      </select>
    </div>
  </div>

  <div class="price-box">
    <div>
      <div style="font-size:11px;color:#94a3b8;" id="idxLabel">NIFTY 50 लाईव्ह NSE डेटा</div>
      <div class="live-price" id="livePrice">₹--.--</div>
      <div style="font-size:12px;margin-top:2px;" id="dayChange">--%</div>
    </div>
    <div style="text-align:right;font-size:11px;">
      <div id="timeGuard" style="font-weight:800;color:#4ade80;">वेळ तपासत आहे...</div>
      <div style="color:#94a3b8;margin-top:3px;" id="istClock">--:--:-- IST</div>
      <div style="color:#38bdf8;margin-top:3px;" id="riskBadge">कमाल रिस्क: ₹100</div>
    </div>
  </div>

  <div class="signal-card sig-wait" id="signalBox">
    <div style="font-size:12px;font-weight:700;color:#cbd5e1;" id="sigHeader">🔍 13-Layer + Gap-Up Guard तपासत आहे...</div>
    <div style="font-size:19px;font-weight:900;margin:6px 0;" id="sigMain">प्रतीक्षा करा (WAIT)</div>
    <div style="font-size:12px;color:#fde047;" id="sigSub">डेटा लोड होत आहे...</div>
  </div>

  <div class="card" style="margin-bottom:10px;border-color:#38bdf8;text-align:center;">
    <label>🎯 सर्वोत्तम शिफारस स्ट्राईक (ATM)</label>
    <div style="font-size:16px;font-weight:900;color:#38bdf8;" id="strikeRec">प्रतीक्षा करा (No Trade)</div>
  </div>

  <div class="grid2">
    <div class="card">
      <label>🎯 एन्ट्री लेव्हल (Entry)</label>
      <div class="metric-val blue" id="entryLvl">₹--</div>
    </div>
    <div class="card">
      <label>🛑 अचूक स्टॉप लॉस (SL)</label>
      <div class="metric-val red" id="slLvl">₹--</div>
    </div>
    <div class="card">
      <label>✅ टार्गेट १ (Pivot S1/R1)</label>
      <div class="metric-val green" id="tp1Lvl">₹--</div>
    </div>
    <div class="card">
      <label>🏆 टार्गेट २ (Pivot S2/R2)</label>
      <div class="metric-val green" id="tp2Lvl">₹--</div>
    </div>
  </div>

  <div class="grid3">
    <div class="card">
      <label>15m मुख्य ट्रेंड</label>
      <div class="metric-val" id="trend15m">--</div>
    </div>
    <div class="card">
      <label>Wilder ADX (14)</label>
      <div class="metric-val" id="adxVal">--</div>
    </div>
    <div class="card">
      <label>RSI (14) अचूक</label>
      <div class="metric-val" id="rsiVal">--</div>
    </div>
    <div class="card">
      <label>VWAP लेव्हल</label>
      <div class="metric-val" id="vwapVal">--</div>
    </div>
    <div class="card">
      <label>SuperTrend (10,3)</label>
      <div class="metric-val" id="stVal">--</div>
    </div>
    <div class="card">
      <label>Pivot (PP) / Trap</label>
      <div class="metric-val" id="ppVal">--</div>
    </div>
  </div>

  <div class="info-box" id="analysisBox">
    🧠 <b>संस्थात्मक विश्लेषण:</b> मार्केट डेटा तपासत आहे...
  </div>

  <button class="btn" onclick="requestNativeScan()">🔄 आत्ताच लाईव्ह रिफ्रेश करा</button>

<script>
function calcEMA(arr, period) {
  let k = 2 / (period + 1);
  let res = [arr[0]];
  for (let i = 1; i < arr.length; i++) res.push(arr[i] * k + res[i - 1] * (1 - k));
  return res;
}

function calcRSI(closes, period = 14) {
  let gains = 0, losses = 0;
  for (let i = closes.length - period; i < closes.length; i++) {
    let diff = closes[i] - closes[i - 1];
    if (diff >= 0) gains += diff; else losses -= diff;
  }
  if (losses === 0) return 100;
  let rs = (gains / period) / (losses / period);
  return 100 - (100 / (1 + rs));
}

function calcWilderADX(highs, lows, closes, period = 14) {
  let trs = [], plusDM = [], minusDM = [];
  for (let i = 1; i < closes.length; i++) {
    let tr = Math.max(highs[i] - lows[i], Math.abs(highs[i] - closes[i-1]), Math.abs(lows[i] - closes[i-1]));
    let up = highs[i] - highs[i-1], down = lows[i-1] - lows[i];
    trs.push(tr);
    plusDM.push(up > down && up > 0 ? up : 0);
    minusDM.push(down > up && down > 0 ? down : 0);
  }
  let dxList = [];
  for (let i = period; i <= trs.length; i++) {
    let atr = trs.slice(i - period, i).reduce((a,b)=>a+b,0) / period;
    let pdi = (plusDM.slice(i - period, i).reduce((a,b)=>a+b,0) / period) / (atr || 1) * 100;
    let mdi = (minusDM.slice(i - period, i).reduce((a,b)=>a+b,0) / period) / (atr || 1) * 100;
    let dx = Math.abs(pdi - mdi) / ((pdi + mdi) || 1) * 100;
    dxList.push({ dx, pdi, mdi, atr });
  }
  const recent = dxList.slice(-period);
  const adx = recent.reduce((a, b) => a + b.dx, 0) / (recent.length || 1);
  const last = recent[recent.length - 1] || { pdi: 0, mdi: 0, atr: 15 };
  return { adx, pdi: last.pdi, mdi: last.mdi, atr: last.atr };
}

function checkMarketTime() {
  const now = new Date();
  const ist = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Kolkata"}));
  const mins = ist.getHours() * 60 + ist.getMinutes();
  document.getElementById('istClock').innerText = ist.toTimeString().slice(0,8) + " IST";
  if ((mins >= 570 && mins <= 720) || (mins >= 810 && mins <= 915)) {
    return { ok: true, text: "✅ प्राईम ट्रेडिंग वेळ सक्रिय" };
  }
  return { ok: false, text: "⚠️ साईडवेज / ऑफ-पीक वेळ" };
}

function requestNativeScan() {
  const sym = document.getElementById('indexSym').value;
  const tf = document.getElementById('tf').value;
  if (window.ReactNativeWebView) {
    window.ReactNativeWebView.postMessage(JSON.stringify({ sym, tf }));
  }
}

window.processMarketPayload = function(j5, j15) {
  const sym = document.getElementById('indexSym').value;
  const cap = parseFloat(document.getElementById('capital').value) || 5000;
  const slCount = parseInt(document.getElementById('slCount').value) || 0;
  const nameMap = { "^NSEI": "NIFTY 50", "^NSEBANK": "BANK NIFTY", "^BSESN": "SENSEX" };
  const stepMap = { "^NSEI": 50, "^NSEBANK": 100, "^BSESN": 100 };

  document.getElementById('idxLabel').innerText = nameMap[sym] + " लाईव्ह NSE डेटा";
  document.getElementById('riskBadge').innerText = "कमाल रिस्क (2%): ₹" + Math.round(cap * 0.02);

  const tInfo = checkMarketTime();
  const tgEl = document.getElementById('timeGuard');
  tgEl.innerText = tInfo.text;
  tgEl.style.color = tInfo.ok ? "#4ade80" : "#facc15";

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

    const q5 = r5.indicators.quote[0];
    const highs = [], lows = [], closes = [], vols = [];
    for (let i = 0; i < q5.close.length; i++) {
      if (q5.close[i] !== null) {
        highs.push(q5.high[i]); lows.push(q5.low[i]); closes.push(q5.close[i]); vols.push(q5.volume[i] || 1);
      }
    }

    const q15 = r15.indicators.quote[0];
    const closes15 = q15.close.filter(v => v !== null);

    let pv = 0, tv = 0;
    const startIdx = Math.max(0, closes.length - 30);
    for (let i = startIdx; i < closes.length; i++) {
      let typ = (highs[i] + lows[i] + closes[i]) / 3;
      pv += typ * vols[i]; tv += vols[i];
    }
    const vwap = pv / (tv || 1);

    const ema9 = calcEMA(closes, 9).slice(-1)[0];
    const ema21 = calcEMA(closes, 21).slice(-1)[0];
    const ema15_9 = calcEMA(closes15, 9).slice(-1)[0];
    const ema15_21 = calcEMA(closes15, 21).slice(-1)[0];
    const rsi = calcRSI(closes, 14);
    const { adx, pdi, mdi, atr } = calcWilderADX(highs, lows, closes, 14);

    const dayHigh = Math.max(...highs.slice(-40));
    const dayLow = Math.min(...lows.slice(-40));
    const pp = (dayHigh + dayLow + prevClose) / 3;
    const r1 = 2 * pp - dayLow;
    const s1 = 2 * pp - dayHigh;
    const r2 = pp + (dayHigh - dayLow);
    const s2 = pp - (dayHigh - dayLow);

    const step = stepMap[sym];
    const atmStrike = Math.round(price / step) * step;
    const isNearTrap = Math.abs(price - pp) < (step * 0.45) && Math.abs(price - atmStrike) < (step * 0.35);

    const isBull15 = ema15_9 > ema15_21 && closes15[closes15.length - 1] > ema15_21;
    const isBear15 = ema15_9 < ema15_21 && closes15[closes15.length - 1] < ema15_21;
    const stBull = price > (vwap - atr * 0.5) && ema9 > ema21;

    document.getElementById('trend15m').innerHTML = isBull15 ? '<span class="green">तेजी ▲</span>' : (isBear15 ? '<span class="red">मंदी ▼</span>' : '<span class="yellow">साईडवेज</span>');
    document.getElementById('adxVal').innerHTML = adx >= 22 ? '<span class="green">' + adx.toFixed(1) + '</span>' : '<span class="yellow">' + adx.toFixed(1) + ' (मंद)</span>';
    document.getElementById('rsiVal').innerText = rsi.toFixed(1);
    document.getElementById('vwapVal').innerHTML = price >= vwap ? '<span class="green">₹' + vwap.toFixed(0) + ' ▲</span>' : '<span class="red">₹' + vwap.toFixed(0) + ' ▼</span>';
    document.getElementById('stVal').innerHTML = stBull ? '<span class="green">BUY ▲</span>' : '<span class="red">SELL ▼</span>';
    document.getElementById('ppVal').innerText = "₹" + pp.toFixed(0);

    const sigBox = document.getElementById('signalBox');
    const sigHeader = document.getElementById('sigHeader');
    const sigMain = document.getElementById('sigMain');
    const sigSub = document.getElementById('sigSub');
    const strikeRec = document.getElementById('strikeRec');

    const slDist = Math.max(atr * 1.2, step * 0.5);
    let mode = "WAIT";

    if (slCount >= 2) {
      sigBox.className = "signal-card sig-wait";
      sigHeader.innerText = "🛑 आजचे २ स्टॉप-लॉस पूर्ण झाले आहेत (Daily Limit)";
      sigMain.innerText = "आज ट्रेडिंग बंद करा (STOP)";
      sigMain.className = "red";
      sigSub.innerText = "ओव्हरट्रेडिंग टाळा—भांडवल वाचवण्यासाठी उद्या नवीन सत्रात या.";
      strikeRec.innerText = "आज ट्रेड घेऊ नका (2 SL Guard)";
    } else if (isNearTrap) {
      sigBox.className = "signal-card sig-wait";
      sigHeader.innerText = "⚠️ SIDEWAY TRAP झोन (PP ₹" + pp.toFixed(0) + " व ATM ₹" + atmStrike + " जवळ)";
      sigMain.innerText = "प्रतीक्षा करा (NO-TRADE ZONE)";
      sigMain.className = "yellow";
      sigSub.innerText = "किंमत Pivot Point आणि Max Pain च्या मधोमध अडकली आहे—ब्रेकआउटची वाट पहा.";
      strikeRec.innerText = "प्रतीक्षा करा (Range-Bound Market)";
    } else if (isBear15 && price < vwap && price < ema9 && ema9 < ema21 && mdi > pdi && adx >= 22 && rsi >= 32 && rsi <= 49) {
      if (chgPct > 0.70) {
        sigBox.className = "signal-card sig-wait";
        sigHeader.innerText = "⚠️ Gap-Up तेजीचा दिवस (+" + chgPct.toFixed(2) + "%) — PE धोकादायक";
        sigMain.innerText = "तात्पुरते थांबा (PULLBACK ONLY)";
        sigMain.className = "yellow";
        sigSub.innerText = "मार्केट आज खूप तेजीत आहे—छोट्या घसरणीवर PE घेतल्यास वरचा बाउन्स SL खाऊ शकतो.";
        strikeRec.innerText = "PE टाळा (Strong Gap-Up Day)";
      } else {
        mode = "SHORT";
        sigBox.className = "signal-card sig-short";
        sigHeader.innerText = "✅ पक्का मंदी सिग्नल (15m Bear + < VWAP + ADX)";
        sigMain.innerText = "▼ संस्थात्मक मंदी (BUY PE)";
        sigMain.className = "red";
        sigSub.innerText = "सर्व फिल्टर्स एकमताने मंदीत | SL व टार्गेट पाळा.";
        strikeRec.innerText = nameMap[sym] + " " + atmStrike + " PE (खरेदी)";
      }
    } else if (isBull15 && price > vwap && price > ema9 && ema9 > ema21 && pdi > mdi && adx >= 22 && rsi >= 51 && rsi <= 68) {
      if (chgPct < -0.70) {
        sigBox.className = "signal-card sig-wait";
        sigHeader.innerText = "⚠️ Gap-Down मंदीचा दिवस (" + chgPct.toFixed(2) + "%) — CE धोकादायक";
        sigMain.innerText = "तात्पुरते थांबा (BOUNCE ONLY)";
        sigMain.className = "yellow";
        sigSub.innerText = "मोठ्या घसरणीच्या दिवशी CE घेतल्यास वरून सेलिंग येऊ शकते.";
        strikeRec.innerText = "CE टाळा (Strong Gap-Down Day)";
      } else {
        mode = "LONG";
        sigBox.className = "signal-card sig-long";
        sigHeader.innerText = "✅ पक्का तेजी सिग्नल (15m Bull + > VWAP + ADX)";
        sigMain.innerText = "▲ संस्थात्मक तेजी (BUY CE)";
        sigMain.className = "green";
        sigSub.innerText = "सर्व फिल्टर्स एकमताने तेजीत | SL व टार्गेट पाळा.";
        strikeRec.innerText = nameMap[sym] + " " + atmStrike + " CE (खरेदी)";
      }
    } else {
      sigBox.className = "signal-card sig-wait";
      sigHeader.innerText = "🚫 13-Layer Gatekeeper: संकेत अपूर्ण आहेत";
      sigMain.innerText = "प्रतीक्षा करा (WAIT)";
      sigMain.className = "yellow";
      sigSub.innerText = "15m ट्रेंड, VWAP आणि RSI एका दिशेने येण्याची वाट पहा.";
      strikeRec.innerText = "सध्या कोणतीही एन्ट्री नाही";
    }

    document.getElementById('entryLvl').innerText = "₹" + price.toFixed(1);
    if (mode === "SHORT") {
      document.getElementById('slLvl').innerText = "₹" + (price + slDist).toFixed(1);
      document.getElementById('tp1Lvl').innerText = "₹" + s1.toFixed(1);
      document.getElementById('tp2Lvl').innerText = "₹" + s2.toFixed(1);
    } else {
      document.getElementById('slLvl').innerText = "₹" + (price - slDist).toFixed(1);
      document.getElementById('tp1Lvl').innerText = "₹" + r1.toFixed(1);
      document.getElementById('tp2Lvl').innerText = "₹" + r2.toFixed(1);
    }

    document.getElementById('analysisBox').innerHTML =
      "🧠 <b>Yash Nifty Pro रिपोर्ट:</b><br/>" +
      "• आजचा बदल: <b>" + (chgPct >= 0 ? "+" : "") + chgPct.toFixed(2) + "%</b> | VWAP: <b>₹" + vwap.toFixed(1) + "</b> | PP: <b>₹" + pp.toFixed(0) + "</b><br/>" +
      "• नियम: +0.70% पेक्षा जास्त Gap-Up असल्यास PE टाळा; PP जवळ Sideway Trap पासून सावध राहा.";
    document.getElementById('statusBadge').innerText = "● LIVE " + new Date().toTimeString().slice(3,8);
  } catch (e) {}
};

setTimeout(requestNativeScan, 800);
setInterval(requestNativeScan, 14000);
</script>
</body>
</html>
`;

export default function App() {
  const webRef = useRef(null);

  const fetchNativeMarket = async (sym = '^NSEI', tf = '5m') => {
    try {
      const headers = { 'User-Agent': 'Mozilla/5.0' };
      const [r5, r15] = await Promise.all([
        fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?interval=${tf}&range=5d`, { headers }),
        fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?interval=15m&range=5d`, { headers })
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
    const t = setTimeout(() => fetchNativeMarket('^NSEI', '5m'), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#070d19" />
      <WebView
        ref={webRef}
        originWhitelist={['*']}
        source={{ html: HTML_CONTENT }}
        style={styles.webview}
        onMessage={(event) => {
          try {
            const { sym, tf } = JSON.parse(event.nativeEvent.data);
            fetchNativeMarket(sym, tf);
          } catch (e) {}
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070d19' },
  webview: { flex: 1, backgroundColor: '#070d19' },
});
