/* ═══════════════════════════════════════════════════════════
   AI Jobs 2030 Dashboard — Main JavaScript
   ═══════════════════════════════════════════════════════════ */

// ─── DATA PARSING ───────────────────────────────────────────
const DATA = JSON.parse(
  document.getElementById('dashboard-data').textContent
);

// ─── SAFE DATA ACCESS ───────────────────────────────────────
function safeGet(obj, path, fallback) {
  return path.split('.').reduce((acc, key) => acc?.[key] ?? fallback, obj);
}

// ─── PAGE LOAD ──────────────────────────────────────────────
document.body.classList.add('loaded');

// ─── CUSTOM CURSOR ──────────────────────────────────────────
const cursor = document.getElementById('cursor');
const cursorGlow = document.getElementById('cursor-glow');
let mouseX = 0, mouseY = 0, gx = 0, gy = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function lerpCursor() {
  gx += (mouseX - gx) * 0.12;
  gy += (mouseY - gy) * 0.12;
  cursorGlow.style.left = gx + 'px';
  cursorGlow.style.top = gy + 'px';
  requestAnimationFrame(lerpCursor);
}
requestAnimationFrame(lerpCursor);

const interactiveEls = 'a, button, .card-wrapper, .credit-chip, .dev-flip-wrapper, .chart-card';
document.querySelectorAll(interactiveEls).forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// ─── NAV ACTIVE INDICATOR ───────────────────────────────────
const navLinks = document.querySelectorAll('.nav-links a');
const navIndicator = document.querySelector('.nav-indicator');
const navContainer = document.querySelector('.nav-links');

function updateIndicator(link) {
  const r = link.getBoundingClientRect();
  const nr = navContainer.getBoundingClientRect();
  navIndicator.style.width = r.width + 'px';
  navIndicator.style.left = (r.left - nr.left) + 'px';
}

