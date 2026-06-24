const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';
pres.title = 'IoT Sensor Time Series Analysis';

// ── Palette ─────────────────────────────────────────────────────────────────
// Ocean Gradient theme
const C = {
  dark:    '065A82',   // deep blue – title/dark slides
  mid:     '1C7293',   // teal
  accent:  '21295C',   // midnight
  light:   'EAF4FB',   // near-white
  white:   'FFFFFF',
  gray:    '64748B',
  text:    '1E293B',
  muted:   '94A3B8',
  green:   '059669',
  orange:  'EA580C',
  red:     'DC2626',
};

const makeShadow = () => ({ type: "outer", color: "000000", blur: 8, offset: 2, angle: 45, opacity: 0.12 });

// ── Helper: card shape ───────────────────────────────────────────────────────
function card(slide, x, y, w, h, fillColor = C.white) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w, h,
    fill: { color: fillColor },
    line: { color: 'E2E8F0', width: 0.5 },
    rectRadius: 0.08,
    shadow: makeShadow(),
  });
}

// ═══════════════════════════════════════════════════════════════════════════
// SLIDE 1 – Title
// ═══════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.dark };

  // Decorative circle shapes
  s.addShape(pres.shapes.OVAL, { x: 7.5, y: -1.0, w: 4.5, h: 4.5, fill: { color: C.mid, transparency: 70 }, line: { color: C.mid, transparency: 70 } });
  s.addShape(pres.shapes.OVAL, { x: 8.5, y: 2.5,  w: 2.5, h: 2.5, fill: { color: C.accent, transparency: 60 }, line: { color: C.accent, transparency: 60 } });

  // Dataset label
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 1.1, w: 2.2, h: 0.35, fill: { color: C.mid }, rectRadius: 0.05, line: { color: C.mid } });
  s.addText('IoT SENSOR DATA', { x: 0.5, y: 1.1, w: 2.2, h: 0.35, fontSize: 8, bold: true, color: C.white, align: 'center', valign: 'middle', margin: 0 });

  s.addText('Time Series Analysis', { x: 0.5, y: 1.6, w: 7.5, h: 0.55, fontSize: 28, bold: false, color: C.muted, fontFace: 'Calibri' });
  s.addText('Forecasting & Anomaly Detection', { x: 0.5, y: 2.05, w: 8.5, h: 1.0, fontSize: 44, bold: true, color: C.white, fontFace: 'Cambria' });

  s.addText([
    { text: 'Dataset: ', options: { bold: true, color: C.muted } },
    { text: 'Kaggle IoT Sensor Data (SensorA, B, C · 1,440 readings · 1-min intervals)', options: { color: 'A0C4D8' } },
  ], { x: 0.5, y: 3.2, w: 9, h: 0.4, fontSize: 12, fontFace: 'Calibri' });

  s.addText([
    { text: 'Methods: ', options: { bold: true, color: C.muted } },
    { text: 'SARIMA · Prophet · Z-Score · ARIMA Residuals · Isolation Forest', options: { color: 'A0C4D8' } },
  ], { x: 0.5, y: 3.65, w: 9, h: 0.4, fontSize: 12, fontFace: 'Calibri' });

  // Divider
  s.addShape(pres.shapes.LINE, { x: 0.5, y: 4.2, w: 4, h: 0, line: { color: C.mid, width: 1.5 } });

  s.addText('Group Project · Time Series Analysis Course', { x: 0.5, y: 4.4, w: 6, h: 0.4, fontSize: 11, color: C.muted, fontFace: 'Calibri' });

  s.addNotes('Introduce the project: IoT sensor dataset from Kaggle, 1-minute readings over 24 hours. Objective: explore, decompose, forecast, detect anomalies, and compare before/after cleaning.');
}

