// Aggiornamenti: l'app si apre dalla copia sul tablet, senza aspettare la rete. Il service worker scarica la versione nuova
// in silenzio: se l'app è appena aperta e nessuno l'ha toccata si aggiorna da sola, altrimenti lo propone.
export function aggiornamenti(versione, libero, proponi) {
  if (!('serviceWorker' in navigator) || (location.protocol !== 'https:' && !window.PALM_SW)) return;
  const sw = navigator.serviceWorker, t0 = performance.now(); let toccato = false, visto = null; addEventListener('pointerdown', () => { toccato = true; }, { once: true, capture: true });
  const chiedi = w => new Promise(ok => { const c = new MessageChannel(), t = setTimeout(() => ok(null), 3000); c.port1.onmessage = e => { clearTimeout(t); ok(e.data); }; w.postMessage('versione', [c.port2]); });
  sw.addEventListener('controllerchange', async () => { const v = sw.controller && await chiedi(sw.controller); if (v && v !== versione && libero()) location.reload(); });
  const pronto = async w => {
    if (!w || w === visto || w.state !== 'installed') return; visto = w; const v = await chiedi(w), attiva = () => w.postMessage('attiva');
    if (!sw.controller || v === versione || v === null || (!toccato && performance.now() - t0 < 15000 && libero())) attiva(); else proponi(attiva);
  };
  sw.register('sw.js').then(r => {
    pronto(r.waiting); r.addEventListener('updatefound', () => { const w = r.installing; w?.addEventListener('statechange', () => pronto(w)); });
    let t = Date.now(); document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - t > 36e5) { t = Date.now(); r.update().catch(() => {}); } }); // app lasciata aperta per ore
  }).catch(() => {});
}
