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

  const exemplosResumidos = {
    'bolsa familia': 'R$ 800 divididos por 4 pessoas dão R$ 200 por pessoa; depois ainda são verificados os demais critérios.',
    'bpc loas': 'A pessoa confere os requisitos, atualiza o CadÚnico e pede a análise ao INSS.',
    'gas do povo': 'A família consulta se recebeu um vale e confirma uma revenda participante antes de sair.',
    'tarifa social de energia eletrica': 'Se o desconto não aparece na conta, a família pede à distribuidora que confira cadastro e elegibilidade.',
    'minha casa minha vida': 'A família confirma qual modalidade atende seu caso e onde deve fazer o cadastro.',
    'pe de meia': 'Se uma parcela não caiu, estudante e escola conferem matrícula e frequência registradas.',
    'carteira da pessoa idosa': 'Antes da viagem interestadual, a pessoa confirma a reserva e a disponibilidade com a empresa.',
    'bolsa verde': 'A família confirma se território e atividade de conservação fazem parte das regras do programa.',
    'cadastro unico cadunico': 'Mudou a renda, o endereço ou quem mora na casa? A pessoa responsável atualiza o cadastro.',
    'seguro defeso': 'O pescador confere o período e os documentos do defeso antes de pedir a análise.',
    'auxilio por incapacidade temporaria auxilio doenca': 'Com documentos médicos, a pessoa consulta o INSS sobre o afastamento e o pedido.',
    'auxilio acidente': 'Após uma sequela do acidente, a pessoa reúne registros e pede a análise ao INSS.',
    'beneficios eventuais': 'A família relata uma necessidade urgente ao CRAS ou CREAS para avaliação conforme a regra municipal.',
    'alimentos e seguranca alimentar': 'A família conta ao CRAS qual é a necessidade imediata e recebe orientação sobre a rede local.',
    'cras e cadastro unico': 'O CRAS escuta a demanda, orienta os caminhos e pode encaminhar para outros serviços.',
    'paif': 'Família e equipe do CRAS combinam objetivos e retornos para acompanhar as dificuldades.',
    'creas': 'A equipe especializada avalia a situação de violência ou violação de direitos e combina proteção.',
    'convivencia abordagem e acolhimento': 'A equipe conversa com respeito, apresenta opções e verifica acolhimento disponível.',
    'protecao a pessoa idosa e a pessoa com deficiencia': 'A família explica a barreira que enfrenta para receber orientação e encaminhamento adequado.',
    'habitacao social e aluguel social': 'A família apresenta o risco de moradia ao setor responsável, que avalia se há apoio previsto.',
    'passe livre estudantil': 'O estudante confere prazo, modalidade e documentos; o passe depende de aprovação.',
    'playpet suzano': 'A pessoa confirma documentos, vacinação, endereço e horário antes de levar o cão ao PlayPet.'
  };

  const cartoes = secoes.flatMap((secao) => [...secao.querySelectorAll('.card')]);
  cartoes.forEach((cartao) => {
    const titulo = cartao.querySelector(':scope > h3');
    if (!titulo) return;
    const detalhe = document.createElement('details');
    detalhe.className = 'card-disclosure';
    detalhe.open = false;
    const paragrafoPratico = cartao.querySelector(':scope > .example');
    const exemploRecolhivel = document.createElement('details');
    exemploRecolhivel.className = 'example-disclosure';
    const abrirExemplo = document.createElement('summary');
    abrirExemplo.textContent = 'Ver exemplo prático';
    const nomeBeneficio = normalizar(titulo.childNodes[0]?.textContent?.trim());
    const resumoExemplo = document.createElement('p');
    resumoExemplo.className = 'card-preview';
    const rotuloExemplo = document.createElement('strong');
    rotuloExemplo.textContent = 'Resumo: ';
    resumoExemplo.append(rotuloExemplo, document.createTextNode(exemplosResumidos[nomeBeneficio] || 'Abra para ver uma situação prática e os próximos passos.'));
    exemploRecolhivel.append(abrirExemplo, resumoExemplo);
    const abrir = document.createElement('summary');
    abrir.className = 'card-title-summary';
    const nosTitulo = [...titulo.childNodes];
    const textoTitulo = nosTitulo.find((no) => no.nodeType === Node.TEXT_NODE);
    const rotuloTitulo = document.createElement('span');
    rotuloTitulo.className = 'card-label';
    rotuloTitulo.textContent = textoTitulo?.textContent?.trim() || titulo.textContent.trim();
    abrir.append(rotuloTitulo, ...nosTitulo.filter((no) => no !== textoTitulo));
    detalhe.append(abrir);
    [...cartao.childNodes].filter((no) => no !== titulo).forEach((no) => {
      if (no === paragrafoPratico) {
        if (paragrafoPratico) exemploRecolhivel.append(paragrafoPratico);
        detalhe.append(exemploRecolhivel);
      } else {
        detalhe.append(no);
      }
    });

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
