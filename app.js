async function loadSignals(){
  const res = await fetch('GoldScalpAI_App.json');
  const data = await res.json();

  let html = '';

  data.signals.forEach(s=>{
    html += `
    <div class="card">
      <h3 class="${s.type.toLowerCase()}">${s.type} ${s.symbol}</h3>
      <p>Entry: ${s.entry}</p>
      <p>SL: ${s.sl}</p>
      <p>TP: ${s.tp}</p>
      <p>${s.reason}</p>
    </div>`;
  });

  document.getElementById('container').innerHTML = html;
}

loadSignals();
setInterval(loadSignals,5000);
