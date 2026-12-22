"""Confere os dados. Se houver erro, a publicação é interrompida."""
import json
import re
import sys
from datetime import date
from pathlib import Path

DADOS = Path(__file__).resolve().parent.parent / "dados"
erros = []


def ler(caminho):
    try:
        return json.loads((DADOS / caminho).read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as e:
        sys.exit(f"ERRO em {caminho}: {e}")


def data_valida(valor):
    if not isinstance(valor, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", valor):
        return False
    try:
        date.fromisoformat(valor)
        return True
    except ValueError:
        return False


def conferir_fontes(onde, fontes):
    if not fontes:
        erros.append(f"{onde}: sem fonte oficial")
    for f in fontes or []:
        if not f.get("orgao") or not f.get("documento"):
            erros.append(f"{onde}: fonte sem órgão ou documento")
        if not str(f.get("url", "")).startswith("https://"):
            erros.append(f"{onde}: link da fonte deve começar com https://")
        if not data_valida(f.get("conferidoEm")):
            erros.append(f"{onde}: data de conferência ausente ou inválida")
        if f.get("publicadoEm") is not None and not data_valida(f["publicadoEm"]):
            erros.append(f"{onde}: data de publicação inválida")


categorias = {c["id"] for c in ler("categorias.json")}
municipios = [m["id"] for m in ler("municipios.json")]
arquivos = [("federal.json", "federal"), ("estado-sp.json", "estadual")]
arquivos += [(f"municipios/{m}.json", "municipal") for m in municipios]

ids = set()
LISTAS = ["palavrasChave", "elegibilidade", "requisitos", "comoSolicitar",
          "documentos", "atendimento", "regras", "divergencias"]

for arquivo, esfera in arquivos:
    for b in ler(arquivo)["beneficios"]:
        onde = f"{arquivo} / {b.get('id', 'sem id')}"
        if not re.fullmatch(r"[a-z0-9-]+", str(b.get("id", ""))):
            erros.append(f"{onde}: id deve ter só letras minúsculas, números e hífen")
        if b.get("id") in ids:
            erros.append(f"{onde}: id repetido")
        ids.add(b.get("id"))
        for campo in ["nome", "orgaoResponsavel"]:
            if not b.get(campo):
                erros.append(f"{onde}: falta {campo}")
        if b.get("esfera") != esfera:
            erros.append(f"{onde}: esfera deve ser {esfera}")
        cats = b.get("categorias") or []
        if not cats or set(cats) - categorias:
            erros.append(f"{onde}: categoria ausente ou desconhecida")
        for campo in LISTAS:
            if not isinstance(b.get(campo, []), list):
                erros.append(f"{onde}: {campo} deve ser uma lista")
        if b.get("status") not in {"verificado", "pendente", "divergente"}:
            erros.append(f"{onde}: status inválido")
        if b.get("status") == "divergente" and not b.get("divergencias"):
            erros.append(f"{onde}: descreva a divergência")
        if not data_valida(b.get("revisarAte")):
            erros.append(f"{onde}: revisarAte ausente ou inválido")
        conferir_fontes(onde, b.get("fontes"))

for m in municipios:
    for a in ler(f"municipios/{m}.json")["atendimentos"]:
        onde = f"atendimento em {m} / {a.get('beneficioId')}"
        if a.get("beneficioId") not in ids:
            erros.append(f"{onde}: benefício inexistente")
        conferir_fontes(onde, a.get("fontes"))

if erros:
    print("\n".join(f"ERRO: {e}" for e in erros))
    sys.exit(1)
print(f"Dados válidos. Benefícios cadastrados: {len(ids)}")
