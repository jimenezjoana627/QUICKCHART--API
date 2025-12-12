const typeEl = document.getElementById('type');
const widthEl = document.getElementById('width');
const heightEl = document.getElementById('height');
const configEl = document.getElementById('config');
const renderBtn = document.getElementById('render');
const chartImg = document.getElementById('chart');
const urlEl = document.getElementById('url');
const statusEl = document.getElementById('status');
const toggleBtn = document.getElementById('toggle-config');

const buildUrl = () => {
  const cfgText = configEl.value.trim();
  const cfgObj = Function('"use strict";return (' + cfgText + ')')();
  cfgObj.type = typeEl.value;
  const encoded = encodeURIComponent(JSON.stringify(cfgObj));
  const width = Math.max(100, Number(widthEl.value) || 600);
  const height = Math.max(100, Number(heightEl.value) || 350);
  return `https://quickchart.io/chart?width=${width}&height=${height}&chart=${encoded}`;
};

const render = () => {
  statusEl.textContent = '';
  renderBtn.disabled = true;
  try {
    const url = buildUrl();
    chartImg.src = url;
    urlEl.textContent = url;
  } catch (e) {
    statusEl.textContent = 'Invalid Chart.js config: ' + e.message;
  } finally {
    renderBtn.disabled = false;
  }
};

renderBtn.addEventListener('click', render);
toggleBtn.addEventListener('click', () => {
  const isHidden = configEl.classList.toggle('hidden');
  toggleBtn.textContent = isHidden ? 'Show config' : 'Hide config';
});
typeEl.value = 'radar';
widthEl.value = 600;
heightEl.value = 350;
render();

