# Histórico de backups e atualizações

Não substituir cópias anteriores. Os ZIPs ficam um nível acima, em `../_seguranca-projetos-suzano/`.

| ID | Data | Branch | Commit de origem do backup | Arquivo | Conteúdo preservado |
| --- | --- | --- | --- | --- | --- |
| G00 | 27/12/2026 | `main` | `e0c4d3a682f02b61206a6299e957e45188d2433b` | `Guia-de-Benefcios-Sociais-de-Suzano_2026-12-27_00-inicial.zip` | Cópia integral antes do trabalho local. |
| G01 | 27/12/2026 | `codex/diagnostico-inicial` | `4118cdb` | `Guia-de-Benefcios-Sociais-de-Suzano_2026-12-27_01-antes-controle-marcadores.zip` | Estado anterior à atualização de mapa pareada. |
| G02 | 27/12/2026 | `codex/diagnostico-inicial` | `24c88eb` | `Guia-de-Benefcios-Sociais-de-Suzano_2026-12-27_02-antes-reformulacao-acessivel.zip` | Estado anterior à busca guiada e aos grupos recolhíveis. |
| G03 | 27/12/2026 | `codex/diagnostico-inicial` | `967b1a5` | `Guia-de-Benefcios-Sociais-de-Suzano_2026-12-27_03-antes-ajustes-visuais-selecao.zip` | Estado anterior à mudança do aviso, da posição do texto introdutório e da navegação direta até resultados. |

## Atualização 27/12/2026

- Commits: `edc599d`, `bd2a0ac` — aviso de independência integrado ao cabeçalho, texto introdutório movido ao fim, movimentos de interface simplificados com respeito à preferência por movimento reduzido e busca com rolagem direta para a informação encontrada.
- Ponto de retorno: backup G03 acima.
- Validação: `node --check assets/js/acessibilidade.js`; `py -3.15 scripts/validar.py` (21 benefícios); `git diff --check`.
