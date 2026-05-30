/* ===================================================
   CHARTS.JS — Chart.js chart builders
=================================================== */

const CHART_DEFAULTS = {
  color: {
    strength: '#f97316',
    zone2:    '#22d46e',
    hiit:     '#ff4757',
    mobility: '#c084fc',
    balance:  '#38c6f5',
  },
  grid:   'rgba(255,255,255,0.04)',
  text:   '#3d5068',
  textLight: '#7a8ba0',
  bg:     '#0c1218',
  tooltip: {
    bg:      '#111a24',
    title:   '#e8edf5',
    body:    '#7a8ba0',
    border:  '#1a3148',
  },
};

const chartInstances = {};

function destroyChart(id) {
  if (chartInstances[id]) {
    chartInstances[id].destroy();
    delete chartInstances[id];
  }
}

function createFrequencyChart(workouts, days) {
  destroyChart('frequency');
  const ctx = document.getElementById('frequencyChart');
  if (!ctx) return;

  // Build last N days labels + counts
  const labels = [];
  const counts = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    labels.push(days <= 30 ? d.toLocaleDateString('en', {month:'short', day:'numeric'}) : d.toLocaleDateString('en', {month:'short', day:'numeric'}));
    counts.push(workouts.filter(w => w.date === dateStr).length);
  }

  // For longer ranges, group by week
  let finalLabels = labels;
  let finalData = counts;
  if (days > 30) {
    finalLabels = [];
    finalData = [];
    for (let i = 0; i < labels.length; i += 7) {
      const weekLabel = labels[i];
      const weekCount = counts.slice(i, i + 7).reduce((a, b) => a + b, 0);
      finalLabels.push(weekLabel);
      finalData.push(weekCount);
    }
  }

  chartInstances['frequency'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: finalLabels,
      datasets: [{
        label: 'Workouts',
        data: finalData,
        backgroundColor: 'rgba(200,245,58,0.35)',
        borderColor: '#c8f53a',
        borderWidth: 1,
        borderRadius: 3,
      }]
    },
    options: chartOptions({ yLabel: 'Workouts', max: Math.max(...(finalData.length ? finalData : [3]), 3) + 1 }),
  });
}

