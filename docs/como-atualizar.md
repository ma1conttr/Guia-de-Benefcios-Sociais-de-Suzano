# Como atualizar o conteúdo

1. Abra o arquivo da esfera em `dados/`: `federal.json`, `estado-sp.json` ou `municipios/suzano.json`.
2. Acrescente o benefício dentro da lista `beneficios`, no formato abaixo. Os textos entre `< >` são só exemplos.
3. Salve (commit) na branch `main`. A validação roda e, se não houver erro, o site é publicado.

```json
{
  "id": "<nome-curto>",
  "nome": "<nome oficial>",
  "esfera": "<municipal | estadual | federal>",
  "categorias": ["<id de categorias.json>"],
  "palavrasChave": [],
  "orgaoResponsavel": "<órgão>",
  "descricao": "",
  "finalidade": "",
  "publicoAlvo": "",
  "elegibilidade": [],
  "requisitos": [],
  "valor": null,
  "comoSolicitar": [],
  "documentos": [],
  "atendimento": [],
  "regras": [],
  "fontes": [{"orgao": "", "documento": "", "url": "https://", "publicadoEm": null, "conferidoEm": "<AAAA-MM-DD>"}],
  "divergencias": [],
  "status": "<verificado | pendente | divergente>",
  "revisarAte": "<AAAA-MM-DD>"
}
```

Campo vazio aparece como "Informação não localizada na fonte oficial consultada."

## Atendimento local de programa estadual ou federal

Em `municipios/suzano.json`, na lista `atendimentos`:

```json
{"beneficioId": "<id>", "locais": ["<local>"], "fontes": [{"orgao": "", "documento": "", "url": "https://", "publicadoEm": null, "conferidoEm": "<AAAA-MM-DD>"}]}
```

## Outra cidade

Inclua-a em `dados/municipios.json` e crie o arquivo dela em `dados/municipios/`. Os textos das páginas, que citam Suzano, também precisarão de ajuste.

Não publique informação sem fonte verificável.