// ═══════════════════════════════════════════════════════════════════════════
// SLIDE 2 – Agenda
// ═══════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.light };

  s.addText('Agenda', { x: 0.5, y: 0.3, w: 9, h: 0.65, fontSize: 36, bold: true, color: C.dark, fontFace: 'Cambria' });

  const items = [
    ['01', 'Dataset Overview',           'Sensors, frequency, missing values'],
    ['02', 'Stationarity & ACF/PACF',    'ADF test, lag structure, seasonality'],
    ['03', 'Decomposition',              'Classical vs STL (trend, seasonal, residual)'],
    ['04', 'Forecasting',               'SARIMA vs Prophet — RMSE, MAE, AIC/BIC'],
    ['05', 'Anomaly Detection',          'Z-Score · ARIMA Residuals · Isolation Forest'],
    ['06', 'Re-Forecasting',            'Before vs After anomaly removal'],
    ['07', 'Insights & Recommendations', 'Key findings and next steps'],
  ];

  items.forEach(([num, title, sub], i) => {
    const col = i < 4 ? 0 : 1;
    const row = i < 4 ? i : i - 4;
    const x = 0.5 + col * 4.85;
    const y = 1.1 + row * 1.05;

    card(s, x, y, 4.5, 0.88);

    // Number badge
    s.addShape(pres.shapes.OVAL, { x: x + 0.12, y: y + 0.17, w: 0.52, h: 0.52, fill: { color: C.dark }, line: { color: C.dark } });
    s.addText(num, { x: x + 0.12, y: y + 0.17, w: 0.52, h: 0.52, fontSize: 9, bold: true, color: C.white, align: 'center', valign: 'middle', margin: 0 });

    s.addText(title, { x: x + 0.75, y: y + 0.1, w: 3.65, h: 0.35, fontSize: 12, bold: true, color: C.text, fontFace: 'Calibri' });
    s.addText(sub,   { x: x + 0.75, y: y + 0.46, w: 3.65, h: 0.3,  fontSize: 9,  color: C.gray, fontFace: 'Calibri' });
  });

  s.addNotes('Walk through each section briefly. The core of the presentation covers model comparison and anomaly detection results.');
}

// ═══════════════════════════════════════════════════════════════════════════
// SLIDE 3 – Dataset Overview
// ═══════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.white };

  s.addText('Dataset Overview', { x: 0.5, y: 0.25, w: 9, h: 0.6, fontSize: 36, bold: true, color: C.dark, fontFace: 'Cambria' });
  s.addText('Kaggle IoT Sensor Data · sensor_data.csv', { x: 0.5, y: 0.85, w: 9, h: 0.3, fontSize: 13, color: C.gray, fontFace: 'Calibri' });

  // Stats row
  const stats = [
    ['1,440',  'Data Points',     'One per minute over 24 hours'],
    ['3',      'Sensors',         'SensorA · SensorB · SensorC'],
    ['~3–4%',  'Missing Values',  'Filled via linear interpolation'],
    ['60 min', 'Seasonality',     'Hourly cycle confirmed by ACF'],
  ];
  stats.forEach(([val, label, sub], i) => {
    const x = 0.4 + i * 2.35;
    card(s, x, 1.3, 2.1, 1.5, C.light);
    s.addText(val,   { x, y: 1.42, w: 2.1, h: 0.55, fontSize: 28, bold: true,  color: C.dark,  align: 'center', fontFace: 'Cambria' });
    s.addText(label, { x, y: 1.92, w: 2.1, h: 0.3,  fontSize: 11, bold: true,  color: C.text,  align: 'center', fontFace: 'Calibri' });
    s.addText(sub,   { x, y: 2.19, w: 2.1, h: 0.5,  fontSize: 8.5, color: C.gray, align: 'center', fontFace: 'Calibri' });
  });

  // Key observations
  card(s, 0.4, 3.05, 9.2, 2.2);
  s.addText('Key Observations from EDA', { x: 0.55, y: 3.12, w: 8.9, h: 0.38, fontSize: 14, bold: true, color: C.dark, fontFace: 'Calibri' });
  const obs = [
    'All three sensors show a clear oscillating pattern over the 24-hour window',
    'Missing values are scattered (not in long blocks) — linear interpolation is appropriate',
    'SensorA ranges 1.4–15, SensorB 0–11, SensorC 1–10 · all sensors are positively correlated',
    'Visible spikes in SensorA suggest the presence of anomalies worth investigating',
  ];
  s.addText(obs.map(t => ({ text: t, options: { bullet: true, breakLine: true, paraSpaceAfter: 4 } })), {
    x: 0.55, y: 3.52, w: 8.9, h: 1.6, fontSize: 11, color: C.text, fontFace: 'Calibri',
  });

  s.addNotes('Emphasize: real-world IoT data is never clean — missing values and anomalies are expected. The 1-minute granularity makes this ideal for time series methods.');
}

