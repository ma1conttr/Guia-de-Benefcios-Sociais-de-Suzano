import { el, carregarDados, normalizar, selos, falhou } from './comum.js';

const form = document.querySelector('#filtros');
const resultado = document.querySelector('#resultado');
const contagem = document.querySelector('#contagem');

try {
  const { categorias, beneficios } = await carregarDados();
  form.categoria.append(...categorias.map(c => el('option', { value: c.id }, c.nome)));
  const parametros = new URLSearchParams(location.search);
  for (const campo of ['q', 'categoria', 'esfera']) form[campo].value = parametros.get(campo) ?? '';

  const mostrar = () => {
    const termos = normalizar(form.q.value).split(/\s+/).filter(Boolean);
    const achados = beneficios.filter(b => {
      const texto = normalizar([b.nome, b.descricao, ...(b.palavrasChave ?? [])].join(' '));
      return termos.every(t => texto.includes(t))
        && (!form.categoria.value || b.categorias.includes(form.categoria.value))
        && (!form.esfera.value || b.esfera === form.esfera.value);
    }).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

    contagem.textContent = beneficios.length === 0
      ? 'Ainda não há benefícios cadastrados. Os cadastros entram após a conferência nas fontes oficiais.'
      : achados.length === 0 ? 'Nenhum benefício encontrado. Tente outra palavra ou retire um filtro.'
      : `${achados.length} benefício(s) encontrado(s).`;
    resultado.replaceChildren(...achados.map(b => el('li', {},
      el('a', { class: 'cartao', href: `beneficio.html?id=${encodeURIComponent(b.id)}` },
        el('strong', {}, b.nome), el('p', {}, b.descricao ?? ''), selos(b)))));
  };
  form.addEventListener('input', mostrar);
  form.addEventListener('submit', e => { e.preventDefault(); mostrar(); });
  mostrar();
} catch (erro) { console.error(erro); falhou(resultado); }
