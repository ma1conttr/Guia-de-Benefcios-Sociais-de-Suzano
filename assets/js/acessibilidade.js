(() => {
  const principal = document.querySelector('main');
  const secoes = ['municipais', 'federais'].map((id) => document.getElementById(id)).filter(Boolean);
  if (!principal || secoes.length !== 2) return;

  const normalizar = (texto) => (texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const busca = document.createElement('section');
  busca.className = 'busca-assistida';
  busca.setAttribute('aria-labelledby', 'busca-assistida-titulo');
  const titulo = document.createElement('h2');
  titulo.id = 'busca-assistida-titulo';
  titulo.textContent = 'Encontre o que você procura';
  const explicacao = document.createElement('p');
  explicacao.textContent = 'Pesquise pelo nome do benefício ou escreva o que está acontecendo. Você também pode escolher uma situação abaixo.';

  const form = document.createElement('form');
  form.id = 'busca-beneficios-form';
  form.setAttribute('role', 'search');
  const label = document.createElement('label');
  label.htmlFor = 'busca-beneficios';
  label.textContent = 'O que você procura?';
  const linha = document.createElement('div');
  linha.className = 'busca-assistida-linha';
  const campo = document.createElement('input');
  campo.type = 'search';
  campo.id = 'busca-beneficios';
  campo.name = 'q';
  campo.placeholder = 'Ex.: conta de luz, comida ou BPC';
  campo.autocomplete = 'off';
  const limpar = document.createElement('button');
  limpar.type = 'button';
  limpar.className = 'limpar-busca';
  limpar.textContent = 'Limpar busca';
  limpar.hidden = true;
  linha.append(campo, limpar);
  form.append(label, linha);

  const painelSituacoes = document.createElement('details');
  painelSituacoes.className = 'situacoes-recolhiveis';
  const situacoesResumo = document.createElement('summary');
  situacoesResumo.textContent = 'Buscar por situação (opcional)';
  const situacoes = document.createElement('div');
  situacoes.className = 'situacoes';
  situacoes.setAttribute('role', 'group');
  situacoes.setAttribute('aria-label', 'Escolha uma situação para encontrar orientações');
  painelSituacoes.append(situacoesResumo, situacoes);
  const opcoes = [
    ['Minha família tem baixa renda', ['bolsa família', 'cadastro único', 'bpc', 'tarifa social']],
    ['Sou uma pessoa idosa', ['bpc', 'carteira da pessoa idosa', 'proteção à pessoa idosa']],
    ['Sou uma pessoa com deficiência', ['bpc', 'proteção à pessoa idosa e à pessoa com deficiência']],
    ['Estou grávida ou tenho filhos', ['benefícios eventuais', 'bolsa família', 'pé-de-meia']],
    ['Estou sem trabalho', ['cadastro único', 'bolsa família', 'auxílio por incapacidade']],
    ['Preciso de alimentos', ['apoio alimentar']],
    ['Preciso de ajuda com moradia', ['minha casa, minha vida']],
    ['Estou passando por violência', ['creas']],
    ['A conta de luz está difícil de pagar', ['tarifa social de energia elétrica']],
  ];
  let termosDaSituacao = [];
  opcoes.forEach(([texto, termos]) => {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'situacao';
    botao.textContent = texto;
    botao.addEventListener('click', () => {
      termosDaSituacao = termos.map(normalizar);
      campo.value = texto;
      atualizar();
      painelSituacoes.open = false;
      irParaResultado();
    });
    situacoes.append(botao);
  });

  const aviso = document.createElement('p');
  aviso.className = 'aviso-busca';
  aviso.textContent = 'A busca ajuda a encontrar informações. Ela não confirma que a pessoa tem direito ao benefício nem garante concessão.';
  const resultado = document.createElement('p');
  resultado.className = 'resultado-busca';
  resultado.id = 'resultado-busca';
  resultado.setAttribute('role', 'status');
  resultado.setAttribute('aria-live', 'polite');
  resultado.textContent = 'Escolha uma situação ou pesquise uma palavra.';
  busca.append(titulo, explicacao, form, painelSituacoes, resultado, aviso);

  const toc = principal.querySelector('.toc');
  toc?.remove();
  const municipal = principal.querySelector('#municipais');
  const federal = principal.querySelector('#federais');
  if (municipal && federal) federal.before(municipal);
  principal.insertBefore(busca, principal.querySelector('#papel') || secoes[1].nextSibling);

  const grupos = secoes.map((secao) => {
    const cards = secao.querySelector('.cards');
    if (!cards) return null;
    const quantidade = cards.querySelectorAll('.card').length;
    const detalhes = document.createElement('details');
    detalhes.className = 'grupo-beneficios';
    const resumo = document.createElement('summary');
    const nome = secao.id === 'municipais' ? 'benefícios e serviços de Suzano' : 'programas federais';
    resumo.append(document.createTextNode(`Ver ${nome} (${quantidade})`));
    const mostrarCategoria = document.createElement('button');
    mostrarCategoria.type = 'button';
    mostrarCategoria.className = 'ver-todos-grupo';
    mostrarCategoria.hidden = true;
    mostrarCategoria.textContent = `Ver todos os ${quantidade} ${nome}`;
    mostrarCategoria.addEventListener('click', () => {
      campo.value = '';
      termosDaSituacao = [];
      atualizar();
      grupos.forEach((grupo) => { grupo.open = grupo === detalhes; });
      resumo.scrollIntoView({ behavior: 'auto', block: 'start' });
      resumo.focus({ preventScroll: true });
    });
    detalhes.append(resumo, cards, mostrarCategoria);
    secao.append(detalhes);
    return detalhes;
  }).filter(Boolean);

  const aliases = [
    [/\b(loas|bpc)\b/, ['bpc']],
    [/\b(vale gas|gas de cozinha|botijao)\b/, ['gás do povo']],
    [/\b(conta de luz|energia cara|luz cara)\b/, ['tarifa social de energia elétrica']],
    [/\b(auxilio doenca|auxilio-doenca)\b/, ['auxílio por incapacidade temporária']],
    [/\b(enterro|funeral|morte na familia|falecimento)\b/, ['benefícios eventuais']],
    [/\b(fome|sem comida|falta de comida)\b/, ['apoio alimentar']],
    [/\b(casa propria|preciso de moradia|moradia)\b/, ['minha casa, minha vida']],
  ];

  const cartoes = secoes.flatMap((secao) => [...secao.querySelectorAll('.card')]);
  function irParaResultado() {
    const primeiro = cartoes.find((cartao) => !cartao.hidden);
    if (!primeiro) return;
    const alvo = primeiro.querySelector('h3') || primeiro;
    alvo.setAttribute('tabindex', '-1');
    alvo.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    alvo.focus({ preventScroll: true });
  }

  function atualizar() {
    const termo = normalizar(campo.value);
    const termos = [termo, ...termosDaSituacao];
    aliases.forEach(([regra, destino]) => { if (regra.test(termo)) termos.push(...destino.map(normalizar)); });
    const validos = termos.filter(Boolean);
    let encontrados = 0;
    cartoes.forEach((cartao) => {
      const texto = normalizar(cartao.textContent);
      const mostrar = !validos.length || validos.some((item) => texto.includes(item));
      cartao.hidden = !mostrar;
      if (mostrar) encontrados += 1;
    });
    grupos.forEach((grupo) => {
      grupo.open = Boolean(validos.length);
      const cartoesDoGrupo = [...grupo.querySelectorAll('.card')];
      const encontradosNoGrupo = cartoesDoGrupo.filter((cartao) => !cartao.hidden).length;
      const mostrarCategoria = grupo.querySelector('.ver-todos-grupo');
      mostrarCategoria.hidden = !validos.length || !encontradosNoGrupo || encontradosNoGrupo === cartoesDoGrupo.length;
    });
    limpar.hidden = !campo.value;
    if (!validos.length) resultado.textContent = 'Escolha uma situação ou pesquise uma palavra.';
    else if (!encontrados) resultado.textContent = 'Nenhuma informação encontrada. Tente outra palavra ou veja as categorias abaixo.';
    else resultado.textContent = `${encontrados} ${encontrados === 1 ? 'informação encontrada' : 'informações encontradas'}. Confira os detalhes e a fonte oficial.`;
  }

  form.addEventListener('submit', (evento) => { evento.preventDefault(); campo.blur(); irParaResultado(); });
  campo.addEventListener('input', () => { termosDaSituacao = []; atualizar(); });
  limpar.addEventListener('click', () => { campo.value = ''; termosDaSituacao = []; atualizar(); campo.focus(); });
  verListaCompleta.addEventListener('click', () => {
    const abertas = grupos.filter((grupo) => [...grupo.querySelectorAll('.card')].some((cartao) => !cartao.hidden));
    campo.value = '';
    termosDaSituacao = [];
    atualizar();
    grupos.forEach((grupo) => { grupo.open = abertas.includes(grupo); });
    const resumo = abertas[0]?.querySelector('summary');
    resumo?.scrollIntoView({ behavior: 'auto', block: 'start' });
    resumo?.focus({ preventScroll: true });
  });
  atualizar();
})();