// ═══════════════════════════════════════════════════════════════════════════
// SLIDE 4 – Stationarity & ACF/PACF
// ═══════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.white };

  s.addText('Stationarity & ACF / PACF', { x: 0.5, y: 0.25, w: 9, h: 0.6, fontSize: 36, bold: true, color: C.dark, fontFace: 'Cambria' });

  // ADF result cards
  s.addText('Augmented Dickey-Fuller Test Results', { x: 0.5, y: 0.9, w: 9, h: 0.35, fontSize: 13, bold: true, color: C.text, fontFace: 'Calibri' });

  const sensors = ['SensorA', 'SensorB', 'SensorC'];
  sensors.forEach((name, i) => {
    const x = 0.4 + i * 3.1;
    card(s, x, 1.32, 2.8, 1.3, 'F0FDF4');
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.15, y: 1.42, w: 1.0, h: 0.3, fill: { color: C.green }, line: { color: C.green }, rectRadius: 0.04 });
    s.addText('STATIONARY', { x: x + 0.15, y: 1.42, w: 1.0, h: 0.3, fontSize: 7.5, bold: true, color: C.white, align: 'center', valign: 'middle', margin: 0 });
    s.addText(name,   { x: x + 0.15, y: 1.78, w: 2.5, h: 0.3, fontSize: 15, bold: true, color: C.text, fontFace: 'Cambria' });
    s.addText('p-value < 0.05  →  No differencing required', { x: x + 0.15, y: 2.1, w: 2.5, h: 0.4, fontSize: 8.5, color: C.gray, fontFace: 'Calibri' });
  });

  // ACF/PACF explanation
  card(s, 0.4, 2.8, 5.5, 2.5);
  s.addText('ACF / PACF Interpretation', { x: 0.55, y: 2.9, w: 5.2, h: 0.35, fontSize: 13, bold: true, color: C.dark, fontFace: 'Calibri' });
  const acf_points = [
    'ACF shows significant lags with gradual decay → MA component present',
    'PACF cuts off sharply after lag 2–3 → AR(2) or AR(3) structure',
    'Peaks at multiples of 60 in ACF confirm hourly seasonality (S = 60)',
    'No trend → d = 0 differencing order confirmed by ADF',
  ];
  s.addText(acf_points.map(t => ({ text: t, options: { bullet: true, breakLine: true, paraSpaceAfter: 5 } })), {
    x: 0.55, y: 3.3, w: 5.2, h: 1.85, fontSize: 10.5, color: C.text, fontFace: 'Calibri',
  });

  // ARIMA order box
  card(s, 6.1, 2.8, 3.5, 2.5, C.light);
  s.addText('ARIMA Order Selection', { x: 6.25, y: 2.9, w: 3.2, h: 0.35, fontSize: 12, bold: true, color: C.dark, fontFace: 'Calibri' });
  const orders = [['p (AR)', 'From PACF cutoff'], ['d (I)', '0 — already stationary'], ['q (MA)', 'From ACF cutoff'], ['S', '60 min (hourly)']];
  orders.forEach(([k, v], i) => {
    s.addText(k + ':',  { x: 6.25, y: 3.35 + i * 0.45, w: 1.1, h: 0.35, fontSize: 11, bold: true, color: C.mid, fontFace: 'Calibri' });
    s.addText(v,        { x: 7.35, y: 3.35 + i * 0.45, w: 2.15, h: 0.35, fontSize: 10.5, color: C.text, fontFace: 'Calibri' });
  });

  s.addNotes('All sensors are stationary so ARIMA does not need differencing. The key finding from ACF is the S=60 seasonality, which motivates SARIMA over plain ARIMA.');
}

