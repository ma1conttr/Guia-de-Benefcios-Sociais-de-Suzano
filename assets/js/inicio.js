import { el, carregarDados, falhou } from './comum.js';

const lista = document.querySelector('#categorias');
try {
  const { categorias } = await carregarDados();
  lista.replaceChildren(...categorias.map(c =>
    el('li', {}, el('a', { class: 'item', href: `beneficios.html?categoria=${c.id}` }, c.nome))));
} catch (erro) { console.error(erro); falhou(lista); }
