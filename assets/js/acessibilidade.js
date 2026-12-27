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
    detalhes.dataset.listaCompleta = 'false';
    const mostrarCategoria = document.createElement('button');
    mostrarCategoria.type = 'button';
    mostrarCategoria.className = 'ver-todos-grupo';
    mostrarCategoria.hidden = true;
    mostrarCategoria.textContent = `Mostrar todos os ${quantidade} ${nome}`;
    mostrarCategoria.addEventListener('click', () => {
      const mostrarTudo = detalhes.dataset.listaCompleta !== 'true';
      if (campo.value || termosDaSituacao.length) {
        campo.value = '';
        termosDaSituacao = [];
      }
      detalhes.dataset.listaCompleta = String(mostrarTudo);
      atualizar();
      detalhes.open = true;
      mostrarCategoria.focus({ preventScroll: true });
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
  const resumosSimples = new Map([
    ['Benefícios eventuais', 'A prefeitura pode oferecer ajuda temporária por nascimento, morte na família ou situação inesperada. A equipe avalia cada caso.'],
    ['Apoio alimentar', 'Há ações de alimentação, mas a oferta varia. A equipe social informa o que existe na sua região.'],
    ['CRAS e Cadastro Único', 'No CRAS, você pode receber orientação e ajuda para acessar serviços e atualizar o Cadastro Único.'],
    ['PAIF', 'Acompanhamento do CRAS para apoiar famílias que passam por dificuldades e fortalecer os vínculos familiares.'],
    ['CREAS', 'Atendimento para pessoas e famílias que enfrentam violência ou outros problemas graves. A equipe orienta e encaminha.'],
    ['Convivência, abordagem e acolhimento', 'Há grupos de convivência, abordagem social e acolhimento temporário. A equipe ajuda a encontrar o serviço adequado.'],
    ['Proteção à pessoa idosa e à pessoa com deficiência', 'CRAS e CREAS podem orientar pessoas idosas e pessoas com deficiência e indicar outros serviços.'],
    ['Bolsa Família', 'Ajuda mensal para famílias que atendem aos critérios do programa. O Cadastro Único é usado na análise, mas não garante o benefício.'],
    ['BPC (LOAS)', 'Ajuda mensal para algumas pessoas idosas ou com deficiência que atendem às regras de renda. O INSS analisa o pedido.'],
    ['Gás do Povo', 'Ajuda para famílias selecionadas terem acesso ao botijão de gás. Estar no Cadastro Único não garante a seleção.'],
    ['Tarifa Social de Energia Elétrica', 'Pode reduzir a conta de luz de famílias que atendem às regras. Confira se o desconto aparece na conta.'],
    ['Minha Casa, Minha Vida', 'Pode ajudar na compra ou no financiamento de uma moradia. As opções dependem da renda, das regras e das vagas.'],
    ['Pé-de-Meia', 'Incentivo em dinheiro para estudantes do ensino médio público que atendem às regras do programa.'],
    ['Carteira da Pessoa Idosa', 'Ajuda pessoas com 60 anos ou mais e baixa renda a pedir vaga gratuita ou desconto em viagens entre estados.'],
    ['Bolsa Verde', 'Apoio para famílias elegíveis que ajudam a conservar o meio ambiente em áreas atendidas pelo programa.'],
    ['Cadastro Único (CadÚnico)', 'Cadastro com informações da família, usado para avaliar acesso a vários programas. Fazer o cadastro não libera benefício automaticamente.'],
    ['Seguro-Defeso', 'Pagamento temporário para pescadores artesanais durante o período em que a pesca é proibida, se atenderem aos critérios.'],
    ['Auxílio por incapacidade temporária (auxílio-doença)', 'Benefício do INSS para a pessoa segurada que fica temporariamente sem poder trabalhar e cumpre os requisitos.'],
    ['Auxílio-acidente', 'Benefício do INSS que pode ajudar quem ficou com uma sequela permanente de acidente que reduz a capacidade para trabalhar.'],
  ]);
  cartoes.forEach((cartao) => {
    const titulo = cartao.querySelector(':scope > h3');
    const descricao = cartao.querySelector(':scope > p:not(.example)');
    const texto = (descricao?.textContent || 'Consulte as informações e a fonte oficial.').trim();
    const nome = titulo?.childNodes[0]?.textContent?.trim();
    const primeiraFrase = resumosSimples.get(nome) || texto.match(/^.*?[.!?](?=\s|$)/s)?.[0] || texto;
    const previa = document.createElement('p');
    previa.className = 'card-preview';
    previa.append(document.createElement('strong'));
    previa.firstElementChild.textContent = 'Em resumo: ';
    previa.append(document.createTextNode(primeiraFrase));

    const voltar = document.createElement('button');
    voltar.type = 'button';
    voltar.className = 'voltar-busca';
    voltar.textContent = 'Voltar à busca';
    voltar.hidden = true;
    voltar.addEventListener('click', () => {
      busca.scrollIntoView({ behavior: 'auto', block: 'start' });
      campo.focus({ preventScroll: true });
    });

    const completo = document.createElement('details');
    completo.className = 'card-completo';
    const abrir = document.createElement('summary');
    abrir.textContent = 'Ler explicação completa';
    const conteudo = document.createDocumentFragment();
    [...cartao.childNodes].forEach((no) => { if (no !== titulo) conteudo.append(no); });
    completo.append(abrir, conteudo);
    cartao.replaceChildren(titulo, previa, voltar, completo);
  });

  function irParaResultado() {
    requestAnimationFrame(() => {
      const primeiro = cartoes.find((cartao) => !cartao.hidden);
      if (!primeiro) return;
      const alvo = primeiro.querySelector('h3') || primeiro;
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
        const listaCompleta = grupo.dataset.listaCompleta === 'true';
        cartao.hidden = validos.length ? !corresponde : !listaCompleta && indice >= 1;
        cartao.querySelector('.voltar-busca').hidden = !validos.length || !corresponde;
        if (validos.length && corresponde) encontrados += 1;
      });
      const encontradosNoGrupo = cartoesDoGrupo.filter((cartao) => !cartao.hidden).length;
      const mostrarCategoria = grupo.querySelector('.ver-todos-grupo');
      mostrarCategoria.hidden = cartoesDoGrupo.length <= 3 || validos.length > 0 && !encontradosNoGrupo;
      mostrarCategoria.textContent = grupo.dataset.listaCompleta === 'true'
        ? 'Mostrar só o primeiro'
        : `Mostrar todos os ${cartoesDoGrupo.length} ${grupo.closest('.section').id === 'municipais' ? 'benefícios e serviços de Suzano' : 'programas federais'}`;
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
})();