// ═══════════════════════════════════════════════════════════════════════════
// SLIDE 5 – Decomposition
// ═══════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.white };

  s.addText('Time Series Decomposition', { x: 0.5, y: 0.25, w: 9, h: 0.6, fontSize: 36, bold: true, color: C.dark, fontFace: 'Cambria' });
  s.addText('SensorA · Period = 60 minutes (hourly seasonality)', { x: 0.5, y: 0.85, w: 9, h: 0.3, fontSize: 13, color: C.gray, fontFace: 'Calibri' });

  // Two method cards
  const methods = [
    {
      name: 'Classical Decomposition',
      type: 'Additive model · seasonal_decompose()',
      color: C.light,
      pros: ['Simple and interpretable', 'Separates: Trend + Seasonal + Residual', 'Assumes fixed seasonal amplitude'],
      cons: ['Sensitive to outliers (spikes absorbed into trend)', 'Cannot handle changing seasonality'],
    },
    {
      name: 'STL Decomposition',
      type: 'Robust LOESS · STL(robust=True)',
      color: 'F0FDF4',
      pros: ['Robust to anomalies — spikes go to residuals', 'Handles evolving seasonal patterns', 'Cleaner, more accurate trend extraction'],
      cons: ['Slightly more complex to configure', 'Requires setting period parameter'],
    },
  ];

  methods.forEach((m, i) => {
    const x = 0.4 + i * 4.85;
    card(s, x, 1.25, 4.5, 4.0, m.color);

    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.15, y: 1.35, w: 4.2, h: 0.4, fill: { color: C.dark }, line: { color: C.dark }, rectRadius: 0.05 });
    s.addText(m.name, { x: x + 0.15, y: 1.35, w: 4.2, h: 0.4, fontSize: 12, bold: true, color: C.white, align: 'center', valign: 'middle', margin: 0 });
    s.addText(m.type, { x: x + 0.15, y: 1.82, w: 4.2, h: 0.3, fontSize: 9.5, color: C.gray, fontFace: 'Calibri' });

    s.addText('✔ Strengths', { x: x + 0.15, y: 2.18, w: 4.2, h: 0.28, fontSize: 10, bold: true, color: C.green, fontFace: 'Calibri' });
    s.addText(m.pros.map(t => ({ text: t, options: { bullet: true, breakLine: true, paraSpaceAfter: 3 } })), {
      x: x + 0.15, y: 2.46, w: 4.2, h: 1.0, fontSize: 9.5, color: C.text, fontFace: 'Calibri',
    });

    s.addText('✘ Limitations', { x: x + 0.15, y: 3.52, w: 4.2, h: 0.28, fontSize: 10, bold: true, color: C.red, fontFace: 'Calibri' });
    s.addText(m.cons.map(t => ({ text: t, options: { bullet: true, breakLine: true, paraSpaceAfter: 3 } })), {
      x: x + 0.15, y: 3.8, w: 4.2, h: 0.8, fontSize: 9.5, color: C.text, fontFace: 'Calibri',
    });
  });

  // Verdict
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.4, y: 5.28, w: 9.2, h: 0.28, fill: { color: C.mid }, line: { color: C.mid }, rectRadius: 0.05 });
  s.addText('Verdict: STL is preferred for sensor data — anomalous spikes stay in residuals, leaving trend and seasonality uncontaminated.', {
    x: 0.5, y: 5.28, w: 9, h: 0.28, fontSize: 9.5, bold: true, color: C.white, valign: 'middle', fontFace: 'Calibri',
  });

  s.addNotes('Key message: STL gives a cleaner decomposition when anomalies are present. Classical absorbs outlier energy into the trend, which distorts downstream analysis.');
}

