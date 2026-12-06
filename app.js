// 실제 국내 주식 데이터 (2026-11-12 ~ 2026-12-04, 17거래일)
// 출처: 국내_주식_데이터_분석_20261204.pdf

const STOCK_DATA = {
  samsung: {
    id: 'samsung',
    name: '삼성전자',
    code: '005930',
    color: '#38A3F1',
    firstClose: 208000,
    lastClose: 188800,
    returnPct: -9.23,
    avgVolume: 17713497,
    volatility: 77.0,
    rows: [
      { date: '2026-11-12', open: 208500, high: 214000, low: 206000, close: 208000, volume: 19721557 },
      { date: '2026-11-13', open: 214000, high: 216000, low: 205000, close: 206000, volume: 12829515 },
      { date: '2026-11-16', open: 206500, high: 208000, low: 195000, close: 196800, volume: 16163286 },
      { date: '2026-11-17', open: 191400, high: 195900, low: 190100, close: 190300, volume: 16773338 },
      { date: '2026-11-18', open: 196900, high: 199950, low: 188800, close: 194700, volume: 17692254 },
      { date: '2026-11-19', open: 196000, high: 196900, low: 189800, close: 196900, volume: 12836690 },
      { date: '2026-11-20', open: 188100, high: 189300, low: 181400, close: 183100, volume: 17713847 },
      { date: '2026-11-23', open: 177600, high: 179600, low: 171500, close: 177500, volume: 19587800 },
      { date: '2026-11-24', open: 193200, high: 193700, low: 187500, close: 189400, volume: 17079045 },
      { date: '2026-11-25', open: 178500, high: 179900, low: 170000, close: 170700, volume: 22046619 },
      { date: '2026-11-26', open: 172900, high: 176700, low: 170700, close: 171300, volume: 13966982 },
      { date: '2026-11-27', open: 171200, high: 179900, low: 169000, close: 179100, volume: 14441255 },
      { date: '2026-11-30', open: 182500, high: 191700, low: 181200, close: 191700, volume: 24506445 },
      { date: '2026-12-01', open: 194100, high: 198700, low: 189200, close: 193200, volume: 17916945 },
      { date: '2026-12-02', open: 197300, high: 202500, low: 193100, close: 195500, volume: 16838236 },
      { date: '2026-12-03', open: 195500, high: 202000, low: 194500, close: 201000, volume: 14065306 },
      { date: '2026-12-04', open: 207500, high: 210500, low: 188400, close: 188800, volume: 26950339 }
    ]
  },
  hynix: {
    id: 'hynix',
    name: 'SK하이닉스',
    code: '000660',
    color: '#F03E2F',
    firstClose: 1254000,
    lastClose: 1253000,
    returnPct: -0.08,
    avgVolume: 4021109,
    volatility: 95.2,
    rows: [
      { date: '2026-11-12', open: 1280000, high: 1310000, low: 1245000, close: 1254000, volume: 4238276 },
      { date: '2026-11-13', open: 1292000, high: 1317000, low: 1201000, close: 1216000, volume: 3215511 },
      { date: '2026-11-16', open: 1216000, high: 1222000, low: 1113000, close: 1120000, volume: 4189272 },
      { date: '2026-11-17', open: 1098000, high: 1150000, low: 1092000, close: 1098000, volume: 3736935 },
      { date: '2026-11-18', open: 1154000, high: 1173000, low: 1108000, close: 1144000, volume: 3547671 },
      { date: '2026-11-19', open: 1154000, high: 1186000, low: 1115000, close: 1183000, volume: 2730075 },
      { date: '2026-11-20', open: 1117000, high: 1124000, low: 1096000, close: 1113000, volume: 3310840 },
      { date: '2026-11-23', open: 1079000, high: 1099000, low: 1044000, close: 1085000, volume: 3955250 },
      { date: '2026-11-24', open: 1212000, high: 1212000, low: 1158000, close: 1158000, volume: 3611127 },
      { date: '2026-11-25', open: 1094000, high: 1097000, low: 1027000, close: 1030000, volume: 3862104 },
      { date: '2026-11-26', open: 1053000, high: 1098000, low: 1041000, close: 1053000, volume: 3529393 },
      { date: '2026-11-27', open: 1040000, high: 1110000, low: 1022000, close: 1110000, volume: 3034278 },
      { date: '2026-11-30', open: 1165000, high: 1237000, low: 1153000, close: 1237000, volume: 7200230 },
      { date: '2026-12-01', open: 1275000, high: 1329000, low: 1236000, close: 1260000, volume: 5099314 },
      { date: '2026-12-02', open: 1304000, high: 1332000, low: 1275000, close: 1291000, volume: 3753826 },
      { date: '2026-12-03', open: 1286000, high: 1364000, low: 1279000, close: 1337000, volume: 3551085 },
      { date: '2026-12-04', open: 1387000, high: 1431000, low: 1245000, close: 1253000, volume: 5793666 }
    ]
  },
  hyundai: {
    id: 'hyundai',
    name: '현대자동차',
    code: '005380',
    color: '#129E6B',
    firstClose: 266500,
    lastClose: 269500,
    returnPct: 1.13,
    avgVolume: 489120,
    volatility: 65.5,
    rows: [
      { date: '2026-11-12', open: 272000, high: 273000, low: 264000, close: 266500, volume: 658751 },
      { date: '2026-11-13', open: 269000, high: 279000, low: 268000, close: 269500, volume: 505173 },
      { date: '2026-11-16', open: 270000, high: 274000, low: 264000, close: 265500, volume: 321955 },
      { date: '2026-11-17', open: 262000, high: 262500, low: 257500, close: 259000, volume: 306536 },
      { date: '2026-11-18', open: 260000, high: 271500, low: 252000, close: 267000, volume: 442345 },
      { date: '2026-11-19', open: 268500, high: 271500, low: 258500, close: 267500, volume: 363033 },
      { date: '2026-11-20', open: 258500, high: 263000, low: 252500, close: 255000, volume: 329978 },
      { date: '2026-11-23', open: 246000, high: 250500, low: 240500, close: 247500, volume: 354468 },
      { date: '2026-11-24', open: 252500, high: 279000, low: 252500, close: 275000, volume: 717148 },
      { date: '2026-11-25', open: 266000, high: 274500, low: 265500, close: 269500, volume: 412722 },
      { date: '2026-11-26', open: 270500, high: 275500, low: 258000, close: 259000, volume: 369341 },
      { date: '2026-11-27', open: 260000, high: 271000, low: 259500, close: 269000, volume: 387943 },
      { date: '2026-11-30', open: 273500, high: 282500, low: 273500, close: 282000, volume: 731904 },
      { date: '2026-12-01', open: 279500, high: 283500, low: 277000, close: 280000, volume: 492724 },
      { date: '2026-12-02', open: 281000, high: 284000, low: 269000, close: 273500, volume: 577083 },
      { date: '2026-12-03', open: 273000, high: 282500, low: 271500, close: 280000, volume: 463994 },
      { date: '2026-12-04', open: 292500, high: 296000, low: 267000, close: 269500, volume: 879948 }
    ]
  }
};

