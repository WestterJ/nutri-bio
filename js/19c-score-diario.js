// 19c-score-diario.js — V53/V54/V55 (contexto do dia, Score do dia e da semana): score (0 a 100) das refeições lançadas no Diário, com a mesma conta do Cardápio.
// Aparece na tabela do Diário, no formulário (recalculado ao digitar e quando Texto IA/Foto IA preenchem) e como média nos cartões do topo.
"use strict";
(self.__mods=self.__mods||{})['19c-score-diario.js']='V61';
(function () {
  const COR = { 'Ótima': 'bg-emerald-100 text-emerald-800 border-emerald-300', 'Boa': 'bg-sky-100 text-sky-800 border-sky-300', 'Regular': 'bg-amber-100 text-amber-800 border-amber-300', 'Fraca': 'bg-red-100 text-red-800 border-red-300' };
  const slotsBase = () => {
    const on = (state.cardapio && state.cardapio.cfg && state.cardapio.cfg.slotsOn) || { cafe: true, almoco: true, lancheT: true, jantar: true };
    const lista = ['cafe', 'lancheM', 'almoco', 'lancheT', 'jantar'].filter(id => on[id]);
    return lista.length ? lista : undefined;
  };
  const objetivoAtual = () => (state.metas && state.metas.objetivo) || 'manutencao';
  // V55: totais do dia (por data) — cache zerado a cada renderização do Diário
  let _dias = null;
  window.scoreResetCache = () => { _dias = null; };
  const diasMap = () => {
    if (_dias) return _dias; _dias = {}; const hoje = hojeLocal();
    (state.registros || []).forEach(r => { if (!r || !r.data || !(+r.calorias > 0)) return; const d = (_dias[r.data] = _dias[r.data] || { kcal: 0, prot: 0, nomes: new Set() }); d.kcal += +r.calorias || 0; d.prot += +r.proteinas || 0; d.nomes.add(r.refeicao); });
    (state.registros || []).forEach(r => { if (r && r.data && +r.calorias > 0 && _dias[r.data]) (_dias[r.data].lista = _dias[r.data].lista || []).push(r); });
    Object.keys(_dias).forEach(k => { const d = _dias[k], pr = ['Café da Manhã', 'Almoço', 'Jantar'].filter(n => d.nomes.has(n)).length; d.fechado = k < hoje && pr >= 3; });
    return _dias;
  };
  window.scoreRegistro = function (r, diaExtra) {
    const M = window.CardapioMotor; if (!M || !r) return null;
    try {
      let dia = diaExtra || null;
      if (!dia && r.data) {
        const d = diasMap()[r.data];
        // V59: hoje (em andamento) — nota de calorias considera o orçamento que sobra no dia
        dia = d && r.data === hojeLocal() ? { kcal: d.kcal, prot: d.prot, fechado: false, andamento: true, outrosKcal: d.kcal - (+r.calorias || 0), slotsFeitos: (d.lista || []).filter(x => x !== r).map(x => M.SLOT_POR_REFEICAO[x.refeicao]) } : d;
      }
      return M.pontuarRegistro(r, state.metas || {}, objetivoAtual(), slotsBase(), dia);
    } catch (e) { console.warn('Score não calculado:', e); return null; }
  };
  // V55: cartões "Score do dia" e "Score da semana"
  window.scoreCardsHtml = function () {
    const M = window.CardapioMotor; if (!M) return '';
    try {
      const hoje = hojeLocal(), metas = state.metas || {}, ob = objetivoAtual(), sb = slotsBase();
      const porData = {}; (state.registros || []).forEach(r => { if (r && r.data) (porData[r.data] = porData[r.data] || []).push(r); });
      const info = d => M.infoDia(porData[d] || [], d, hoje, metas, ob, sb);
      let ultimo = null; for (let i = 1; i <= 7 && !ultimo; i++) { const x = info(M.somaDias(hoje, -i)); if (x.estado === 'fechado') ultimo = x; }
      const h = info(hoje);
      const cor = sc => ({ 'Ótima': 'text-emerald-700', 'Boa': 'text-sky-700', 'Regular': 'text-amber-700', 'Fraca': 'text-red-700' }[M.faixa(sc)] || 'text-slate-500');
      const dBr = d => { const [y, m, dd] = d.split('-'); return dd + '/' + m; };
      const hojeTxt = h.estado === 'vazio' ? 'Hoje: sem lançamentos ainda' : `Hoje: em andamento — ${h.pctK}% das kcal · ${h.pctP}% da proteína${h.principais < 3 ? ` · faltam ${3 - h.principais} refeição(ões) principal(is)` : ''}`;
      const hojeCurto = h.estado === 'vazio' ? 'hoje: sem lançamentos' : `hoje: ${h.pctK}% · ${h.pctP}%`;
      const sem = M.scoreSemana(state.registros, hoje, metas, ob, sb);
      const delta = sem.delta === null ? '' : ` · ${sem.delta > 0 ? '▲' : sem.delta < 0 ? '▼' : '='} ${Math.abs(sem.delta)} vs semana anterior`;
      const tipDia = `Nota do último dia FECHADO (data passada com café, almoço e jantar lançados): média das refeições + encaixe do dia em calorias e proteína. ${ultimo ? `Último dia fechado: ${dBr(ultimo.data)} · ${ultimo.kcal} kcal · ${ultimo.prot} g de proteína. ` : 'Nenhum dia fechado nos últimos 7 dias. '}${hojeTxt}.`;
      const tipSem = `Média dos dias fechados dos últimos 7 dias (até ontem): ${sem.n} de 7 dias fechados${sem.parcial && sem.n ? ' (parcial)' : ''}${delta}. É uma nota própria: não altera a nota das refeições nem a do dia.`;
      return `
      <div class="kpi-card bg-white border border-slate-200 p-4 rounded-2xl shadow-sm border-l-4 border-l-teal-600" title="${esc(tipDia)}">
        <span class="text-xs font-semibold text-slate-600 uppercase tracking-wider">Score do Dia</span>
        <div class="text-2xl font-bold text-slate-800 mt-1">${ultimo ? ultimo.score : '—'} <span class="text-sm font-semibold ${ultimo ? cor(ultimo.score) : ''}">${ultimo ? M.faixa(ultimo.score) : ''}</span></div>
        <span class="text-xs text-slate-600 font-medium block">${ultimo ? dBr(ultimo.data) + ' · fechado' : 'sem dia fechado'}</span>
        <span class="text-[11px] text-slate-500 block">${hojeCurto}</span>
      </div>
      <div class="kpi-card bg-white border border-slate-200 p-4 rounded-2xl shadow-sm border-l-4 border-l-indigo-600" title="${esc(tipSem)}">
        <span class="text-xs font-semibold text-slate-600 uppercase tracking-wider">Score da Semana</span>
        <div class="text-2xl font-bold text-slate-800 mt-1">${sem.score === null ? '—' : sem.score} <span class="text-sm font-semibold ${sem.score === null ? '' : cor(sem.score)}">${sem.score === null ? '' : M.faixa(sem.score)}</span></div>
        <span class="text-xs text-slate-600 font-medium block">${sem.n}/7 dias${sem.parcial && sem.n ? ' (parcial)' : ''}</span>
        <span class="text-[11px] text-slate-500 block">${sem.delta === null ? 'até ontem' : (sem.delta > 0 ? '▲ ' : sem.delta < 0 ? '▼ ' : '= ') + Math.abs(sem.delta) + ' vs anterior'}</span>
      </div>`;
    } catch (e) { console.warn('Cartões de score não calculados:', e); return ''; }
  };
  window.scoreFaixa = s => window.CardapioMotor ? window.CardapioMotor.faixa(s) : '';
  window.scoreBadge = function (res) {
    if (!res) return '<span class="text-xs text-slate-400" title="Sem calorias estimadas, ou tipo de refeição sem score (Ceia)">—</span>';
    const f = window.scoreFaixa(res.score);
    return `<span class="inline-flex items-center gap-1 border rounded-full px-2 py-0.5 text-xs font-bold whitespace-nowrap ${COR[f]}" title="${esc(res.motivos.join(' '))}">${res.score} · ${f}</span>`;
  };
  window.atualizarScoreRegistro = function () {
    const box = document.getElementById('reg-score'); if (!box) return;
    const n = id => parseFloat(document.getElementById(id).value) || 0;
    const r = { refeicao: $('#reg-refeicao').value, alimentos: $('#reg-alimentos').value, calorias: n('reg-calorias'), proteinas: n('reg-proteinas'), carboidratos: n('reg-carboidratos'), gorduras: n('reg-gorduras') };
    const data = (document.getElementById('reg-data') || {}).value, idEd = (document.getElementById('reg-id') || {}).value;
    let dia = null;
    if (data && r.calorias > 0) {
      const outros = (state.registros || []).filter(x => x.data === data && x.id !== idEd && +x.calorias > 0), nomes = new Set(outros.map(x => x.refeicao)); nomes.add(r.refeicao);
      const hojeF = data === hojeLocal();
      dia = { andamento: hojeF, slotsFeitos: outros.map(x => window.CardapioMotor.SLOT_POR_REFEICAO[x.refeicao]), outrosKcal: outros.reduce((a, x) => a + (+x.calorias || 0), 0), kcal: outros.reduce((a, x) => a + (+x.calorias || 0), 0) + r.calorias, prot: outros.reduce((a, x) => a + (+x.proteinas || 0), 0) + r.proteinas, fechado: data < hojeLocal() && ['Café da Manhã', 'Almoço', 'Jantar'].every(n => nomes.has(n)) };
    }
    const res = window.scoreRegistro(r, dia);
    if (!res) { box.innerHTML = `<span class="text-xs text-slate-500">${r.refeicao === 'Ceia' ? 'O score não se aplica à Ceia.' : 'O score aparece quando houver calorias estimadas (digite ou use Texto IA / Foto IA).'}</span>`; return; }
    const p = res.partes;
    const M = window.CardapioMotor; let sug = null;
    try { sug = res.score < 90 ? M.sugerirMelhorias(r, state.metas || {}, objetivoAtual(), slotsBase(), M.habitosCat(state.registros.filter(x => x.id !== idEd), hojeLocal(), 90, r.refeicao), dia) : null; } catch (e) { console.warn('Sugestões não calculadas:', e); }
    const nPrinc = sug ? sug.sugestoes.length : 0, outras = sug && sug.outras ? sug.outras : [];
    sugAtuais = sug ? sug.sugestoes.concat(outras) : [];
    const ROT = { habito: 'você come com frequência nesta refeição', plano: 'do plano para esta refeição', ja: 'você já comeu nesta refeição', geral: 'opção geral' };
    const linhaDe = (s, i) => s.tipo === 'trocar'
      ? `<div class="flex items-center gap-2 py-1"><div class="flex-1 min-w-0"><div class="font-semibold text-slate-800">${esc(s.nome)}</div><div class="text-[11px] text-slate-500 break-words">${esc(s.texto)}</div></div><span class="text-[11px] font-bold text-emerald-700 whitespace-nowrap">${res.score} → ~${s.novoScore}</span><button type="button" data-sug="${i}" class="px-2 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold">Trocar</button></div>`
      : `<div class="flex items-center gap-2 py-1"><div class="flex-1 min-w-0"><div class="font-semibold text-slate-800">${esc(s.texto)}</div><div class="text-[11px] text-slate-500">+${s.dKcal} kcal · +${Math.round(s.dProt)} g prot · <span class="${s.origem === 'habito' ? 'text-emerald-700 font-semibold' : ''}">${ROT[s.origem]}</span></div></div><span class="text-[11px] font-bold text-emerald-700 whitespace-nowrap">${res.score} → ~${s.novoScore}</span><button type="button" data-sug="${i}" class="px-2 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold">Adicionar</button></div>`;
    const linhas = sugAtuais.slice(0, nPrinc).map(linhaDe).join('');
    const maisLinhas = outras.map((s, j) => linhaDe(s, nPrinc + j)).join('');
    const blocoOutros = outras.length ? `<details id="reg-outros" class="mt-1"${abertos.outros ? ' open' : ''}><summary class="cursor-pointer text-[11px] font-semibold text-emerald-700 py-1">Outros (${outras.length} opções)</summary><div class="text-xs divide-y divide-slate-100">${maisLinhas}</div></details>` : '';
    const nAdd = sugAtuais.filter(s => s.tipo === 'adicionar').length;
    const dicas = sug && sug.dicas.length ? `<div class="mt-1 space-y-0.5">${sug.dicas.map(d => `<div class="text-[11px] text-slate-600">💡 ${esc(d)}</div>`).join('')}</div>` : '';
    const resumoSug = `${nPrinc} sugest${nPrinc === 1 ? 'ão' : 'ões'}${nAdd > 0 ? ` · até ~${sug.projecao}` : ''}`;
    const secSug = (linhas || dicas) ? `<details id="reg-sug" class="text-xs text-slate-600 mt-2 border-t border-slate-200 pt-2"${abertos.sug ? ' open' : ''}><summary class="cursor-pointer font-semibold">O que melhorar <span class="font-normal text-slate-500">(${resumoSug})</span></summary><div class="text-[11px] text-slate-500 mt-1">Cada previsão considera só aquele item${nAdd > 1 ? `; todos juntos: ~${sug.projecao}` : ''}.</div><div class="text-xs divide-y divide-slate-100">${linhas}</div>${blocoOutros}${dicas}</details>` : '';
    box.innerHTML = `<div class="flex flex-wrap items-center gap-2"><b class="text-sm text-slate-800">Score da refeição</b>${window.scoreBadge(res)}<span class="text-[11px] text-slate-500">Calorias ${p.calorias}/35 · Proteína ${p.proteina}/30 · Qualidade ${p.qualidade}/20 · Plano ${p.plano}/15</span></div>
      <details id="reg-pq" class="text-xs text-slate-600 mt-1"${abertos.pq ? ' open' : ''}><summary class="cursor-pointer font-semibold">Por quê?</summary><div class="mt-1 space-y-0.5">${res.motivos.map(x => `<div>• ${esc(x)}</div>`).join('')}</div></details>${secSug}`;
  };
  let sugAtuais = [];
  const abertos = { sug: false, pq: false, outros: false };
  // V54: botões "Adicionar" / "Trocar" das sugestões (delegação no bloco do score)
  const boxSug = document.getElementById('reg-score');
  if (boxSug) boxSug.addEventListener('toggle', ev => { if (ev.target.id === 'reg-sug') abertos.sug = ev.target.open; if (ev.target.id === 'reg-pq') abertos.pq = ev.target.open; if (ev.target.id === 'reg-outros') abertos.outros = ev.target.open; }, true);
  if (boxSug) boxSug.addEventListener('click', ev => {
    const b = ev.target.closest('button[data-sug]'); if (!b) return;
    const s = sugAtuais[Number(b.dataset.sug)]; if (!s) return;
    const set = (id, v) => { const e = document.getElementById(id); e.value = v; };
    if (s.tipo === 'trocar') set('reg-alimentos', s.novoAlimentos);
    else {
      const n = id => parseFloat(document.getElementById(id).value) || 0, a = document.getElementById('reg-alimentos').value.trim();
      set('reg-alimentos', (a ? a + ' + ' : '') + s.texto);
      set('reg-calorias', Math.round(n('reg-calorias') + s.dKcal));
      set('reg-proteinas', Math.round((n('reg-proteinas') + s.dProt) * 10) / 10);
      set('reg-carboidratos', Math.round((n('reg-carboidratos') + s.dCarb) * 10) / 10);
      set('reg-gorduras', Math.round((n('reg-gorduras') + s.dGord) * 10) / 10);
    }
    window.atualizarScoreRegistro();
    if (typeof showToast === 'function') showToast(s.tipo === 'trocar' ? 'Fritura trocada. Confira e salve.' : 'Item adicionado. Ajuste a quantidade se precisar.');
  });
  ['#reg-refeicao', '#reg-alimentos', '#reg-calorias', '#reg-proteinas', '#reg-carboidratos', '#reg-gorduras'].forEach(s => {
    const e = document.querySelector(s); if (!e) return;
    e.addEventListener('input', window.atualizarScoreRegistro); e.addEventListener('change', window.atualizarScoreRegistro);
  });
  const dlg = document.getElementById('modal-registro');
  if (dlg) new MutationObserver(() => { if (dlg.open) { abertos.sug = false; abertos.pq = false; abertos.outros = false; window.atualizarScoreRegistro(); } }).observe(dlg, { attributes: true, attributeFilter: ['open'] });
})();