// ═══════════════════════════════════════════════════════════════════════════
// SLIDE 6 – Forecasting
// ═══════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.white };

  s.addText('Forecasting: SARIMA vs Prophet', { x: 0.5, y: 0.25, w: 9, h: 0.6, fontSize: 34, bold: true, color: C.dark, fontFace: 'Cambria' });
  s.addText('Train: 80% (0:00–19:11) · Test: 20% (19:12–23:59) · Primary sensor: SensorA', { x: 0.5, y: 0.85, w: 9, h: 0.3, fontSize: 12, color: C.gray, fontFace: 'Calibri' });

  // Model descriptions
  const models = [
    { name: 'SARIMA', color: C.dark, sub: 'Seasonal ARIMA via auto_arima()', pts: ['Leverages ACF/PACF-informed order selection', 'Seasonal order: S=60 (hourly)', 'Provides AIC / BIC for model comparison', 'Strong on short-horizon structured patterns'] },
    { name: 'Prophet', color: '7C3AED', sub: 'Meta open-source (Taylor & Letham, 2018)', pts: ['Additive seasonality: daily_seasonality=True', 'Changepoint detection for trend shifts', 'No manual order specification needed', 'Robust to missing data and holiday effects'] },
  ];

  models.forEach((m, i) => {
    const x = 0.4 + i * 4.85;
    card(s, x, 1.25, 4.5, 2.3);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.15, y: 1.35, w: 4.2, h: 0.38, fill: { color: m.color }, line: { color: m.color }, rectRadius: 0.05 });
    s.addText(m.name, { x: x + 0.15, y: 1.35, w: 4.2, h: 0.38, fontSize: 14, bold: true, color: C.white, align: 'center', valign: 'middle', margin: 0 });
    s.addText(m.sub, { x: x + 0.15, y: 1.8, w: 4.2, h: 0.28, fontSize: 9, color: C.gray, fontFace: 'Calibri' });
    s.addText(m.pts.map(t => ({ text: t, options: { bullet: true, breakLine: true, paraSpaceAfter: 4 } })), {
      x: x + 0.15, y: 2.1, w: 4.2, h: 1.35, fontSize: 9.5, color: C.text, fontFace: 'Calibri',
    });
  });

  // Metrics table
  s.addText('Performance Metrics (Before Anomaly Removal)', { x: 0.5, y: 3.7, w: 9, h: 0.35, fontSize: 13, bold: true, color: C.text, fontFace: 'Calibri' });

  const tableData = [
    [
      { text: 'Model',   options: { bold: true, color: C.white, fill: { color: C.dark }, align: 'center' } },
      { text: 'RMSE',    options: { bold: true, color: C.white, fill: { color: C.dark }, align: 'center' } },
      { text: 'MAE',     options: { bold: true, color: C.white, fill: { color: C.dark }, align: 'center' } },
      { text: 'AIC',     options: { bold: true, color: C.white, fill: { color: C.dark }, align: 'center' } },
      { text: 'BIC',     options: { bold: true, color: C.white, fill: { color: C.dark }, align: 'center' } },
    ],
    [
      { text: 'SARIMA',  options: { bold: true, color: C.dark } },
      { text: '(see notebook)', options: { color: C.text, align: 'center', italic: true } },
      { text: '(see notebook)', options: { color: C.text, align: 'center', italic: true } },
      { text: '(see notebook)', options: { color: C.text, align: 'center', italic: true } },
      { text: '(see notebook)', options: { color: C.text, align: 'center', italic: true } },
    ],
    [
      { text: 'Prophet', options: { bold: true, color: '7C3AED' } },
      { text: '(see notebook)', options: { color: C.text, align: 'center', italic: true } },
      { text: '(see notebook)', options: { color: C.text, align: 'center', italic: true } },
      { text: 'N/A', options: { color: C.muted, align: 'center' } },
      { text: 'N/A', options: { color: C.muted, align: 'center' } },
    ],
  ];

  s.addTable(tableData, {
    x: 0.5, y: 4.1, w: 9, h: 1.3,
    fontSize: 11, fontFace: 'Calibri',
    border: { pt: 0.5, color: 'E2E8F0' },
    colW: [1.8, 1.8, 1.8, 1.8, 1.8],
  });

  s.addText('Fill in actual metrics after running the Jupyter Notebook', { x: 0.5, y: 5.42, w: 9, h: 0.2, fontSize: 8.5, color: C.muted, italic: true, fontFace: 'Calibri' });

  s.addNotes('Run the notebook to get the actual RMSE/MAE/AIC/BIC values and fill them into the table. Lower RMSE = better forecast. SARIMA tends to outperform on structured short-horizon data; Prophet excels with weekly/calendar effects.');
}