const STOCK_KEYS = ['samsung', 'hynix', 'hyundai'];

// Precompute 5-day MA and daily % change
STOCK_KEYS.forEach((key) => {
  const rows = STOCK_DATA[key].rows;
  rows.forEach((row, idx) => {
    row.indexed = (row.close / rows[0].close) * 100;
    row.dailyPct = idx === 0 ? 0 : ((row.close - rows[idx - 1].close) / rows[idx - 1].close) * 100;
    if (idx >= 4) {
      const sum5 = rows.slice(idx - 4, idx + 1).reduce((acc, r) => acc + r.close, 0);
      row.ma5 = sum5 / 5;
    } else {
      row.ma5 = null;
    }
  });
});

// Format helpers
const fmtKRW = (n) => Math.round(n).toLocaleString('ko-KR') + '원';
const fmtNum = (n) => Math.round(n).toLocaleString('ko-KR');
const fmtPct = (n) => (n > 0 ? `+${n.toFixed(2)}%` : `${n.toFixed(2)}%`);
const shortDate = (d) => d.slice(5); // MM-DD

// State
const state = {
  visibleSeries: { samsung: true, hynix: true, hyundai: true },
  compMode: 'indexed', // 'indexed' | 'dailyPct'
  activeTab: 'samsung',
  sortCol: 'date',
  sortDir: 'desc'
};

