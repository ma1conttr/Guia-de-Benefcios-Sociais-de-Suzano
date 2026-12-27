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
    ['Preciso de alimentos', ['alimentos e segurança alimentar']],
    ['Preciso de ajuda com moradia', ['minha casa, minha vida', 'habitação social e aluguel social']],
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
    detalhes.append(resumo, cards);
    secao.append(detalhes);
    return detalhes;
  }).filter(Boolean);

  const aliases = [
    [/\b(loas|bpc)\b/, ['bpc']],
    [/\b(vale gas|gas de cozinha|botijao)\b/, ['gás do povo']],
    [/\b(conta de luz|energia cara|luz cara)\b/, ['tarifa social de energia elétrica']],
    [/\b(auxilio doenca|auxilio-doenca)\b/, ['auxílio por incapacidade temporária']],
    [/\b(enterro|funeral|morte na familia|falecimento)\b/, ['benefícios eventuais']],
    [/\b(fome|sem comida|falta de comida)\b/, ['alimentos e segurança alimentar']],
    [/\b(casa propria|preciso de moradia|moradia)\b/, ['minha casa, minha vida', 'habitação social e aluguel social']],
  ];

  const cartoes = secoes.flatMap((secao) => [...secao.querySelectorAll('.card')]);
  cartoes.forEach((cartao) => {
    const titulo = cartao.querySelector(':scope > h3');
    if (!titulo) return;
    const detalhe = document.createElement('details');
    detalhe.className = 'card-disclosure';
    detalhe.open = false;
    const abrir = document.createElement('summary');
    abrir.className = 'card-title-summary';
    abrir.append(...titulo.childNodes);
    detalhe.append(abrir);
    [...cartao.childNodes].filter((no) => no !== titulo).forEach((no) => detalhe.append(no));

    const voltar = document.createElement('button');
    voltar.type = 'button';
    voltar.className = 'voltar-busca';
    voltar.textContent = 'Voltar à busca';
    voltar.hidden = true;
    voltar.addEventListener('click', () => {
      busca.scrollIntoView({ behavior: 'auto', block: 'start' });
      campo.focus({ preventScroll: true });
    });
    cartao.replaceChildren(detalhe, voltar);
  });
  function irParaResultado() {
    requestAnimationFrame(() => {
      const primeiro = cartoes.find((cartao) => !cartao.hidden);
      if (!primeiro) return;
      const alvo = primeiro.querySelector('.card-title-summary') || primeiro;
      alvo.setAttribute('tabindex', '-1');
      const topo = alvo.getBoundingClientRect().top + window.scrollY - 16;
      window.scrollTo({ top: Math.max(0, topo), behavior: 'auto' });
      alvo.focus({ preventScroll: true });
    });
  }

  function atualizar() {
    const termo = normalizar(campo.value);
    const termos = [termo, ...termosDaSituacao];
    aliases.forEach(([regra, destino]) => { if (regra.test(termo)) termos.push(...destino.map(normalizar)); });
    const validos = termos.filter(Boolean);
    let encontrados = 0;
    grupos.forEach((grupo) => {
      grupo.open = Boolean(validos.length);
      const cartoesDoGrupo = [...grupo.querySelectorAll('.card')];
      cartoesDoGrupo.forEach((cartao, indice) => {
        const texto = normalizar(cartao.textContent);
        const corresponde = !validos.length || validos.some((item) => texto.includes(item));
        cartao.hidden = validos.length ? !corresponde : false;
        cartao.querySelector('.voltar-busca').hidden = !validos.length || !corresponde;
        if (validos.length && corresponde) encontrados += 1;
      });
      const encontradosNoGrupo = cartoesDoGrupo.filter((cartao) => !cartao.hidden).length;
    });
    limpar.hidden = !campo.value;
    if (!validos.length) resultado.textContent = 'Escolha uma situação ou pesquise uma palavra.';
    else if (!encontrados) resultado.textContent = 'Nenhuma informação encontrada. Tente outra palavra ou veja as categorias abaixo.';
    else resultado.textContent = `${encontrados} ${encontrados === 1 ? 'informação encontrada' : 'informações encontradas'}. Confira os detalhes e a fonte oficial.`;
  }

  form.addEventListener('submit', (evento) => { evento.preventDefault(); campo.blur(); irParaResultado(); });
  campo.addEventListener('input', () => { termosDaSituacao = []; if (!campo.value) grupos.forEach((grupo) => { grupo.dataset.listaCompleta = 'false'; }); atualizar(); });
  limpar.addEventListener('click', () => { campo.value = ''; termosDaSituacao = []; grupos.forEach((grupo) => { grupo.dataset.listaCompleta = 'false'; }); atualizar(); campo.focus(); });
  atualizar();

  const diminuirFonte = document.querySelector('#font-decrease');
  const aumentarFonte = document.querySelector('#font-increase');
    const estadoFonte = document.querySelector('#font-size-status');
  if (diminuirFonte && aumentarFonte) {
    const chaveFonte = 'tamanho-texto-guia-suzano';
    const tamanhoSalvo = Number(localStorage.getItem(chaveFonte));
    let tamanhoFonte = Number.isFinite(tamanhoSalvo) && tamanhoSalvo >= 18 && tamanhoSalvo <= 28
      ? tamanhoSalvo
      : 20;
    function aplicarTamanhoFonte(salvar = false) {
      document.documentElement.style.setProperty('--reader-root-font-size', `${tamanhoFonte * 0.8}px`);
      if (estadoFonte) estadoFonte.textContent = `Texto em ${tamanhoFonte} pixels`;
      diminuirFonte.disabled = tamanhoFonte <= 18;
      aumentarFonte.disabled = tamanhoFonte >= 28;
      if (salvar) localStorage.setItem(chaveFonte, String(tamanhoFonte));
    }
    diminuirFonte.addEventListener('click', () => {
      tamanhoFonte = Math.max(18, tamanhoFonte - 2);
      aplicarTamanhoFonte(true);
    });
    aumentarFonte.addEventListener('click', () => {
      tamanhoFonte = Math.min(28, tamanhoFonte + 2);
      aplicarTamanhoFonte(true);
    });
    aplicarTamanhoFonte();
  }
})();