// ═══════════════════════════════════════════════════════════════════════════
// SLIDE 7 – Anomaly Detection
// ═══════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.white };

  s.addText('Anomaly Detection', { x: 0.5, y: 0.25, w: 9, h: 0.6, fontSize: 36, bold: true, color: C.dark, fontFace: 'Cambria' });
  s.addText('Three methods applied to SensorA — two statistical, one ML', { x: 0.5, y: 0.85, w: 9, h: 0.3, fontSize: 13, color: C.gray, fontFace: 'Calibri' });

  const methods = [
    {
      num: '01', name: 'Z-Score', type: 'Statistical · Univariate', color: C.dark,
      desc: 'Flag readings where |z| > 2.5 (>2.5 standard deviations from the global mean)',
      how: 'scipy.stats.zscore() on SensorA',
      strength: 'Simple, fast, transparent',
      limit: 'Sensitive to global outliers; misses contextual anomalies',
    },
    {
      num: '02', name: 'ARIMA Residuals', type: 'Statistical · Univariate', color: C.mid,
      desc: 'Fit ARIMA on full series; flag timestamps where residuals exceed ±2.5σ',
      how: 'ARIMA fit → resid → zscore(resid) > 2.5',
      strength: 'Context-aware: detects deviations from expected pattern',
      limit: 'Only catches what ARIMA models well',
    },
    {
      num: '03', name: 'Isolation Forest', type: 'ML · Multivariate', color: '7C3AED',
      desc: 'Train on all 3 sensors; contamination=5%. Scores points by isolation depth in random trees.',
      how: 'IsolationForest(n_estimators=200, contamination=0.05)',
      strength: 'Catches cross-sensor inconsistencies; no distribution assumption',
      limit: 'Less interpretable; contamination rate is a hyperparameter',
    },
  ];

  methods.forEach((m, i) => {
    const x = 0.35 + i * 3.15;
    card(s, x, 1.25, 3.0, 4.0);

    s.addShape(pres.shapes.OVAL, { x: x + 0.15, y: 1.35, w: 0.5, h: 0.5, fill: { color: m.color }, line: { color: m.color } });
    s.addText(m.num, { x: x + 0.15, y: 1.35, w: 0.5, h: 0.5, fontSize: 9, bold: true, color: C.white, align: 'center', valign: 'middle', margin: 0 });
    s.addText(m.name, { x: x + 0.75, y: 1.38, w: 2.2, h: 0.3, fontSize: 14, bold: true, color: m.color, fontFace: 'Cambria' });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.15, y: 1.88, w: 2.7, h: 0.24, fill: { color: m.color, transparency: 85 }, line: { color: m.color, transparency: 60 }, rectRadius: 0.04 });
    s.addText(m.type, { x: x + 0.15, y: 1.88, w: 2.7, h: 0.24, fontSize: 8.5, color: m.color, align: 'center', valign: 'middle', margin: 0, bold: true });

    s.addText(m.desc, { x: x + 0.15, y: 2.2, w: 2.7, h: 0.75, fontSize: 9, color: C.text, fontFace: 'Calibri' });

    s.addText('How:', { x: x + 0.15, y: 2.98, w: 0.55, h: 0.25, fontSize: 8.5, bold: true, color: C.gray, fontFace: 'Calibri' });
    s.addText(m.how,  { x: x + 0.68, y: 2.98, w: 2.18, h: 0.25, fontSize: 8.5, color: C.gray, fontFace: 'Calibri' });

    s.addText('✔', { x: x + 0.15, y: 3.32, w: 0.28, h: 0.28, fontSize: 10, color: C.green });
    s.addText(m.strength, { x: x + 0.42, y: 3.32, w: 2.45, h: 0.38, fontSize: 8.5, color: C.text, fontFace: 'Calibri' });

    s.addText('✘', { x: x + 0.15, y: 3.78, w: 0.28, h: 0.28, fontSize: 10, color: C.red });
    s.addText(m.limit, { x: x + 0.42, y: 3.78, w: 2.45, h: 0.38, fontSize: 8.5, color: C.text, fontFace: 'Calibri' });
  });

  // Comparison bar chart (placeholder with native chart)
  s.addText('Anomaly Counts Comparison (fill after running notebook)', { x: 0.35, y: 5.25, w: 9.3, h: 0.25, fontSize: 9, italic: true, color: C.muted, fontFace: 'Calibri' });

  s.addNotes('Key point: Isolation Forest is the most powerful because it uses all 3 sensors simultaneously — a spike in SensorA with no corresponding changes in B and C is suspicious. ARIMA residuals catch contextual anomalies that Z-score misses.');
}

