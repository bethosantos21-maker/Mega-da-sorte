const amount = document.getElementById('amount');
const run = document.getElementById('run');
const stats = document.getElementById('stats');
const chart = document.getElementById('chart');
const total = document.getElementById('total');

function simulate(n) {
  const counts = Array(61).fill(0);
  for (let i = 0; i < n; i++) counts[1 + Math.floor(Math.random() * 60)]++;
  const max = Math.max(...counts.slice(1));
  const used = counts.slice(1).filter(x => x > 0).length;
  const mean = n / 60;
  const variance = counts.slice(1).reduce((s, x) => s + (x - mean) ** 2, 0) / 60;
  const sd = Math.sqrt(variance);

  total.textContent = n.toLocaleString('pt-BR') + ' observações';
  stats.innerHTML = `
    <div class="stat"><b>${used}</b><span>valores que apareceram</span></div>
    <div class="stat"><b>${max}</b><span>maior frequência</span></div>
    <div class="stat"><b>${sd.toFixed(2).replace('.', ',')}</b><span>desvio-padrão das frequências</span></div>`;
  chart.innerHTML = '';
  counts.slice(1).forEach((count, i) => {
    const height = max ? Math.max(2, count / max * 100) : 0;
    const item = document.createElement('div');
    item.className = 'bar-item';
    item.innerHTML = `<div class="bar-track"><div class="bar" style="height:${height}%"></div></div><strong>${String(i + 1).padStart(2, '0')}</strong>${count}`;
    chart.appendChild(item);
  });
}
run.addEventListener('click', () => simulate(Number(amount.value)));
