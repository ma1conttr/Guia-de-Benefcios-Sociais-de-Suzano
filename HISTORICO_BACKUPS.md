# Histórico de backups e atualizações

Não substituir cópias anteriores. Os ZIPs ficam um nível acima, em `../_seguranca-projetos-suzano/`.

| ID | Data | Branch | Commit de origem do backup | Arquivo | Conteúdo preservado |
| --- | --- | --- | --- | --- | --- |
| G00 | 27/12/2026 | `main` | `e0c4d3a682f02b61206a6299e957e45188d2433b` | `Guia-de-Benefcios-Sociais-de-Suzano_2026-12-27_00-inicial.zip` | Cópia integral antes do trabalho local. |
| G01 | 27/12/2026 | `codex/diagnostico-inicial` | `4118cdb` | `Guia-de-Benefcios-Sociais-de-Suzano_2026-12-27_01-antes-controle-marcadores.zip` | Estado anterior à atualização de mapa pareada. |
| G02 | 27/12/2026 | `codex/diagnostico-inicial` | `24c88eb` | `Guia-de-Benefcios-Sociais-de-Suzano_2026-12-27_02-antes-reformulacao-acessivel.zip` | Estado anterior à busca guiada e aos grupos recolhíveis. |
| G03 | 27/12/2026 | `codex/diagnostico-inicial` | `967b1a5` | `Guia-de-Benefcios-Sociais-de-Suzano_2026-12-27_03-antes-ajustes-visuais-selecao.zip` | Estado anterior à mudança do aviso, da posição do texto introdutório e da navegação direta até resultados. |
| G04 | 27/12/2026 | `codex/diagnostico-inicial` | `e1fa158` | `Guia-de-Benefcios-Sociais-de-Suzano_2026-12-27_04-antes-ordem-guia-e-retorno.zip` | Estado anterior à nova ordem da página e ao retorno da busca. |
| G05 | 27/12/2026 | `codex/diagnostico-inicial` | `6c17144` | `Guia-de-Benefcios-Sociais-de-Suzano_2026-12-27_05-antes-ajuste-guia-tema.zip` | Estado anterior aos ajustes visuais do guia. |
| G06 | 27/12/2026 | `codex/diagnostico-inicial` | `62a9ebf` | `Guia-de-Benefcios-Sociais-de-Suzano_2026-12-27_06-antes-cartoes-resumidos.zip` | Estado anterior aos cartões resumidos e à busca mais acessível. |
| G07 | 27/12/2026 | `main` | `2ca3b58` | `Guia-de-Benefcios-Sociais-de-Suzano_2026-12-27_07-antes-corrigir-icone.zip` | Estado anterior à correção do pacote de publicação do ícone. |

## Atualização 27/12/2026

- Commits: `edc599d`, `bd2a0ac` — aviso de independência integrado ao cabeçalho, texto introdutório movido ao fim, movimentos de interface simplificados com respeito à preferência por movimento reduzido e busca com rolagem direta para a informação encontrada.
- Ponto de retorno: backup G03 acima.
- Validação: `node --check assets/js/acessibilidade.js`; `py -3.15 scripts/validar.py` (21 benefícios); `git diff --check`.

## Atualizações publicadas em 27/12/2026

- Commit `2ca3b58`: identidade do livro, azul municipal, resumos em linguagem simples, explicações recolhidas, abertura de um cartão por categoria e retorno à busca.
- Commit `35f7547`: inclui o SVG do livro no artefato do GitHub Pages. O workflow anterior copiava HTML, `assets` e `dados`, deixando o SVG na raiz de fora.
- Ponto de retorno imediatamente anterior ao reparo do ícone: backup G07.
- Verificação: 21 benefícios válidos; workflow “Publicar site” executado com sucesso; ícone carregado no site público.
- ZIP da prévia: `../_previsualizacao-local/Guia-de-Beneficios-Suzano_atualizacao-04.zip`.
- Atualizações enviadas ao branch `main` do GitHub.