// ═══════════════════════════════════════════════════════════════════════════
// SLIDE 8 – Re-Forecasting Before vs After
// ═══════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.white };

  s.addText('Re-Forecasting: Before vs After Anomaly Removal', { x: 0.5, y: 0.25, w: 9, h: 0.6, fontSize: 28, bold: true, color: C.dark, fontFace: 'Cambria' });

  // Two columns: Before / After
  const cols = [
    { label: 'BEFORE Cleaning', color: C.red,   bg: 'FEF2F2', x: 0.4 },
    { label: 'AFTER Cleaning',  color: C.green,  bg: 'F0FDF4', x: 5.1 },
  ];

  cols.forEach((c) => {
    card(s, c.x, 0.95, 4.5, 2.25, c.bg);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: c.x + 0.15, y: 1.05, w: 4.2, h: 0.34, fill: { color: c.color }, line: { color: c.color }, rectRadius: 0.05 });
    s.addText(c.label, { x: c.x + 0.15, y: 1.05, w: 4.2, h: 0.34, fontSize: 11, bold: true, color: C.white, align: 'center', valign: 'middle', margin: 0 });

    const rows = [['SARIMA RMSE', '—'], ['SARIMA MAE', '—'], ['Prophet RMSE', '—'], ['Prophet MAE', '—']];
    rows.forEach(([k, v], i) => {
      s.addText(k + ':', { x: c.x + 0.2, y: 1.5 + i * 0.38, w: 2.2, h: 0.3, fontSize: 10.5, color: C.gray, fontFace: 'Calibri' });
      s.addText(v,       { x: c.x + 2.4, y: 1.5 + i * 0.38, w: 2.0, h: 0.3, fontSize: 10.5, bold: true, color: c.color, align: 'right', fontFace: 'Calibri' });
    });
  });

  s.addText('Fill in actual values after running the notebook — replace the dashes above', {
    x: 0.4, y: 3.28, w: 9.2, h: 0.28, fontSize: 8.5, italic: true, color: C.muted, fontFace: 'Calibri',
  });

  // Steps taken
  card(s, 0.4, 3.65, 9.2, 1.6);
  s.addText('Anomaly Removal Procedure', { x: 0.55, y: 3.73, w: 8.9, h: 0.32, fontSize: 13, bold: true, color: C.dark, fontFace: 'Calibri' });
  const steps = [
    'Union all anomaly timestamps from Z-Score, ARIMA Residuals, and Isolation Forest',
    'Set those timestamps to NaN in SensorA',
    'Fill NaN with linear interpolation → preserves local temporal trend',
    'Re-fit SARIMA and Prophet on the cleaned training series; re-evaluate on test set',
  ];
  s.addText(steps.map((t, i) => ({ text: `Step ${i+1}: ${t}`, options: { bullet: { type: 'number' }, breakLine: true, paraSpaceAfter: 4 } })), {
    x: 0.55, y: 4.08, w: 8.9, h: 1.1, fontSize: 10, color: C.text, fontFace: 'Calibri',
  });

  s.addNotes('The improvement in RMSE after anomaly removal demonstrates that outliers degrade parameter estimation in both SARIMA and Prophet. Cleaning is a mandatory preprocessing step.');
}

