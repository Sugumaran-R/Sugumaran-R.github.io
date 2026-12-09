const markets = [
  ['Delhi NCR', 520, 48.5], ['Mumbai', 150, 19.8], ['Ahmedabad', 132, 11.6],
  ['Bhopal', 59, 9.3], ['Nagpur', 55, 5.7]
];
let metric = 'revenue';
const limit = document.querySelector('#limit');
function renderChart() {
  const revenue = metric === 'revenue';
  const column = revenue ? 1 : 2;
  const list = document.createElement('ul');
  markets.slice(0, Number(limit.value)).forEach((market, index) => {
    const row = document.createElement('li');
    const value = revenue ? '₹' + market[column] + 'M' : market[column] + '%';
    row.innerHTML = '<span></span><div class="track"><i></i></div><b></b>';
    row.firstChild.textContent = market[0];
    row.lastChild.textContent = value;
    row.querySelector('i').style.width = market[column] / markets[0][column] * 100 + '%';
    row.querySelector('i').style.backgroundColor = ['#7951cf','#936ddb','#a783e4','#b89ae9','#c6adf0'][index];
    list.append(row);
  });
  document.querySelector('#chart').replaceChildren(list);
  document.querySelector('#original').href = 'https://github.com/Sugumaran-R/Sales-data-analysis-and-dashboard-management/blob/main/' + (revenue ? 'Sales-key-insight.png' : 'sales-profit-analysis.png');
  document.querySelectorAll('[data-m]').forEach(button => button.setAttribute('aria-pressed', button.dataset.m === metric));
}
document.querySelectorAll('[data-m]').forEach(button => button.onclick = () => { metric = button.dataset.m; renderChart(); });
limit.onchange = renderChart;
renderChart();
const skills = {Preparation:['SQL joins','Subqueries','Pandas','NumPy','Power Query'],Visualization:['Power BI','DAX','Excel charts','Pivot tables'],Validation:['Data cleaning','Cross-checking totals','XLOOKUP']};
const filter = document.querySelector('#filter');
function renderSkills() {
  const names = skills[filter.value] || Object.values(skills).flat();
  document.querySelector('#skilltags').replaceChildren(...names.map(name => { const tag = document.createElement('span'); tag.textContent = name; return tag; }));
}
filter.onchange = renderSkills;
renderSkills();
const mode = document.querySelector('#mode');
function setMode(dark) {
  document.documentElement.classList.toggle('night', dark);
  mode.setAttribute('aria-pressed', dark);
  try { localStorage.setItem('portfolio-dark', String(dark)); } catch {}
}
try { setMode(localStorage.getItem('portfolio-dark') === 'true'); } catch {}
mode.onclick = () => setMode(!document.documentElement.classList.contains('night'));