function createPillarChart(workouts) {
  destroyChart('pillar');
  const ctx = document.getElementById('pillarChart');
  if (!ctx) return;

  const pillars = ['strength','zone2','hiit','mobility','balance'];
  const names = ['Strength','Zone 2','HIIT','Mobility','Balance'];
  const data = pillars.map(p => workouts.filter(w => w.pillar === p).reduce((s,w)=>s+(w.duration||0),0));
  const colors = pillars.map(p => CHART_DEFAULTS.color[p]);
  const borders = colors;

  chartInstances['pillar'] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: names,
      datasets: [{
        data,
        backgroundColor: colors.map(c => c + '99'),
        borderColor: borders,
        borderWidth: 2,
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: CHART_DEFAULTS.textLight,
            padding: 14,
            font: { size: 11, family: "'Sora', sans-serif" },
            boxWidth: 10,
            boxHeight: 10,
          }
        },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.label}: ${ctx.raw} min`,
          },
          backgroundColor: CHART_DEFAULTS.tooltip.bg,
          titleColor: CHART_DEFAULTS.tooltip.title,
          bodyColor: CHART_DEFAULTS.tooltip.body,
          borderColor: CHART_DEFAULTS.tooltip.border,
          borderWidth: 1,
          padding: 10,
        }
      }
    }
  });
}

function createVolumeChart(workouts, days) {
  destroyChart('volume');
  const ctx = document.getElementById('volumeChart');
  if (!ctx) return;

  // Group by week
  const weeks = {};
  for (const w of workouts) {
    const d = new Date(w.date);
    const weekStart = new Date(d);
    weekStart.setDate(d.getDate() - d.getDay());
    const key = weekStart.toISOString().split('T')[0];
    if (!weeks[key]) weeks[key] = { strength:0, zone2:0, hiit:0, mobility:0, balance:0 };
    weeks[key][w.pillar] = (weeks[key][w.pillar] || 0) + (w.duration || 0);
  }

  const sortedKeys = Object.keys(weeks).sort().slice(-12);
  const labels = sortedKeys.map(k => {
    const d = new Date(k);
    return d.toLocaleDateString('en', {month:'short', day:'numeric'});
  });

  const pillars = ['strength','zone2','hiit','mobility','balance'];
  const pillarNames = ['Strength','Zone 2','HIIT','Mobility','Balance'];

  const datasets = pillars.map((p, i) => ({
    label: pillarNames[i],
    data: sortedKeys.map(k => weeks[k]?.[p] || 0),
    backgroundColor: CHART_DEFAULTS.color[p] + 'cc',
    borderColor: CHART_DEFAULTS.color[p],
    borderWidth: 1,
    borderRadius: 3,
    stack: 'stack0',
  }));

  chartInstances['volume'] = new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets },
    options: {
      ...chartOptions({ yLabel: 'Minutes', stacked: true }),
      plugins: {
        ...chartOptions({ yLabel: 'Minutes' }).plugins,
        legend: {
          labels: {
            color: CHART_DEFAULTS.textLight,
            font: { size: 11, family: "'Sora', sans-serif" },
            padding: 12,
            boxWidth: 10,
            boxHeight: 10,
          }
        }
      }
    }
  });
}

function createFeelingChart(workouts) {
  destroyChart('feeling');
  const ctx = document.getElementById('feelingChart');
  if (!ctx) return;

  const withFeeling = workouts.filter(w => w.feeling).sort((a,b) => a.date.localeCompare(b.date)).slice(-20);
  const labels = withFeeling.map(w => new Date(w.date).toLocaleDateString('en', {month:'short', day:'numeric'}));
  const data = withFeeling.map(w => w.feeling);

  chartInstances['feeling'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Feeling',
        data,
        borderColor: '#c084fc',
        backgroundColor: 'rgba(192,132,252,0.08)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#c084fc',
        pointBorderColor: '#0c1218',
        pointBorderWidth: 2,
        pointRadius: 4,
      }]
    },
    options: {
      ...chartOptions({ yLabel: 'Rating', min: 0, max: 6 }),
      scales: {
        ...chartOptions({}).scales,
        y: {
          ...chartOptions({}).scales?.y,
          min: 0, max: 6,
          ticks: {
            color: CHART_DEFAULTS.text,
            callback: v => ['','😞','😐','🙂','😁','🔥'][v] || v,
            font: { size: 14 },
          },
          grid: { color: CHART_DEFAULTS.grid },
        }
      }
    }
  });
}

function createZone2Chart(workouts, days) {
  destroyChart('zone2');
  const ctx = document.getElementById('zone2Chart');
  if (!ctx) return;

  // Group Zone 2 minutes by week
  const weeks = {};
  for (const w of workouts.filter(w2 => w2.pillar === 'zone2')) {
    const d = new Date(w.date);
    const ws = new Date(d);
    ws.setDate(d.getDate() - d.getDay());
    const key = ws.toISOString().split('T')[0];
    weeks[key] = (weeks[key] || 0) + (w.duration || 0);
  }

  const numWeeks = Math.min(12, Math.ceil(days / 7));
  const labels = [];
  const actuals = [];
  const targets = [];
  const target = getTargets().zone2;

  for (let i = numWeeks - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - d.getDay() - i * 7);
    const key = d.toISOString().split('T')[0];
    labels.push(d.toLocaleDateString('en', {month:'short', day:'numeric'}));
    actuals.push(weeks[key] || 0);
    targets.push(target);
  }

  chartInstances['zone2'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Zone 2 (min)',
          data: actuals,
          backgroundColor: 'rgba(34,212,110,0.4)',
          borderColor: '#22d46e',
          borderWidth: 1,
          borderRadius: 3,
        },
        {
          label: `Target (${target} min)`,
          data: targets,
          type: 'line',
          borderColor: '#f5a623',
          borderDash: [6,4],
          borderWidth: 2,
          pointRadius: 0,
          fill: false,
        }
      ]
    },
    options: chartOptions({ yLabel: 'Minutes' }),
  });
}

/* ─── Common chart options ──────────────────────── */
function chartOptions({ yLabel = '', min = 0, max = null, stacked = false } = {}) {
  return {
    responsive: true,
    maintainAspectRatio: true,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: CHART_DEFAULTS.tooltip.bg,
        titleColor: CHART_DEFAULTS.tooltip.title,
        bodyColor: CHART_DEFAULTS.tooltip.body,
        borderColor: CHART_DEFAULTS.tooltip.border,
        borderWidth: 1,
        padding: 10,
        titleFont: { family: "'Rajdhani', sans-serif", size: 13, weight: '700' },
        bodyFont: { family: "'Space Mono', monospace", size: 11 },
      }
    },
    scales: {
      x: {
        stacked,
        ticks: { color: CHART_DEFAULTS.text, font: { size: 10, family: "'Sora', sans-serif" }, maxRotation: 45 },
        grid: { color: CHART_DEFAULTS.grid },
        border: { color: 'transparent' },
      },
      y: {
        stacked,
        min,
        ...(max != null ? { max } : {}),
        ticks: { color: CHART_DEFAULTS.text, font: { size: 10, family: "'Space Mono', monospace" } },
        grid: { color: CHART_DEFAULTS.grid },
        border: { color: 'transparent' },
        title: yLabel ? { display: true, text: yLabel, color: CHART_DEFAULTS.text, font: { size: 10, family: "'Sora', sans-serif" } } : { display: false },
      }
    }
  };
}
