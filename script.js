const state = {
  data: null,
  charts: {}
};

const elements = {
  totalRecords: document.getElementById('totalRecords'),
  survivalRate: document.getElementById('survivalRate'),
  averageAge: document.getElementById('averageAge'),
  classDistribution: document.getElementById('classDistribution'),
  classChart: document.getElementById('classChart'),
  survivalChart: document.getElementById('survivalChart'),
  barChart: document.getElementById('barChart'),
  themeToggle: document.getElementById('themeToggle'),
  refreshBtn: document.getElementById('refreshBtn'),
  printBtn: document.getElementById('printBtn'),
  searchInput: document.getElementById('searchInput'),
  loader: document.getElementById('loader'),
  menuToggle: document.getElementById('menuToggle'),
  sidebar: document.getElementById('sidebar')
};

function init() {
  attachEvents();
  loadDashboardData();
}

function attachEvents() {
  elements.refreshBtn.addEventListener('click', loadDashboardData);
  elements.themeToggle.addEventListener('click', toggleTheme);
  elements.printBtn.addEventListener('click', () => window.print());
  elements.searchInput.addEventListener('input', handleSearch);
  elements.menuToggle.addEventListener('click', toggleSidebar);

  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 760) {
        elements.sidebar.classList.remove('open');
      }
    });
  });
}

async function loadDashboardData() {
  showLoader();

  try {
    const response = await fetch('./analysis/results.json');
    if (!response.ok) throw new Error('Unable to load results.json');
    const data = await response.json();
    state.data = data;
    renderDashboard(data);
    hideLoader();
  } catch (error) {
    console.error(error);
    hideLoader();
    alert('Could not load dashboard data. Please run the Python analysis script first.');
  }
}

function renderDashboard(data) {
  animateValue(elements.totalRecords, data.total_records);
  animateValue(elements.survivalRate, data.survival_rate, '%');
  animateValue(elements.averageAge, data.average_age, ' years');
  elements.classDistribution.textContent = `${data.class_distribution.First} First / ${data.class_distribution.Second} Second / ${data.class_distribution.Third} Third`;

  const classLabels = ['First', 'Second', 'Third'];
  const classValues = [data.class_distribution.First, data.class_distribution.Second, data.class_distribution.Third];
  const survivalValues = [data.survival_rate, 100 - data.survival_rate];

  updateChart('classChart', 'pie', {
    labels: classLabels,
    datasets: [{
      data: classValues,
      backgroundColor: ['#5ed4ff', '#7b61ff', '#39d98a']
    }]
  });

  updateChart('survivalChart', 'doughnut', {
    labels: ['Survived', 'Not Survived'],
    datasets: [{
      data: survivalValues,
      backgroundColor: ['#39d98a', '#ef4444']
    }]
  });

  updateChart('barChart', 'bar', {
    labels: classLabels,
    datasets: [{
      label: 'Passengers',
      data: classValues,
      backgroundColor: ['#5ed4ff', '#7b61ff', '#39d98a']
    }]
  });
}

function updateChart(canvasId, type, config) {
  const ctx = document.getElementById(canvasId);
  if (state.charts[canvasId]) {
    state.charts[canvasId].destroy();
  }

  state.charts[canvasId] = new Chart(ctx, {
    type,
    data: config,
    options: {
      responsive: true,
      animation: {
        duration: 1200,
        easing: 'easeOutQuart'
      },
      plugins: {
        legend: {
          labels: { color: getComputedStyle(document.body).getPropertyValue('--text').trim() }
        }
      },
      scales: type === 'bar' ? {
        y: {
          beginAtZero: true,
          ticks: { color: getComputedStyle(document.body).getPropertyValue('--muted').trim() }
        },
        x: {
          ticks: { color: getComputedStyle(document.body).getPropertyValue('--muted').trim() }
        }
      } : {}
    }
  });
}

function animateValue(element, value, suffix = '') {
  const target = Number(value);
  const duration = 1000;
  const startTime = performance.now();
  const startValue = 0;

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = startValue + (target - startValue) * eased;
    if (suffix === '%') {
      element.textContent = `${current.toFixed(2)}${suffix}`;
    } else if (suffix === ' years') {
      element.textContent = `${current.toFixed(2)}${suffix}`;
    } else {
      element.textContent = `${Math.round(current)}`;
    }

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

function toggleTheme() {
  document.body.classList.toggle('dark');
  elements.themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  Object.values(state.charts).forEach((chart) => chart.update());
}

function toggleSidebar() {
  elements.sidebar.classList.toggle('open');
  document.body.classList.toggle('no-scroll');
}

function handleSearch(event) {
  const query = event.target.value.toLowerCase();
  document.querySelectorAll('.stat-card, .chart-card, .hero-card').forEach((card) => {
    const text = card.textContent.toLowerCase();
    card.style.display = text.includes(query) ? 'block' : 'none';
  });
}

function showLoader() {
  elements.loader.classList.remove('hidden');
  document.body.classList.add('no-scroll');
}

function hideLoader() {
  elements.loader.classList.add('hidden');
  document.body.classList.remove('no-scroll');
}

window.addEventListener('DOMContentLoaded', init);
