"""Gera as páginas HTML a partir de um único modelo. Rode após mudar o modelo."""
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent

MODELO = """<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo}</title>
<meta name="description" content="Guia independente sobre benefícios sociais e governamentais em Suzano.">
<link rel="stylesheet" href="{base}assets/css/estilos.css">
</head>
<body>
<main id="conteudo" class="caixa">
{corpo}
<noscript><p>Ative o JavaScript do navegador para ver as informações.</p></noscript>
</main>
<script type="module" src="{base}assets/js/{script}.js"></script>
</body>
</html>
"""

FILTROS = """<h1>Benefícios</h1>
<form id="filtros" class="formulario" role="search">
<div><label for="q">Pesquisar</label><input id="q" name="q" type="search" placeholder="Nome ou palavra-chave"></div>
<div><label for="categoria">Categoria</label><select id="categoria" name="categoria"><option value="">Todas</option></select></div>
<div><label for="esfera">Esfera</label><select id="esfera" name="esfera"><option value="">Todas</option><option value="municipal">Municipal</option><option value="estadual">Estadual</option><option value="federal">Federal</option></select></div>
</form>
<p id="contagem" role="status">Carregando…</p>
<ul id="resultado" class="grade"></ul>"""

INICIO = """<h1>Encontre informações sobre benefícios em Suzano</h1>
<p>Explicações em linguagem simples, com a fonte oficial de cada informação.</p>
<form class="formulario" action="beneficios.html" role="search">
<div><label for="q">O que você procura?</label><input id="q" name="q" type="search"></div>
<button>Pesquisar</button>
</form>
<h2>Por governo</h2>
<ul class="grade">
<li><a class="item" href="beneficios.html?esfera=municipal">Municipais (Suzano)</a></li>
<li><a class="item" href="beneficios.html?esfera=estadual">Estaduais (São Paulo)</a></li>
<li><a class="item" href="beneficios.html?esfera=federal">Federais</a></li>
</ul>
<h2>Categorias</h2>
<ul id="categorias" class="grade"></ul>
<h2>Antes de buscar atendimento</h2>
<p><a href="orientacoes.html">Leia as orientações importantes</a></p>"""

ORIENTACOES = """<h1>Orientações importantes</h1>
<ul>
<li>Este guia não concede benefícios e não faz inscrições.</li>
<li>Encontrar um benefício aqui não significa que você tem direito a ele.</li>
<li>Confirme regras, documentos e prazos na fonte oficial antes de ir ao atendimento.</li>
<li>Veja a data de conferência de cada página.</li>
<li>Este site não pede CPF, senha nem cadastro.</li>
</ul>"""

SOBRE = """<h1>Sobre o guia</h1>
<p>Este é um projeto independente de informação. Não pertence à Prefeitura de Suzano nem a outro órgão público.</p>
<h2>Como conferimos as informações</h2>
<ul>
<li>Usamos documentos e páginas oficiais.</li>
<li>Cada benefício mostra a fonte e a data da conferência.</li>
<li>O que não foi localizado na fonte fica indicado na página.</li>
<li>Divergências entre fontes são sinalizadas.</li>
</ul>"""

ERRO = """<h1>Página não encontrada</h1>
<p><a href="{base}index.html">Voltar ao início</a></p>"""

SUFIXO = " | Guia de Benefícios Suzano"

PAGINAS = {
    "index.html": ("Guia de Benefícios Suzano", INICIO, "inicio"),
    "beneficios.html": ("Benefícios" + SUFIXO, FILTROS, "lista"),
    "beneficio.html": ("Benefício" + SUFIXO, '<div id="beneficio"><p>Carregando…</p></div>', "beneficio"),
    "orientacoes.html": ("Orientações" + SUFIXO, ORIENTACOES, "comum"),
    "sobre.html": ("Sobre" + SUFIXO, SOBRE, "comum"),
}

for nome, (titulo, corpo, script) in PAGINAS.items():
    (RAIZ / nome).write_text(MODELO.format(titulo=titulo, corpo=corpo, script=script, base=""), encoding="utf-8")

# A página 404 não usa o menu em JavaScript: ela pode abrir em qualquer subpasta.
(RAIZ / "404.html").write_text(
    '<!doctype html>\n<html lang="pt-BR"><head><meta charset="utf-8">'
    '<meta name="viewport" content="width=device-width, initial-scale=1"><title>Página não encontrada</title></head>'
    '<body style="font-family:system-ui;padding:16px"><h1>Página não encontrada</h1>'
    '<p>Volte ao endereço principal do Guia de Benefícios Suzano.</p></body></html>\n', encoding="utf-8")
