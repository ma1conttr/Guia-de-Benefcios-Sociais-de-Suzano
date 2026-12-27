# Guia de Benefícios Sociais de Suzano

> Informações para ajudar moradores de Suzano a conhecer benefícios sociais e encontrar os canais oficiais de consulta. Este é um projeto independente e **não representa a Prefeitura de Suzano**.

## 🌐 Acesse o site

### [➡️ Abrir o Guia de Benefícios Sociais de Suzano](https://ma1conttr.github.io/Guia-de-Benefcios-Sociais-de-Suzano/)

O site pode ser aberto no celular ou computador. Dentro de cada informação, consulte os links oficiais para conferir regras, requisitos e formas de atendimento.

## O que você encontra

- **Benefícios federais:** Bolsa Família, BPC, benefícios relacionados à energia e gás, programas habitacionais e educacionais, Carteira da Pessoa Idosa, Bolsa Verde e Seguro-Defeso.
- **Previdência:** auxílio por incapacidade temporária (antigo auxílio-doença) e auxílio-acidente.
- **Serviços municipais:** orientações sobre CRAS, PAIF, CREAS, convivência, abordagem social, acolhimento e atendimentos especializados.
- **Orientações:** diferença entre programas federais e serviços municipais e caminhos para buscar atendimento.
- **Busca guiada:** procure pelo nome do benefício ou escolha uma situação (por exemplo, pessoa idosa, deficiência, desemprego ou dificuldade com alimentação) para encontrar orientações relacionadas. Cada cartão começa com um resumo em linguagem simples; ao abrir, mostra a explicação completa e a fonte. A busca leva ao resultado, com “Voltar à busca”. Cada categoria mostra um resumo de início e permite abrir o restante da lista quando necessário.
- **Ordem da página:** benefícios e serviços de Suzano aparecem primeiro, programas federais em seguida, e a busca assistida abaixo dos dois grupos. A busca por situação começa recolhida e pode ser aberta quando necessário.

Os critérios podem mudar. A concessão dos benefícios federais é feita pelo órgão responsável por cada programa; a rede municipal pode orientar, cadastrar ou encaminhar conforme o serviço.

## Como consultar

1. Abra o [site do guia](https://ma1conttr.github.io/Guia-de-Benefcios-Sociais-de-Suzano/).
2. Escolha o benefício ou serviço que deseja conhecer.
3. Use os links de fonte oficial indicados no conteúdo para confirmar os requisitos atuais.
4. Para atendimento em Suzano, confira os canais da [Prefeitura de Suzano](https://suzano.sp.gov.br/).

## Fontes e cuidado com as informações

As páginas do guia incluem referências para consulta. Para decisões sobre elegibilidade, documentos, prazos ou valores, confirme diretamente com o órgão oficial responsável: regras e procedimentos podem ser atualizados. Informações municipais sem confirmação suficiente devem ser tratadas como pendentes de validação.

Não compartilhe dados pessoais ou documentos em canais não oficiais.

## Estrutura do projeto

| Arquivo ou pasta | Para que serve |
| --- | --- |
| `index.html` | Página principal do site |
| `dados/` | Conteúdo dos benefícios e serviços |
| `assets/` | Estilos, imagens e fontes, incluindo a busca guiada e os ajustes de leitura |
| `docs/como-atualizar.md` | Orientações para atualizar o conteúdo |
| `scripts/paginas.py` | Geração das páginas |
| `scripts/validar.py` | Verificação dos dados |

## Como manter

Consulte [como atualizar o projeto](docs/como-atualizar.md). Depois de alterar o conteúdo, confira os dados com `python3 scripts/validar.py`. O site é publicado pelo GitHub Pages usando a ação **Publicar site**.

## Contribuir

Correções e sugestões são bem-vindas por meio de *issues* e *pull requests*. Ao sugerir uma informação, inclua a fonte oficial e a data da consulta para facilitar a verificação.

## Fontes oficiais

### Prefeitura de Suzano

- [Portal oficial da Prefeitura](https://suzano.sp.gov.br/)
- [CRAS — unidades, contatos e orientações](https://suzano.sp.gov.br/assistencia-e-desenvolvimento-social/cras-centro-de-referencia-da-assistencia-social/)
- [PAIF — Serviço de Proteção e Atendimento Integral à Família](https://suzano.sp.gov.br/assistencia-e-desenvolvimento-social/paif-programa-de-atencao-integral-a-familia/)
- [CREAS — atendimento especializado](https://suzano.sp.gov.br/assistencia-e-desenvolvimento-social/creas-2/)
- [Benefícios eventuais — auxílio-funeral, vulnerabilidade e natalidade](https://suzano.sp.gov.br/assistencia-e-desenvolvimento-social/beneficios-eventuais-auxilio-funeral-auxilio-vulnerabilidade-auxilio-natalidade/)

### Governo Federal e Previdência

- [MDS — Bolsa Família: regras do programa](https://www.gov.br/mds/pt-br/acoes-e-programas/bolsa-familia/paginas/conheca-as-regras)
- [MDS — Gás do Povo](https://www.gov.br/mds/pt-br/acoes-e-programas/gas-do-povo)
- [ANEEL — Tarifa Social de Energia Elétrica](https://www.gov.br/aneel/pt-br/assuntos/tarifas/tarifa-social)
- [Ministério das Cidades — Minha Casa, Minha Vida](https://www.gov.br/cidades/pt-br/assuntos/mcmv)
- [MEC — Pé-de-Meia](https://www.gov.br/mec/pt-br/pe-de-meia)
- [MDS — Carteira da Pessoa Idosa](https://www.gov.br/mds/pt-br/acoes-e-programas/carteira-da-pessoa-idosa)
- [MDS — Bolsa Verde](https://www.gov.br/mds/pt-br/acoes-e-programas/bolsa-verde)
- [MDS — Cadastro Único](https://www.gov.br/mds/pt-br/acoes-e-programas/cadastro-unico)
- [Gov.br — informações sobre o Seguro-Defeso](https://www.gov.br/pt-br/servicos/solicitar-seguro-defeso-pescador-artesanal)
- [MTE — orientações atualizadas do Seguro-Defeso](https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2026/outubro/pescadores-tem-prazo-ampliado-para-solicitar-o-seguro-defeso)
- [INSS — BPC (benefício assistencial)](https://www.gov.br/inss/pt-br/direitos-e-deveres/beneficios-assistenciais/beneficio-assistencial-a-pessoa-com-deficiencia-bpc-loas)
- [INSS — auxílio por incapacidade temporária](https://www.gov.br/inss/pt-br/direitos-e-deveres/beneficios-por-incapacidade/auxilio-por-incapacidade-temporaria)
- [INSS — auxílio-acidente](https://www.gov.br/inss/pt-br/direitos-e-deveres/beneficios-por-incapacidade/auxilio-acidente)

Os links levam às páginas dos órgãos responsáveis. Regras, critérios e endereços podem mudar; consulte cada fonte para confirmar a informação vigente.
