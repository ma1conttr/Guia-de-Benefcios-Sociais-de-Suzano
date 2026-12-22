import { el, carregarDados, selos, data, falhou } from './comum.js';

const destino = document.querySelector('#beneficio');
const FALTA = 'Informação não localizada na fonte oficial consultada.';

function conteudo(valor) {
  if (Array.isArray(valor) && valor.length) return el('ul', {}, ...valor.map(v => el('li', {}, v)));
  if (typeof valor === 'string' && valor) return el('p', {}, valor);
  return el('p', { class: 'faltando' }, FALTA);
}

function fontes(lista) {
  return el('ul', {}, ...lista.map(f => el('li', {},
    el('a', { href: f.url, rel: 'noopener' }, f.documento),
    ` (${f.orgao}). Publicado em: ${data(f.publicadoEm)}. Conferido em: ${data(f.conferidoEm)}.`)));
}

try {
  const { beneficios, atendimentos } = await carregarDados();
  const id = new URLSearchParams(location.search).get('id');
  const b = beneficios.find(x => x.id === id);
  if (!b) {
    destino.replaceChildren(el('h1', {}, 'Benefício não encontrado'),
      el('p', {}, el('a', { href: 'beneficios.html' }, 'Ver a lista de benefícios')));
  } else {
    document.title = `${b.nome} | Guia de Benefícios Suzano`;
    const locais = atendimentos.filter(a => a.beneficioId === b.id);
    const secoes = [
      ['o-que-e', 'O que é?', conteudo(b.descricao)],
      ['finalidade', 'Qual é a finalidade?', conteudo(b.finalidade)],
      ['direito', 'Quem tem direito?', el('div', {}, conteudo(b.publicoAlvo), conteudo(b.elegibilidade))],
      ['requisitos', 'Quais são os requisitos?', conteudo(b.requisitos)],
      ['valor', 'Qual é o valor ou auxílio?', conteudo(b.valor)],
      ['solicitar', 'Como solicitar?', conteudo(b.comoSolicitar)],
      ['documentos', 'Quais documentos são necessários?', conteudo(b.documentos)],
      ['atendimento', 'Onde procurar atendimento?', el('div', {}, conteudo(b.atendimento),
        ...locais.map(a => el('div', {}, el('h3', {}, `Em ${a.municipio}`), conteudo(a.locais), fontes(a.fontes))))],
      ['regras', 'Regras importantes', conteudo(b.regras)],
      ['fontes', 'Fonte oficial', el('div', {}, el('p', {}, `Órgão responsável: ${b.orgaoResponsavel}`), fontes(b.fontes))],
    ];
    destino.replaceChildren(
      el('h1', {}, b.nome), selos(b),
      ...(b.divergencias ?? []).map(d => el('p', { class: 'alerta-caixa' }, `Divergência entre fontes: ${d}`)),
      el('nav', { 'aria-label': 'Nesta página' }, ...secoes.map(([ancora, titulo]) => el('a', { href: `#${ancora}` }, titulo))),
      ...secoes.map(([ancora, titulo, corpo]) => el('section', { id: ancora }, el('h2', {}, titulo), corpo)));
  }
} catch (erro) { console.error(erro); falhou(destino); }
