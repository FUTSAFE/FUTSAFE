/* pagina temporanea: prova del servizio vero con un atleta finto */
const C = window.FUTSAFE, E = document.getElementById('esito'), di = (n, r, t) => { E.textContent += n + ' (' + Math.round(performance.now() - t) + ' ms): ' + JSON.stringify(r) + '\n\n'; };
const manda = async (n, q) => { const t = performance.now(); const r = await (await fetch(C.servizio, { method: 'POST', body: JSON.stringify(q), credentials: 'omit' })).json(); const v = { ...r }; delete v.token; di(n, v, t); return r; };
document.getElementById('via').addEventListener('click', async ev => {
  ev.target.disabled = true;
  try {
    const [sq, codice] = location.hash.slice(1).split('.'), pin = String(1000 + crypto.getRandomValues(new Uint16Array(1))[0] % 9000), oggi = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' }), rif = x => 'collaudo' + x + Date.now();
    await manda('codice sbagliato', { azione: 'registra', squadra: sq, codice: 'XXXXXX' });
    const r = await manda('registrazione', { azione: 'registra', squadra: sq, codice, nome: 'Collaudo', cognome: 'Prova', anno: 1998, peso: '72,5', altezza: 180, ora: '23:30', ore: 7.5, qualita: 'bene', pin, consenso: true, infortuni: 'si', elencoInfortuni: [{ area: 'caviglia', lato: 'dx', vista: 'davanti', anno: 2024, stop: 3, tipo: 'legamento', nota: 'prova' }, { area: 'coscia', lato: 'sx', vista: 'dietro', anno: 2025, stop: 4, tipo: 'muscolo' }], patologie: 'no' });
    if (!r.ok) return; const m = q => ({ ...q, id: r.id, token: r.token });
    await manda('allenamento', m({ azione: 'seduta', data: oggi, tipo: 'Allenamento', minuti: 90, rpe: 5, rif: rif('a') }));
    await manda('partita', m({ azione: 'seduta', data: oggi, tipo: 'Partita', minuti: 25, rpe: 0.5, rif: rif('p') }));
    await manda('tre salti', m({ azione: 'cmj', salti: [34.2, 35, 34.6], rif: rif('c') }));
    await manda('salti due volte', m({ azione: 'cmj', salti: [30, 30, 30], rif: rif('d') }));
    await manda('stato', m({ azione: 'home' }));
    E.textContent += 'FINE';
  } catch (x) { E.textContent += 'ERRORE ' + x; }
});