const sectionIds = ['home', 'overview', 'analysis', 'insights', 'about'];
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[data-section="${id}"]`);
      if (active) { active.classList.add('active'); updateIndicator(active); }
    }
  });
}, { threshold: 0.3 });

sectionIds.forEach(id => {
  const el = document.getElementById(id);
  if (el) navObserver.observe(el);
});

// Init indicator position
setTimeout(() => {
  const first = document.querySelector('.nav-links a.active');
  if (first) updateIndicator(first);
}, 300);

// ─── BUTTON CLICKS ──────────────────────────────────────────
document.getElementById('btn-explore')?.addEventListener('click', () => {
  document.getElementById('analysis')?.scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('btn-insights')?.addEventListener('click', () => {
  document.getElementById('insights')?.scrollIntoView({ behavior: 'smooth' });
});

// ─── COUNTER ANIMATION ─────────────────────────────────────
function animateCounter(el, target, format, duration = 1800) {
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const e = 1 - Math.pow(1 - p, 4); // easeOutQuart
    el.textContent = format(target * e);
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = format(target);
  }
  requestAnimationFrame(tick);
}

const fmt = {
  currency: v => '$' + Math.round(v).toLocaleString(),
  pct: v => v.toFixed(1) + '%',
  int: v => Math.round(v).toLocaleString(),
  dec: v => 'r = ' + v.toFixed(3),
  mult: v => v.toFixed(3) + '×',
  plain: v => String(Math.round(v))
};

// ─── BUILD KPI CARDS ────────────────────────────────────────
const kpiData = [
  { label:'TOTAL WORKERS ANALYZED', sub:'Across 20 professions', value:DATA.global_kpis.total_records, format:'int', color:'', icon:'👥',
    backTitle:'WHAT THIS MEANS', backText:'100% clean dataset — no missing values, no duplicates. Balanced representation of ~150 workers per profession enables fair cross-job comparison.',
    bullets:['20 unique professions','18 variables tracked']},
  { label:'AVERAGE ANNUAL SALARY', sub:'USD · Range: $30K–$150K', value:DATA.global_kpis.avg_salary, format:'currency', color:'', icon:'💰',
    backText:'Salary range is enormous ($120K spread) within each job. Individual variation far exceeds inter-job variation.',
    bullets:['Experience is primary driver','Education adds only 3.3%']},
  { label:'AVG AUTOMATION RISK 2030', sub:'Dataset-wide average', value:DATA.global_kpis.avg_automation_pct, format:'pct', color:'amber', icon:'🤖',
    backText:'Three stark tiers: ~17% (safe), ~50% (borderline), ~83% (highly at risk). Almost no jobs sit between tiers.',
    bullets:['5 jobs over 80% risk','5 jobs under 18% risk']},
  { label:'HIGH RISK PROFESSIONS', sub:'Above 80% automation probability', value:DATA.global_kpis.high_risk_jobs, format:'plain', color:'red', icon:'⚠️',
    backText:'Retail, Construction, Customer Support, Security, and Truck Driving face near-certain automation. Physical and repetitive cognitive tasks are most vulnerable.',
    bullets:['All at ~83% probability','24.7% of all workers']},
  { label:'LOW RISK PROFESSIONS', sub:'Below 18% automation probability', value:DATA.global_kpis.low_risk_jobs, format:'plain', color:'', icon:'🛡️',
    backText:'AI Engineer, Doctor, Nurse, Teacher, Research Scientist require creativity, empathy, or deep expertise that current AI cannot reliably replicate.',
    bullets:['All at ~17% probability','24.6% of all workers']},
  { label:'AI EXPOSURE vs RISK CORR.', sub:'Near-zero: exposure ≠ replacement', value:DATA.global_kpis.correlation_r, format:'dec', color:'', icon:'📊',
    backText:'AI Engineers score highest on AI exposure but have the lowest automation risk. Using AI as a tool is the opposite of being replaced by it.',
    bullets:['r = 0.014 ≈ zero','Direction matters, not just exposure']},
  { label:'EDUCATION SALARY GAP', sub:'PhD vs High School difference', value:DATA.global_kpis.education_gap_pct, format:'pct', color:'', icon:'🎓',
    backText:"Master's holders earn only $2,930 more than High School workers. Job title selection and years of experience are far more powerful than degrees.",
    bullets:["Master's: $91,319 avg","High School: $88,389 avg"]},
  { label:'TOP TECH GROWTH FACTOR', sub:'Leader: '+DATA.global_kpis.top_tech_growth_job, value:DATA.global_kpis.top_tech_growth_value, format:'mult', color:'amber', icon:'⚡',
    backText:'Kitchen automation (robotic chefs, IoT appliances, delivery robots) is advancing faster than software tools in already-digital roles like Data Science.',
    bullets:['Chef leads at 1.081×','5 jobs above 1.0× baseline']}
];

const kpiGrid = document.getElementById('kpi-grid');
kpiData.forEach((k, i) => {
  const w = document.createElement('div');
  w.className = 'card-wrapper';
  w.style.transitionDelay = (i * 80) + 'ms';
  w.innerHTML = `
    <div class="card-inner">
      <div class="card-front">
        <div class="card-top"><span style="font-size:24px">${k.icon}</span><span class="card-hint">↻ CLICK</span></div>
        <div class="card-label">${k.label}</div>
        <div class="card-value ${k.color}" data-target="${k.value}" data-format="${k.format}">0</div>
        <div class="card-sub">${k.sub}</div>
        <div class="card-bar"></div>
      </div>
      <div class="card-back">
        <div class="back-title">WHAT THIS MEANS</div>
        <div class="back-text">${k.backText}</div>
        <div class="back-bullets">${k.bullets.map(b=>'<span>● </span>'+b+'<br>').join('')}</div>
        <div class="back-flip">← FLIP BACK</div>
      </div>
    </div>`;
  w.addEventListener('click', e => {
    if (e.target.closest('.back-flip')) { w.classList.remove('flipped'); e.stopPropagation(); return; }
    w.classList.toggle('flipped');
  });
  kpiGrid.appendChild(w);
});

// ─── INTERSECTION OBSERVER ──────────────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      // Counter animation for KPI cards
      if (entry.target.classList.contains('card-wrapper')) {
        const valEl = entry.target.querySelector('.card-value');
        if (valEl && !valEl.dataset.animated) {
          valEl.dataset.animated = '1';
          const target = parseFloat(valEl.dataset.target);
          const f = fmt[valEl.dataset.format] || fmt.int;
          animateCounter(valEl, target, f);
        }
      }
      // Chart initialization on visibility
      if (entry.target.classList.contains('chart-card') && !entry.target.dataset.charted) {
        entry.target.dataset.charted = '1';
        const canvas = entry.target.querySelector('canvas');
        if (canvas) initChart(canvas.id);
      }
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.card-wrapper, .chart-card, .section-heading, .insight-node').forEach(el => {
  observer.observe(el);
});

// ─── SCROLL TIMELINE (debounced with rAF) ──────────────────
const timelineSection = document.getElementById('insights');
const timelineLine = document.getElementById('timeline-line');
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateTimeline);
    ticking = true;
  }
});
function updateTimeline() {
  if (timelineSection && timelineLine) {
    const rect = timelineSection.getBoundingClientRect();
    const h = timelineSection.offsetHeight;
    const scrolled = Math.max(0, -rect.top + 200);
    const pct = Math.min(100, (scrolled / h) * 150);
    timelineLine.style.height = pct + '%';
  }
  ticking = false;
}

// ─── CHART.JS DEFAULTS ─────────────────────────────────────
Chart.defaults.color = '#7a9ab5';
Chart.defaults.font.family = "'Rajdhani', sans-serif";

const tooltipStyle = {
  backgroundColor: 'rgba(9,13,24,0.95)',
  borderColor: 'rgba(0,255,231,0.3)',
  borderWidth: 1,
  titleFont: { family: "'Orbitron', sans-serif", size: 11 },
  bodyFont: { family: "'Rajdhani', sans-serif", size: 13 },
  padding: 12,
  cornerRadius: 8
};

const gridColor = 'rgba(0,255,231,0.06)';

// ─── CHART INITIALIZATION ───────────────────────────────────
function initChart(id) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  try {
    switch (id) {
      case 'chartRisk': createRiskChart(); break;
      case 'chartAutoJob': createAutoJobChart(); break;
      case 'chartSalaryAuto': createSalaryAutoChart(); break;
      case 'chartEduSalary': createEduSalaryChart(); break;
      case 'chartTechGrowth': createTechGrowthChart(); break;
      case 'chartExposure': createExposureChart(); break;
    }
  } catch(e) {
    console.warn('Chart init failed for ' + id + ':', e);
    canvas.parentElement.innerHTML = '<p style="color:#3a5470;text-align:center;padding:40px;font-family:Rajdhani,sans-serif">Chart data unavailable</p>';
  }
}

// Chart 1: Risk Distribution Doughnut
function createRiskChart() {
  const d = DATA.risk.distribution;
  const colors = ['#00ffe7', '#ffaa00', '#ff3b3b'];
  new Chart(document.getElementById('chartRisk'), {
    type: 'doughnut',
    data: {
      labels: d.labels,
      datasets: [{
        data: d.counts,
        backgroundColor: colors,
        borderColor: '#090d18',
        borderWidth: 3,
        hoverOffset: 12
      }]
    },
    options: {
      cutout: '70%',
      responsive: true,
      maintainAspectRatio: true,
      plugins: { legend: { display: false }, tooltip: tooltipStyle }
    }
  });
  // Legend
  const leg = document.getElementById('riskLegend');
  d.labels.forEach((l, i) => {
    leg.innerHTML += `<div class="legend-item"><span class="legend-dot" style="background:${colors[i]}"></span>${l}: <strong>${d.counts[i]}</strong> (${d.percentages[i]}%)</div>`;
  });
}

// Chart 2: Automation by Job (Horizontal Bar)
function createAutoJobChart() {
  const d = DATA.automation.by_job;
  new Chart(document.getElementById('chartAutoJob'), {
    type: 'bar',
    data: {
      labels: d.jobs,
      datasets: [{
        data: d.probabilities,
        backgroundColor: d.colors,
        borderRadius: 4,
        barThickness: 18
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { min: 0, max: 1, grid: { color: gridColor }, ticks: { callback: v => (v * 100) + '%' } },
        y: { grid: { display: false }, ticks: { font: { size: 11 } } }
      },
      plugins: {
        legend: { display: false },
        tooltip: tooltipStyle
      }
    },
    plugins: [{
      afterDatasetsDraw(chart) {
        const { ctx } = chart;
        chart.data.datasets[0].data.forEach((val, i) => {
          const meta = chart.getDatasetMeta(0).data[i];
          ctx.save();
          ctx.fillStyle = '#e8f4f8';
          ctx.font = "12px 'Share Tech Mono', monospace";
          ctx.textAlign = 'left';
          ctx.fillText((val * 100).toFixed(1) + '%', meta.x + 6, meta.y + 4);
          ctx.restore();
        });
        // Threshold lines
        const xScale = chart.scales.x;
        [{ v: 0.33, c: '#00ffe7', l: 'LOW' }, { v: 0.67, c: '#ff3b3b', l: 'HIGH' }].forEach(t => {
          const x = xScale.getPixelForValue(t.v);
          ctx.save();
          ctx.strokeStyle = t.c;
          ctx.setLineDash([5, 5]);
          ctx.lineWidth = 1;
          ctx.globalAlpha = 0.5;
          ctx.beginPath();
          ctx.moveTo(x, chart.chartArea.top);
          ctx.lineTo(x, chart.chartArea.bottom);
          ctx.stroke();
          ctx.restore();
        });
      }
    }]
  });
}

// Chart 3: Salary vs Automation Scatter
function createSalaryAutoChart() {
  const pts = DATA.salary.vs_automation.points;
  const datasets = [
    { label: 'Low Risk', color: '#00ffe7', risk: 'Low' },
    { label: 'Medium Risk', color: '#ffaa00', risk: 'Medium' },
    { label: 'High Risk', color: '#ff3b3b', risk: 'High' }
  ].map(g => ({
    label: g.label,
    data: pts.filter(p => p.risk === g.risk).map(p => ({ x: p.automation, y: p.salary, job: p.job })),
    backgroundColor: g.color + 'CC',
    borderColor: g.color,
    pointRadius: 8,
    pointHoverRadius: 12
  }));

  new Chart(document.getElementById('chartSalaryAuto'), {
    type: 'scatter',
    data: { datasets },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: {
        x: { min: 0, max: 1, title: { display: true, text: 'Automation Probability', font: { family: "'Orbitron'" } }, grid: { color: gridColor }, ticks: { callback: v => (v * 100) + '%' } },
        y: { min: 70000, max: 100000, title: { display: true, text: 'Average Annual Salary', font: { family: "'Orbitron'" } }, grid: { color: gridColor }, ticks: { callback: v => '$' + (v / 1000) + 'K' } }
      },
      plugins: {
        tooltip: { ...tooltipStyle, callbacks: { label: ctx => ctx.raw.job + ': $' + Math.round(ctx.raw.y).toLocaleString() + ' | ' + (ctx.raw.x * 100).toFixed(1) + '%' } },
        legend: { labels: { usePointStyle: true, pointStyle: 'circle', font: { family: "'Rajdhani'" } } }
      }
    },
    plugins: [{
      afterDraw(chart) {
        const { ctx } = chart;
        const yAvg = chart.scales.y.getPixelForValue(89372);
        ctx.save();
        ctx.strokeStyle = '#00ffe7';
        ctx.setLineDash([6, 4]);
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.4;
        ctx.beginPath();
        ctx.moveTo(chart.chartArea.left, yAvg);
        ctx.lineTo(chart.chartArea.right, yAvg);
        ctx.stroke();
        ctx.fillStyle = '#00ffe7';
        ctx.globalAlpha = 0.6;
        ctx.font = "10px 'Share Tech Mono', monospace";
        ctx.fillText('AVG: $89,372', chart.chartArea.right - 100, yAvg - 6);
        ctx.restore();
        // Job labels
        chart.data.datasets.forEach(ds => {
          const meta = chart.getDatasetMeta(chart.data.datasets.indexOf(ds));
          meta.data.forEach((pt, i) => {
            ctx.save();
            ctx.fillStyle = '#7a9ab5';
            ctx.font = "9px 'Rajdhani', sans-serif";
            ctx.textAlign = 'center';
            ctx.fillText(ds.data[i].job, pt.x, pt.y + 18);
            ctx.restore();
          });
        });
      }
    }]
  });
}

// Chart 4: Education vs Salary
function createEduSalaryChart() {
  const d = DATA.education.salary;
  const ctx2d = document.getElementById('chartEduSalary').getContext('2d');
  const grad = ctx2d.createLinearGradient(0, 0, 0, 300);
  grad.addColorStop(0, '#00ffe7');
  grad.addColorStop(1, '#005a52');

  new Chart(ctx2d, {
    type: 'bar',
    data: {
      labels: d.levels,
      datasets: [{ data: d.avg_salaries, backgroundColor: grad, borderRadius: 6, barThickness: 40 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: {
        y: { min: 0, grid: { color: gridColor }, ticks: { callback: v => '$' + (v / 1000) + 'K' } },
        x: { grid: { display: false } }
      },
      plugins: { legend: { display: false }, tooltip: tooltipStyle }
    },
    plugins: [{
      afterDatasetsDraw(chart) {
        const { ctx } = chart;
        chart.getDatasetMeta(0).data.forEach((bar, i) => {
          ctx.save();
          ctx.fillStyle = '#e8f4f8';
          ctx.font = "12px 'Share Tech Mono', monospace";
          ctx.textAlign = 'center';
          ctx.fillText('$' + Math.round(DATA.education.salary.avg_salaries[i]).toLocaleString(), bar.x, bar.y - 8);
          ctx.restore();
        });
        // Avg line
        const yAvg = chart.scales.y.getPixelForValue(89372);
        ctx.save();
        ctx.strokeStyle = '#ffaa00';
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.moveTo(chart.chartArea.left, yAvg);
        ctx.lineTo(chart.chartArea.right, yAvg);
        ctx.stroke();
        ctx.fillStyle = '#ffaa00';
        ctx.font = "9px 'Share Tech Mono'";
        ctx.fillText('Overall Avg', chart.chartArea.right - 50, yAvg - 5);
        ctx.restore();
      }
    }]
  });
}

// Chart 5: Tech Growth Factor
function createTechGrowthChart() {
  const d = DATA.tech_growth.by_job;
  new Chart(document.getElementById('chartTechGrowth'), {
    type: 'bar',
    data: {
      labels: d.jobs,
      datasets: [{ data: d.growth_factors, backgroundColor: d.colors, borderRadius: 4, barThickness: 16 }]
    },
    options: {
      indexAxis: 'y',
      responsive: true, maintainAspectRatio: false,
      scales: {
        x: { min: 0.88, max: 1.1, grid: { color: gridColor }, ticks: { callback: v => v.toFixed(2) + '×' } },
        y: { grid: { display: false }, ticks: { font: { size: 11 } } }
      },
      plugins: { legend: { display: false }, tooltip: tooltipStyle }
    },
    plugins: [{
      afterDatasetsDraw(chart) {
        const { ctx } = chart;
        chart.getDatasetMeta(0).data.forEach((bar, i) => {
          ctx.save();
          ctx.fillStyle = '#e8f4f8';
          ctx.font = "11px 'Share Tech Mono', monospace";
          ctx.textAlign = 'left';
          ctx.fillText(d.growth_factors[i].toFixed(3) + '×', bar.x + 6, bar.y + 4);
          ctx.restore();
        });
        // Baseline line
        const x1 = chart.scales.x.getPixelForValue(1.0);
        ctx.save();
        ctx.strokeStyle = '#e8f4f8';
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.3;
        ctx.beginPath();
        ctx.moveTo(x1, chart.chartArea.top);
        ctx.lineTo(x1, chart.chartArea.bottom);
        ctx.stroke();
        ctx.fillStyle = '#e8f4f8';
        ctx.globalAlpha = 0.5;
        ctx.font = "9px 'Share Tech Mono'";
        ctx.fillText('BASELINE 1.0×', x1 + 4, chart.chartArea.top + 12);
        ctx.restore();
      }
    }]
  });
}

// Chart 6: AI Exposure vs Automation Scatter
function createExposureChart() {
  const d = DATA.exposure.vs_automation;
  const pts = d.points;
  const datasets = [
    { label: 'Low Risk', color: '#00ffe7', risk: 'Low' },
    { label: 'Medium Risk', color: '#ffaa00', risk: 'Medium' },
    { label: 'High Risk', color: '#ff3b3b', risk: 'High' }
  ].map(g => ({
    label: g.label,
    data: pts.filter(p => p.risk === g.risk).map(p => ({ x: p.exposure, y: p.automation, job: p.job })),
    backgroundColor: g.color + 'CC',
    borderColor: g.color,
    pointRadius: 8,
    pointHoverRadius: 12
  }));

  new Chart(document.getElementById('chartExposure'), {
    type: 'scatter',
    data: { datasets },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: {
        x: { min: 0.4, max: 0.6, title: { display: true, text: 'AI Exposure Index', font: { family: "'Orbitron'" } }, grid: { color: gridColor }, ticks: { callback: v => (v * 100).toFixed(0) + '%' } },
        y: { min: 0, max: 1, title: { display: true, text: 'Automation Probability 2030', font: { family: "'Orbitron'" } }, grid: { color: gridColor }, ticks: { callback: v => (v * 100) + '%' } }
      },
      plugins: {
        tooltip: { ...tooltipStyle, callbacks: { label: ctx => ctx.raw.job + ': Exp ' + (ctx.raw.x * 100).toFixed(1) + '% | Auto ' + (ctx.raw.y * 100).toFixed(1) + '%' } },
        legend: { labels: { usePointStyle: true, pointStyle: 'circle', font: { family: "'Rajdhani'" } } }
      }
    },
    plugins: [{
      afterDraw(chart) {
        const { ctx } = chart;
        // Job labels
        chart.data.datasets.forEach(ds => {
          const meta = chart.getDatasetMeta(chart.data.datasets.indexOf(ds));
          meta.data.forEach((pt, i) => {
            const job = ds.data[i].job;
            ctx.save();
            ctx.fillStyle = '#7a9ab5';
            ctx.font = "9px 'Rajdhani', sans-serif";
            ctx.textAlign = 'center';
            ctx.fillText(job, pt.x, pt.y + 18);
            ctx.restore();
          });
        });
      }
    }]
  });
}
