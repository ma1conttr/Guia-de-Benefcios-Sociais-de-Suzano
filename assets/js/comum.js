// Cabeçalho, rodapé, leitura dos dados e funções usadas em todas as páginas.
export const ESFERAS = { municipal: 'Municipal', estadual: 'Estadual', federal: 'Federal' };
export const STATUS = { verificado: 'Verificado', pendente: 'Informações pendentes', divergente: 'Fontes divergentes' };

// Cria elementos sem usar innerHTML: o texto dos dados nunca vira código.
export function el(tag, atributos = {}, ...filhos) {
  const no = document.createElement(tag);
  for (const [nome, valor] of Object.entries(atributos)) no.setAttribute(nome, valor);
  no.append(...filhos.filter(f => f !== null && f !== undefined && f !== false));
  return no;
}

export const normalizar = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

async function lerJson(caminho) {
  const resposta = await fetch(caminho, { cache: 'no-cache' });
  if (!resposta.ok) throw new Error(`Falha ao ler ${caminho}`);
  return resposta.json();
}

export async function carregarDados() {
  const [categorias, municipios, federal, estado] = await Promise.all(
    ['dados/categorias.json', 'dados/municipios.json', 'dados/federal.json', 'dados/estado-sp.json'].map(lerJson));
  const locais = await Promise.all(municipios.map(m => lerJson(`dados/municipios/${m.id}.json`)));
  const beneficios = [federal, estado, ...locais].flatMap(a => a.beneficios);
  // Atendimento local de programas estaduais e federais, com fontes próprias.
  const atendimentos = locais.flatMap(l => l.atendimentos.map(a => ({ ...a, municipio: l.nome })));
  return { categorias, beneficios, atendimentos };
}

export const hoje = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });
export const data = iso => iso ? iso.split('-').reverse().join('/') : 'não informada';

export function selos(b) {
  return el('p', {},
    el('span', { class: 'selo' }, ESFERAS[b.esfera]),
    el('span', { class: b.status === 'verificado' ? 'selo' : 'selo alerta' }, STATUS[b.status]),
    b.revisarAte < hoje() && el('span', { class: 'selo alerta' }, 'Precisa ser reconferido'));
}

export function falhou(destino) {
  destino.replaceChildren(el('p', { class: 'alerta-caixa' }, 'Não foi possível carregar as informações. Atualize a página.'));
}

const menu = [['index.html', 'Início'], ['beneficios.html', 'Benefícios'], ['orientacoes.html', 'Orientações'], ['sobre.html', 'Sobre']];
document.body.prepend(
  el('a', { class: 'pular', href: '#conteudo' }, 'Ir para o conteúdo'),
  el('header', {}, el('div', { class: 'caixa' },
    el('a', { class: 'marca', href: 'index.html' }, 'Guia de Benefícios Suzano'),
    el('nav', { 'aria-label': 'Principal' }, ...menu.map(([href, nome]) => el('a', { href }, nome))))),
  el('div', { class: 'aviso' }, el('div', { class: 'caixa' }, 'Guia independente. Não é um site oficial.')));
document.body.append(el('footer', {}, el('div', { class: 'caixa' },
  'Portal informativo: não concede benefícios nem substitui os canais oficiais. Confirme sempre na fonte oficial.')));
