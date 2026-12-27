# Estado inicial e plano de continuidade

Atualizado em 27/12/2026. Este registro descreve a cópia obtida antes das alterações de desenvolvimento desta conversa.

## Ponto de retorno

- Repositório: [Guia-de-Benefcios-Sociais-de-Suzano](https://github.com/ma1conttr/Guia-de-Benefcios-Sociais-de-Suzano)
- Branch de origem: `main`
- Commit de origem: `e0c4d3a682f02b61206a6299e957e45188d2433b`
- Branch de trabalho criada: `codex/diagnostico-inicial`
- Site publicado: <https://ma1conttr.github.io/Guia-de-Benefcios-Sociais-de-Suzano/>
- A cópia local mantém o histórico Git completo. O ZIP inicial correspondente fica na pasta `../_seguranca-projetos-suzano/`.

Para voltar ao código original, consulte o ZIP inicial ou use o commit acima como referência no Git. Não faça reset da branch de trabalho se ela já tiver alterações posteriores.

## O que já existe

- Site estático em HTML, CSS e JavaScript, sem etapa de compilação.
- Conteúdo separado em JSON para benefícios federais, estaduais e municipais de Suzano.
- Páginas de início, benefícios, ficha individual, orientações e sobre.
- Busca e apresentação progressiva do conteúdo; fonte, data de consulta, estado de verificação e data de revisão por benefício.
- Fonte Atkinson Hyperlegible incluída no repositório.
- Scripts `scripts/validar.py` e `scripts/paginas.py`; o primeiro confere fontes, datas, categorias, estados e estrutura dos dados.
- README e `docs/como-atualizar.md` explicam escopo, fontes e atualização.
- O README diferencia programas federais e serviços municipais e identifica o caráter independente do projeto.

## Primeiras observações

- O modelo de dados já oferece campos de palavras-chave, elegibilidade, requisitos, documentos, atendimento, regras, divergências e fontes.
- A existência de campos estruturados torna viável criar busca por necessidades e sinônimos sem reescrever todo o conteúdo.
- A pesquisa de benefícios municipais e a validade de links governamentais ainda precisam de auditoria atualizada antes de corrigir ou acrescentar afirmações.
- As categorias já incluem assistência social, renda, alimentação, moradia, saúde, educação, trabalho, transporte e grupos de direitos.

## Próximas frentes autorizadas

1. Revisar estrutura, navegação, contraste, foco de teclado e uso em telas pequenas.
2. Auditar os registros existentes contra fontes governamentais atuais, sem inventar valores ou critérios.
3. Melhorar busca tolerante a acentos e termos cotidianos e organizar a página inicial com divulgação progressiva.
4. Conectar cada ficha a locais adequados no Mapa, depois de confirmar a responsabilidade de atendimento.
5. Atualizar a documentação de progresso e as fontes conforme cada etapa.

## Limites e decisões

- Não publicar alterações na versão pública durante o diagnóstico.
- Diferenciar benefício, programa, serviço e cadastro; informar que elegibilidade não garante concessão.
- Não presumir requisitos do sistema de relatório de campo: a conversa anterior correspondente não apareceu no histórico acessível desta sessão.
- Para cada atualização futura, gerar um ZIP datado antes de editar e registrar o que mudou, branch, commit e validação em `HISTORICO_BACKUPS.md`.
