// 21-versoes.js — V67: versões guardadas na nuvem (backup automático) e restauração pelo próprio app.
// Funções do banco: dados_versoes_listar('nutri') e dados_versoes_restaurar('nutri', id).
// A restauração guarda antes a versão atual (motivo antes_restaurar), então pode ser desfeita.
"use strict";
(self.__mods=self.__mods||{})['21-versoes.js']='V67';

  const VERSAO_MOTIVO = {
    atual: 'Versão atual', periodico: 'Cópia automática', inicial: 'Primeira cópia',
    encolheu: 'Antes de uma redução grande', antes_restaurar: 'Antes de uma restauração'
  };
  const VERSAO_ROTULOS = [['registros', 'registros', 'registro'], ['treinos', 'treinos', 'treino'], ['medidas', 'medidas', 'medida'], ['bio', 'bioimpedâncias', 'bioimpedância']];
  let versoesLista = [];

  function versaoQuando(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' às ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }
  function versaoResumo(r, atual) {
    return VERSAO_ROTULOS.map(([k, pl, sg]) => {
      const n = Number((r || {})[k] || 0), a = atual ? Number(atual[k] || 0) : null;
      const dif = a === null || n === a ? '' : ` <span class="${n < a ? 'text-red-600' : 'text-emerald-700'}">(${n > a ? '+' : ''}${n - a})</span>`;
      return `${n} ${n === 1 ? sg : pl}${dif}`;
    }).join(' · ');
  }

  async function carregarVersoes() {
    const box = $('#versoes-lista');
    if (!supabaseClient || !supabaseUser) { box.innerHTML = '<p class="text-xs text-slate-500">Entre na sua conta para ver as versões guardadas.</p>'; return; }
    box.innerHTML = '<p class="text-xs text-slate-500">Carregando…</p>';
    const { data, error } = await supabaseClient.rpc('dados_versoes_listar', { p_app: 'nutri' });
    if (error) { box.innerHTML = `<p class="text-xs text-red-600">Não foi possível carregar: ${esc(error.message)}</p>`; return; }
    versoesLista = data || [];
    const atual = versoesLista.find(v => v.motivo === 'atual');
    const outras = versoesLista.filter(v => v.motivo !== 'atual');
    if (!outras.length) { box.innerHTML = '<p class="text-xs text-slate-500">Ainda não há versões guardadas. A primeira cópia automática aparece depois de algumas horas de uso.</p>'; return; }
    box.innerHTML = (atual ? `<div class="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs"><b class="text-emerald-800">${VERSAO_MOTIVO.atual}</b> · ${versaoQuando(atual.guardado_em)}<div class="text-slate-600 mt-0.5">${versaoResumo(atual.resumo)}</div></div>` : '') +
      outras.map(v => `<div class="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs">
        <div class="flex-1 min-w-[200px]"><b class="text-slate-800">${versaoQuando(v.guardado_em)}</b> · <span class="text-slate-500">${esc(VERSAO_MOTIVO[v.motivo] || v.motivo)}</span>
          <div class="text-slate-600 mt-0.5">${versaoResumo(v.resumo, atual && atual.resumo)}</div></div>
        <button type="button" data-restaurar="${v.id}" class="px-3 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 font-semibold text-slate-700 min-h-[40px]">Restaurar</button></div>`).join('');
  }

  async function restaurarVersao(id) {
    const v = versoesLista.find(x => String(x.id) === String(id)); if (!v) return;
    const ok = await CoreDialog.confirm({
      title: 'Restaurar versão',
      message: `Substituir os dados atuais pela versão de ${versaoQuando(v.guardado_em)}?\n\n${versaoResumo(v.resumo).replace(/<[^>]+>/g, '')}\n\nA versão atual fica guardada nesta lista, e você pode voltar a ela depois. Os outros aparelhos recebem a versão restaurada sozinhos.`,
      ok: 'Restaurar', danger: true
    });
    if (!ok) return;
    try {
      // Envia antes o que ainda não subiu, para a cópia "antes da restauração" ficar completa.
      const pendente = () => supabaseLocalDirty || supabaseSaveInFlight || localStorage.getItem(STORAGE_KEY + '_pending_sync') === '1';
      if (pendente()) { await syncSupabaseNow(false); await new Promise(r => setTimeout(r, 300)); }
      if (pendente()) { showToast('Há alterações ainda não sincronizadas. Toque em "Sincronizar agora" e tente de novo.'); return; }
      const { data, error } = await supabaseClient.rpc('dados_versoes_restaurar', { p_app: 'nutri', p_id: Number(id) });
      if (error) throw error;
      state = data.data || {}; if (!state.metas) state.metas = defaultMetas;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      salvarBaseSync(data.data);
      supabaseLastRemoteUpdatedAt = data.updated_at;
      localStorage.setItem('nutri_last_successful_sync', data.updated_at);
      localStorage.removeItem(STORAGE_KEY + '_pending_sync');
      supabaseLocalDirty = false;
      try { refreshAll(); } catch (e) { console.warn('Atualização da tela após restaurar:', e); } // os dados já estão restaurados e salvos
      showToast('Versão restaurada. A anterior ficou guardada na lista.');
      carregarVersoes();
    } catch (err) {
      showToast('Não foi possível restaurar: ' + (err.message || err));
    }
  }

  $('#btn-versoes').onclick = () => { $('#versoes-box').classList.remove('hidden'); carregarVersoes(); };
  $('#versoes-lista').onclick = e => { const b = e.target.closest('[data-restaurar]'); if (b) restaurarVersao(b.dataset.restaurar); };