// 1. Render KPI Cards
function renderKpiCards() {
  const container = document.getElementById('kpi-grid');
  container.innerHTML = STOCK_KEYS.map((key) => {
    const s = STOCK_DATA[key];
    const retClass = s.returnPct > 0 ? 'up' : s.returnPct < 0 ? 'down' : 'flat';
    return `
      <article class="kpi-card" data-stock="${s.id}" title="클릭하여 ${s.name} 상세 분석으로 이동">
        <div class="kpi-card-top">
          <div class="stock-name-group">
            <span class="stock-dot" style="background-color: ${s.color};"></span>
            <h3 class="stock-name">${s.name}</h3>
          </div>
          <span class="stock-code tabular">${s.code}</span>
        </div>
        <div class="kpi-return tabular ${retClass}">${fmtPct(s.returnPct)}</div>
        <div class="kpi-price-flow tabular">${fmtKRW(s.firstClose)} → <strong>${fmtKRW(s.lastClose)}</strong></div>
        <div class="kpi-stats">
          <div>
            <div class="kpi-stat-label">평균 거래량</div>
            <div class="kpi-stat-val tabular">${fmtNum(s.avgVolume)}주</div>
          </div>
          <div>
            <div class="kpi-stat-label">연환산 변동성*</div>
            <div class="kpi-stat-val tabular">${s.volatility.toFixed(1)}%</div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  container.querySelectorAll('.kpi-card').forEach((card) => {
    card.addEventListener('click', () => {
      const stockId = card.getAttribute('data-stock');
      setActiveTab(stockId);
      document.getElementById('detail-section').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

// 2. Render Multi-Stock Comparison SVG Chart
function renderComparisonChart() {
  const svg = document.getElementById('comp-chart-svg');
  const tooltip = document.getElementById('comp-tooltip');
  const wrap = document.getElementById('comp-chart-wrap');

  const W = 920;
  const H = 360;
  const pad = { top: 24, right: 28, bottom: 48, left: 62 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const dates = STOCK_DATA.samsung.rows.map((r) => r.date);
  const activeKeys = STOCK_KEYS.filter((k) => state.visibleSeries[k]);

  let minVal = state.compMode === 'indexed' ? 80 : -12;
  let maxVal = state.compMode === 'indexed' ? 110 : 12;

  if (activeKeys.length > 0) {
    const vals = [];
    activeKeys.forEach((k) => {
      STOCK_DATA[k].rows.forEach((r) => {
        vals.push(state.compMode === 'indexed' ? r.indexed : r.dailyPct);
      });
    });
    const rawMin = Math.min(...vals);
    const rawMax = Math.max(...vals);
    const margin = Math.max((rawMax - rawMin) * 0.12, 2);
    minVal = Math.floor(rawMin - margin);
    maxVal = Math.ceil(rawMax + margin);
  }

  const xAt = (i) => pad.left + (i / (dates.length - 1)) * plotW;
  const yAt = (v) => pad.top + ((maxVal - v) / (maxVal - minVal || 1)) * plotH;

  let html = '';

  // Grid & Y-axis ticks
  const yTicks = 5;
  for (let t = 0; t <= yTicks; t++) {
    const val = minVal + ((maxVal - minVal) * t) / yTicks;
    const y = yAt(val);
    html += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="#E5E7EB" stroke-width="1.5" />`;
    html += `<text x="${pad.left - 10}" y="${y + 4}" text-anchor="end" font-size="12" fill="#555555" class="tabular">${val.toFixed(0)}${state.compMode === 'dailyPct' ? '%' : ''}</text>`;
  }

  // Baseline (100 or 0%)
  const baseVal = state.compMode === 'indexed' ? 100 : 0;
  if (baseVal >= minVal && baseVal <= maxVal) {
    const by = yAt(baseVal);
    html += `<line x1="${pad.left}" y1="${by}" x2="${W - pad.right}" y2="${by}" stroke="#111111" stroke-width="1.5" stroke-dasharray="5 5" />`;
  }

  // X-axis labels
  dates.forEach((d, i) => {
    const x = xAt(i);
    if (i % 2 === 0 || i === dates.length - 1) {
      html += `<text x="${x}" y="${H - 16}" text-anchor="middle" font-size="11" fill="#555555" class="tabular">${shortDate(d)}</text>`;
    }
  });

  // Outer Frame
  html += `<rect x="${pad.left}" y="${pad.top}" width="${plotW}" height="${plotH}" fill="none" stroke="#111111" stroke-width="2" />`;

  // Series lines & dots
  activeKeys.forEach((k) => {
    const s = STOCK_DATA[k];
    const pts = s.rows.map((r, i) => {
      const val = state.compMode === 'indexed' ? r.indexed : r.dailyPct;
      return `${xAt(i)},${yAt(val)}`;
    });
    html += `<polyline fill="none" stroke="${s.color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" points="${pts.join(' ')}" />`;
    s.rows.forEach((r, i) => {
      const val = state.compMode === 'indexed' ? r.indexed : r.dailyPct;
      html += `<circle cx="${xAt(i)}" cy="${yAt(val)}" r="4.5" fill="${s.color}" stroke="#111111" stroke-width="1.5" />`;
    });
  });

  // Crosshair & interactive hover columns
  html += `<line id="comp-crosshair" x1="0" y1="${pad.top}" x2="0" y2="${H - pad.bottom}" stroke="#111111" stroke-width="1.5" stroke-dasharray="3 3" visibility="hidden" />`;

  const colW = plotW / (dates.length - 1);
  dates.forEach((d, i) => {
    const cx = xAt(i);
    html += `<rect class="hover-col" data-idx="${i}" x="${cx - colW / 2}" y="${pad.top}" width="${colW}" height="${plotH}" fill="transparent" style="cursor:crosshair;" />`;
  });

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = html;

  const crosshair = svg.querySelector('#comp-crosshair');
  svg.querySelectorAll('.hover-col').forEach((rect) => {
    rect.addEventListener('mouseenter', () => {
      const idx = Number(rect.getAttribute('data-idx'));
      const cx = xAt(idx);
      crosshair.setAttribute('x1', cx);
      crosshair.setAttribute('x2', cx);
      crosshair.setAttribute('visibility', 'visible');

      const lines = activeKeys.map((k) => {
        const s = STOCK_DATA[k];
        const r = s.rows[idx];
        const metric = state.compMode === 'indexed'
          ? `${r.indexed.toFixed(2)} (${fmtKRW(r.close)})`
          : `${fmtPct(r.dailyPct)} (${fmtKRW(r.close)})`;
        return `<div style="display:flex;align-items:center;gap:6px;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${s.color};"></span><span>${s.name}: <strong>${metric}</strong></span></div>`;
      }).join('');

      tooltip.innerHTML = `<div style="margin-bottom:4px;border-bottom:1px solid #444;padding-bottom:3px;">${dates[idx]}</div>${lines || '표시할 종목 없음'}`;
      tooltip.classList.add('visible');

      const wrapRect = wrap.getBoundingClientRect();
      const leftPct = cx / W;
      const tipX = leftPct > 0.68 ? leftPct * wrapRect.width - 210 : leftPct * wrapRect.width + 14;
      tooltip.style.left = `${Math.max(8, tipX)}px`;
      tooltip.style.top = `18px`;
    });

    rect.addEventListener('mouseleave', () => {
      crosshair.setAttribute('visibility', 'hidden');
      tooltip.classList.remove('visible');
    });
  });
}

// 3. Render Individual Stock Detail Chart (Close + 5-Day MA + Volume)
function renderDetailChart(stockKey) {
  const s = STOCK_DATA[stockKey];
  const rows = s.rows;
  const svg = document.getElementById('detail-chart-svg');
  const tooltip = document.getElementById('detail-tooltip');
  const wrap = document.getElementById('detail-chart-wrap');

  const W = 920;
  const H = 380;
  const pad = { top: 24, right: 28, bottom: 38, left: 78 };
  const priceH = 225;
  const volTop = pad.top + priceH + 22;
  const volH = 65;
  const plotW = W - pad.left - pad.right;

  const prices = rows.flatMap((r) => [r.close, r.ma5].filter((v) => v !== null));
  const minP = Math.floor(Math.min(...prices) * 0.97);
  const maxP = Math.ceil(Math.max(...prices) * 1.03);
  const maxVol = Math.max(...rows.map((r) => r.volume));

  const xAt = (i) => pad.left + (i / (rows.length - 1)) * plotW;
  const yPrice = (v) => pad.top + ((maxP - v) / (maxP - minP || 1)) * priceH;
  const yVol = (v) => volTop + volH - (v / (maxVol || 1)) * volH;

  let html = '';

  // Price Grid
  for (let t = 0; t <= 4; t++) {
    const val = minP + ((maxP - minP) * t) / 4;
    const y = yPrice(val);
    html += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="#E5E7EB" stroke-width="1.5" />`;
    html += `<text x="${pad.left - 10}" y="${y + 4}" text-anchor="end" font-size="11" fill="#555555" class="tabular">${fmtNum(val)}</text>`;
  }

  // Price Frame
  html += `<rect x="${pad.left}" y="${pad.top}" width="${plotW}" height="${priceH}" fill="none" stroke="#111111" stroke-width="2" />`;

  // Close Line
  const closePts = rows.map((r, i) => `${xAt(i)},${yPrice(r.close)}`);
  html += `<polyline fill="none" stroke="${s.color}" stroke-width="3" stroke-linejoin="round" points="${closePts.join(' ')}" />`;

  // 5-Day MA Line
  const maPts = rows
    .map((r, i) => (r.ma5 !== null ? `${xAt(i)},${yPrice(r.ma5)}` : null))
    .filter(Boolean);
  if (maPts.length > 1) {
    html += `<polyline fill="none" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="6 4" points="${maPts.join(' ')}" />`;
  }

  // Close Dots
  rows.forEach((r, i) => {
    html += `<circle cx="${xAt(i)}" cy="${yPrice(r.close)}" r="4.5" fill="${s.color}" stroke="#111111" stroke-width="1.5" />`;
  });

  // Volume Bars
  const barW = Math.min(26, (plotW / rows.length) * 0.58);
  html += `<rect x="${pad.left}" y="${volTop}" width="${plotW}" height="${volH}" fill="#F8FAFC" stroke="#111111" stroke-width="1.5" />`;
  rows.forEach((r, i) => {
    const x = xAt(i) - barW / 2;
    const y = yVol(r.volume);
    const h = volTop + volH - y;
    const fill = r.dailyPct >= 0 ? '#F03E2F' : '#38A3F1';
    html += `<rect x="${x}" y="${y}" width="${barW}" height="${Math.max(2, h)}" fill="${fill}" stroke="#111111" stroke-width="1" />`;
  });
  html += `<text x="${pad.left - 10}" y="${volTop + 12}" text-anchor="end" font-size="11" fill="#555555">거래량</text>`;

  // X-axis Dates
  rows.forEach((r, i) => {
    if (i % 2 === 0 || i === rows.length - 1) {
      html += `<text x="${xAt(i)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#555555" class="tabular">${shortDate(r.date)}</text>`;
    }
  });

  // Legend
  html += `
    <g transform="translate(${pad.left + 12}, ${pad.top + 14})">
      <rect x="-6" y="-10" width="215" height="24" rx="6" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" />
      <circle cx="6" cy="2" r="4" fill="${s.color}" stroke="#111111" stroke-width="1" />
      <text x="15" y="6" font-size="12" fill="#111111">종가</text>
      <line x1="56" y1="2" x2="78" y2="2" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="4 3" />
      <text x="84" y="6" font-size="12" fill="#111111">5일 이동평균</text>
    </g>
  `;

  // Hover Columns
  const colW = plotW / (rows.length - 1);
  rows.forEach((r, i) => {
    const cx = xAt(i);
    html += `<rect class="detail-hover-col" data-idx="${i}" x="${cx - colW / 2}" y="${pad.top}" width="${colW}" height="${priceH + volH + 22}" fill="transparent" style="cursor:crosshair;" />`;
  });

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = html;

  svg.querySelectorAll('.detail-hover-col').forEach((rect) => {
    rect.addEventListener('mouseenter', () => {
      const idx = Number(rect.getAttribute('data-idx'));
      const r = rows[idx];
      const cx = xAt(idx);
      tooltip.innerHTML = `
        <div style="border-bottom:1px solid #444;padding-bottom:3px;margin-bottom:4px;">${r.date} (${s.name})</div>
        <div>종가: <strong>${fmtKRW(r.close)}</strong> (${fmtPct(r.dailyPct)})</div>
        <div>5일 평균: <strong>${r.ma5 ? fmtKRW(r.ma5) : '-'}</strong></div>
        <div>시가 / 고가 / 저가: ${fmtNum(r.open)} / ${fmtNum(r.high)} / ${fmtNum(r.low)}</div>
        <div>거래량: <strong>${fmtNum(r.volume)}주</strong></div>
      `;
      tooltip.classList.add('visible');

      const wrapRect = wrap.getBoundingClientRect();
      const leftPct = cx / W;
      const tipX = leftPct > 0.65 ? leftPct * wrapRect.width - 235 : leftPct * wrapRect.width + 14;
      tooltip.style.left = `${Math.max(8, tipX)}px`;
      tooltip.style.top = `16px`;
    });

    rect.addEventListener('mouseleave', () => {
      tooltip.classList.remove('visible');
    });
  });
}

// 4. Render Detail Summary Strip & Table
function renderDetailSection() {
  const key = state.activeTab;
  const s = STOCK_DATA[key];
  const rows = s.rows;

  const maxHigh = Math.max(...rows.map((r) => r.high));
  const minLow = Math.min(...rows.map((r) => r.low));
  const maxVolRow = rows.reduce((a, b) => (b.volume > a.volume ? b : a), rows[0]);

  document.getElementById('detail-summary-strip').innerHTML = `
    <div class="mini-stat">
      <div class="mini-stat-label">첫날 종가 (11-12)</div>
      <div class="mini-stat-val tabular">${fmtKRW(s.firstClose)}</div>
    </div>
    <div class="mini-stat">
      <div class="mini-stat-label">마지막 종가 (12-04)</div>
      <div class="mini-stat-val tabular">${fmtKRW(s.lastClose)}</div>
    </div>
    <div class="mini-stat">
      <div class="mini-stat-label">기간 최고가</div>
      <div class="mini-stat-val tabular chg-up">${fmtKRW(maxHigh)}</div>
    </div>
    <div class="mini-stat">
      <div class="mini-stat-label">기간 최저가</div>
      <div class="mini-stat-val tabular chg-down">${fmtKRW(minLow)}</div>
    </div>
    <div class="mini-stat">
      <div class="mini-stat-label">최대 거래량 (${shortDate(maxVolRow.date)})</div>
      <div class="mini-stat-val tabular">${fmtNum(maxVolRow.volume)}주</div>
    </div>
  `;

  renderDetailChart(key);
  renderDetailTable(key);
}

function renderDetailTable(key) {
  const rows = [...STOCK_DATA[key].rows];
  const col = state.sortCol;
  const dir = state.sortDir === 'asc' ? 1 : -1;

  rows.sort((a, b) => {
    if (col === 'date') return a.date.localeCompare(b.date) * dir;
    return (a[col] - b[col]) * dir;
  });

  const tbody = document.getElementById('detail-table-body');
  tbody.innerHTML = rows.map((r) => {
    const chgClass = r.dailyPct > 0 ? 'chg-up' : r.dailyPct < 0 ? 'chg-down' : '';
    return `
      <tr>
        <td class="tabular">${r.date}</td>
        <td class="tabular">${fmtNum(r.open)}</td>
        <td class="tabular">${fmtNum(r.high)}</td>
        <td class="tabular">${fmtNum(r.low)}</td>
        <td class="tabular"><strong>${fmtNum(r.close)}</strong></td>
        <td class="tabular ${chgClass}">${r.date === '2026-11-12' ? '-' : fmtPct(r.dailyPct)}</td>
        <td class="tabular">${fmtNum(r.volume)}</td>
      </tr>
    `;
  }).join('');
}

function setActiveTab(stockId) {
  state.activeTab = stockId;
  document.querySelectorAll('.tab-btn[data-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === stockId);
  });
  renderDetailSection();
}

// 5. Interactive Simulator
function initSimulator() {
  const stockSel = document.getElementById('sim-stock');
  const startSel = document.getElementById('sim-start');
  const endSel = document.getElementById('sim-end');
  const amountInp = document.getElementById('sim-amount');

  const dates = STOCK_DATA.samsung.rows.map((r) => r.date);
  startSel.innerHTML = dates.map((d, i) => `<option value="${i}">${d}</option>`).join('');
  endSel.innerHTML = dates.map((d, i) => `<option value="${i}">${d}</option>`).join('');
  startSel.value = '0';
  endSel.value = String(dates.length - 1);

  function updateSim() {
    const stockKey = stockSel.value;
    let sIdx = Number(startSel.value);
    let eIdx = Number(endSel.value);
    if (eIdx < sIdx) {
      eIdx = sIdx;
      endSel.value = String(eIdx);
    }

    const amount = Math.max(0, Number(amountInp.value) || 0);
    const rows = STOCK_DATA[stockKey].rows;
    const startPrice = rows[sIdx].close;
    const endPrice = rows[eIdx].close;
    const retPct = ((endPrice - startPrice) / startPrice) * 100;
    const finalVal = amount * (endPrice / startPrice);
    const profit = finalVal - amount;

    const retEl = document.getElementById('sim-res-return');
    const profitEl = document.getElementById('sim-res-profit');
    const finalEl = document.getElementById('sim-res-final');

    retEl.textContent = fmtPct(retPct);
    retEl.className = `sim-metric-val tabular ${retPct > 0 ? 'up' : retPct < 0 ? 'down' : ''}`;

    profitEl.textContent = (profit > 0 ? '+' : '') + fmtKRW(profit);
    profitEl.className = `sim-metric-val tabular ${profit > 0 ? 'up' : profit < 0 ? 'down' : ''}`;

    finalEl.textContent = fmtKRW(finalVal);
  }

  [stockSel, startSel, endSel, amountInp].forEach((el) => el.addEventListener('input', updateSim));
  document.querySelectorAll('.preset-amt').forEach((btn) => {
    btn.addEventListener('click', () => {
      amountInp.value = btn.getAttribute('data-amt');
      updateSim();
    });
  });

  updateSim();
}

// 6. Video Player Quick Controls
function initVideoControls() {
  const video = document.getElementById('shorts-video');
  const playBtn = document.getElementById('vid-play-btn');
  const muteBtn = document.getElementById('vid-mute-btn');
  const restartBtn = document.getElementById('vid-restart-btn');

  playBtn.addEventListener('click', () => {
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  });

  video.addEventListener('play', () => {
    playBtn.textContent = '일시정지';
  });

  video.addEventListener('pause', () => {
    playBtn.textContent = '재생하기';
  });

  muteBtn.addEventListener('click', () => {
    video.muted = !video.muted;
    muteBtn.textContent = video.muted ? '음소거 해제' : '음소거';
  });

  restartBtn.addEventListener('click', () => {
    video.currentTime = 0;
    video.play();
  });
}

// 7. Wire Event Listeners & Init
document.addEventListener('DOMContentLoaded', () => {
  renderKpiCards();
  renderComparisonChart();
  renderDetailSection();
  initSimulator();
  initVideoControls();

  // Comparison series toggles
  document.querySelectorAll('.toggle-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const k = chip.getAttribute('data-series');
      state.visibleSeries[k] = !state.visibleSeries[k];
      chip.classList.toggle('inactive', !state.visibleSeries[k]);
      renderComparisonChart();
    });
  });

  // Comparison mode switch
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.compMode = btn.getAttribute('data-mode');
      document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderComparisonChart();
    });
  });

  // Detail tabs
  document.querySelectorAll('.tab-btn[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveTab(btn.getAttribute('data-tab'));
    });
  });

  // Table sorting
  document.querySelectorAll('thead th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const col = th.getAttribute('data-sort');
      if (state.sortCol === col) {
        state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortCol = col;
        state.sortDir = 'desc';
      }
      renderDetailTable(state.activeTab);
    });
  });

  // Embedded Tools Launcher (Analyzer & Quiz)
  const toolFiles = {
    analyzer: './국내_주식_데이터_분석기.html',
    quiz: './국내_주식_데이터_퀴즈.html'
  };
  const toolIframe = document.getElementById('tool-iframe');
  const toolNewtabLink = document.getElementById('tool-newtab-link');
  const toolReloadBtn = document.getElementById('tool-reload-btn');

  document.querySelectorAll('.tool-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-tool');
      const targetSrc = toolFiles[key];
      document.querySelectorAll('.tool-tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      toolIframe.src = targetSrc;
      toolNewtabLink.href = targetSrc;
    });
  });

  toolReloadBtn.addEventListener('click', () => {
    toolIframe.src = toolIframe.src;
  });
});