| G08 | 27/12/2026 | `main` | `bae37da` | `Guia-de-Benefcios-Sociais-de-Suzano_2026-12-27_08-antes-icone-aba.zip` | Estado anterior ao novo favicon e à abertura progressiva dos cartões. |

## Atualização 27/12/2026 — leitura progressiva

- Commit 87f76b2: benefícios passam a abrir ao tocar no próprio nome; as seções 3 e 4 ficam recolhidas e a identificação do ícone da aba usa nova versão de cache.
- Commit 761fdb7: inclui PlayPet, Passe Livre Estudantil e Habitação Social/Aluguel Social como cartões recolhidos, com links oficiais e aviso sobre divergência de endereço do PlayPet.
- Ponto de retorno anterior: G08.

## Pesquisa municipal atualizada — 27/12/2026

- Atualiza o cartão de apoio alimentar com o Programa Municipal de Aquisição de Alimentos e o Banco de Alimentos. A Prefeitura informou em 2026 atendimento de 2.750 famílias por meio de 28 entidades; o texto esclarece que não há pedido individual que garanta cesta ou entrega direta.
- A lista municipal agora apresenta 10 cartões de benefícios e serviços locais, incluindo os novos itens PlayPet, Passe Livre Estudantil e Habitação Social/Aluguel Social. O Passe Livre aponta para o portal semestral para evitar datas vencidas.
- Pesquisa baseada na Carta de Serviços e páginas da Prefeitura de Suzano. Renda Cidadã e Amigo do Idoso aparecem na Carta de Serviços, mas não encontrei confirmação atual de inscrições ativas; não são apresentados como benefício com ingresso aberto.
## Correção de cartões — 27/12/2026

- Cada categoria agora mostra todos os nomes assim que é aberta. O texto, exemplo e link de cada cartão aparecem ao tocar no respectivo nome.
- Foram removidos o resumo “null” e o botão intermediário de mostrar todos; a categoria inicial continua recolhida para manter a tela leve.
- A pesquisa filtra a lista e mantém o botão “Voltar à busca” nos resultados.
- Cache da acessibilidade atualizado para v11.

## Atualização 12 — 27/12/2026
- Destaque visual maior nos controles de benefícios municipais e federais (azul e verde), com estado aberto mais claro.
- Removido sublinhado constante dos títulos clicáveis; foco de teclado e ícones de abrir/fechar continuam visíveis.
- Acrescentado um exemplo resumido em todos os 22 cartões antes da explicação detalhada.
- Prévia: ../_previsualizacao-local/Guia-de-Beneficios-Suzano_atualizacao-12.zip.
- Backup de retorno: ../_seguranca-projetos-suzano/Guia-de-Beneficios-Suzano_2026-12-27_12-antes-destaque-resumos.zip.

## Atualização 13 — 27/12/2026
- No celular, controles A−/A+ agora não sobrepõem o aviso do guia; o estado de leitura fica acessível a leitores de tela sem ocupar largura visível.
- Nome e categoria dos cartões se organizam em linhas separadas; exemplos resumidos permanecem antes da explicação completa.
- Prévia: ../_previsualizacao-local/Guia-de-Beneficios-Suzano_atualizacao-13.zip.

## Atualização 14 — 27/12/2026
- O resumo e a explicação prática ficaram recolhidos dentro do controle “Ver exemplo prático” em cada cartão; abrir o benefício não despeja mais esse texto na tela.
- Layout mobile dos controles de fonte e cartões ajustado para evitar sobreposição e quebra apertada.

## Atualização 16 — 27/12/2026
- Removida a busca opcional por situação e suas mensagens auxiliares; a pesquisa por nome ou assunto permanece.
- Parágrafo de apresentação movido para logo abaixo da nota sobre atualização.
- Acentos azul municipal e verde federal ficaram mais saturados no tema escuro, mantendo os fundos escuros.
- Prévia revisável: _previsualizacao-local/Guia-de-Beneficios-Suzano_atualizacao-16.zip.
- Backup anterior: _seguranca-projetos-suzano/Guia-de-Beneficios-Suzano_2026-12-27_16-antes-retirar-situacoes.zip.