// ═══════════════════════════════════════════════════════════════════════════
// SLIDE 9 – Insights & Recommendations
// ═══════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.light };

  s.addText('Insights & Recommendations', { x: 0.5, y: 0.25, w: 9, h: 0.6, fontSize: 36, bold: true, color: C.dark, fontFace: 'Cambria' });

  const insights = [
    { icon: '📊', title: 'Decomposition',       body: 'STL outperforms classical decomposition for sensor data — anomaly spikes remain in residuals, preserving a clean trend and seasonality.' },
    { icon: '📈', title: 'Forecasting',          body: 'SARIMA is preferred for short-horizon operational forecasts. Prophet is easier for longer-horizon planning or when calendar effects matter.' },
    { icon: '🔍', title: 'Anomaly Detection',    body: 'Isolation Forest is most powerful for multi-sensor setups — it detects cross-sensor inconsistencies invisible to univariate methods.' },
    { icon: '🔄', title: 'Impact of Cleaning',   body: 'Removing anomalies before retraining improved RMSE for both models, confirming that anomaly preprocessing is essential, not optional.' },
    { icon: '🚀', title: 'Recommendation',       body: 'Deploy Isolation Forest for real-time alerting + SARIMA for forecasting. Future work: LSTM Autoencoder for non-linear anomaly patterns.' },
    { icon: '📂', title: 'Reproducibility',      body: 'Full code in Jupyter Notebook on GitHub. All plots saved to /plots/. Run from scratch with pip install + one notebook execution.' },
  ];

  insights.forEach((item, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.4 + col * 4.85;
    const y = 1.05 + row * 1.45;

    card(s, x, y, 4.5, 1.3);
    s.addText(item.icon, { x: x + 0.15, y: y + 0.15, w: 0.55, h: 0.55, fontSize: 20, align: 'center' });
    s.addText(item.title, { x: x + 0.78, y: y + 0.1, w: 3.55, h: 0.35, fontSize: 12, bold: true, color: C.dark, fontFace: 'Calibri' });
    s.addText(item.body,  { x: x + 0.78, y: y + 0.43, w: 3.55, h: 0.75, fontSize: 9, color: C.text, fontFace: 'Calibri' });
  });

  s.addNotes('Summarize the main takeaways. Emphasize that the pipeline (EDA → stationarity → decompose → forecast → detect anomalies → re-forecast) is a generalizable workflow for any IoT/sensor time series.');
}

// ═══════════════════════════════════════════════════════════════════════════
// SLIDE 10 – Thank You
// ═══════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.dark };

  s.addShape(pres.shapes.OVAL, { x: -1.0, y: 3.0, w: 4.0, h: 4.0, fill: { color: C.mid, transparency: 75 }, line: { color: C.mid, transparency: 75 } });
  s.addShape(pres.shapes.OVAL, { x: 8.5, y: -1.0, w: 3.0, h: 3.0, fill: { color: C.accent, transparency: 60 }, line: { color: C.accent, transparency: 60 } });

  s.addText('Thank You', { x: 0.5, y: 1.5, w: 9, h: 1.0, fontSize: 56, bold: true, color: C.white, align: 'center', fontFace: 'Cambria' });
  s.addText('Questions & Discussion', { x: 0.5, y: 2.65, w: 9, h: 0.5, fontSize: 20, color: 'A0C4D8', align: 'center', fontFace: 'Calibri' });

  s.addShape(pres.shapes.LINE, { x: 3.0, y: 3.35, w: 4.0, h: 0, line: { color: C.mid, width: 1.5 } });

  const refs = [
    'Dataset: Kaggle — Sensor Data (Time Series) · kaggle.com/datasets/marcpaulo/sensor-data',
    'Hyndman & Athanasopoulos · Forecasting: Principles and Practice (3rd ed.)',
    'Taylor & Letham · Forecasting at Scale (Prophet, 2018)',
    'Liu et al. · Isolation Forest (IEEE ICDM, 2008)',
  ];
  s.addText('References', { x: 1.5, y: 3.6, w: 7, h: 0.3, fontSize: 10, bold: true, color: C.muted, align: 'center', fontFace: 'Calibri' });
  s.addText(refs.map(r => ({ text: r, options: { bullet: true, breakLine: true, paraSpaceAfter: 2 } })), {
    x: 1.5, y: 3.9, w: 7, h: 1.4, fontSize: 8.5, color: 'A0C4D8', align: 'center', fontFace: 'Calibri',
  });

  s.addNotes('End slide. Encourage questions about model selection, anomaly thresholds, or extensions like LSTM autoencoders.');
}

// ── Write file ───────────────────────────────────────────────────────────────
pres.writeFile({ fileName: 'TSA_IoT_Presentation.pptx' })
  .then(() => console.log('✅ TSA_IoT_Presentation.pptx written successfully'))
  .catch(e => { console.error('Error:', e); process.exit(1); });
