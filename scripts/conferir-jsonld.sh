#!/usr/bin/env bash
# Conta os blocos de dados estruturados (JSON-LD) no HTML que o servidor entrega e confere os tipos.
# Uso: bash scripts/conferir-jsonld.sh [base]   (padrão http://localhost:3062)
# Esperado: home = site + perguntas (2 blocos: Organization, WebSite, SoftwareApplication, FAQPage);
#           página de SEO e artigo = site + o bloco da página (2 blocos cada).
# Conta a tag <script type="application/ld+json">, não a palavra: o HTML repete o texto dentro dos dados do React.
set -u
BASE="${1:-http://localhost:3062}"
falhas=0
confere() { # rota  blocos  tipo1,tipo2…
  local html; html="$(curl -sf "$BASE$1")" || { echo "REPROVA $1: não respondeu"; falhas=$((falhas+1)); return; }
  local saida; saida="$(printf '%s' "$html" | python3 -I -c '
import sys, re, json
h = sys.stdin.read()
blocos = re.findall(r"<script[^>]*type=\"application/ld\+json\"[^>]*>(.*?)</script>", h, re.S)
tipos = []
for b in blocos:
    d = json.loads(b)
    for item in d.get("@graph", [d]):
        tipos.append(item["@type"])
print(len(blocos), ",".join(tipos))')" || { echo "REPROVA $1: JSON-LD não é JSON válido"; falhas=$((falhas+1)); return; }
  local n="${saida%% *}" tipos="${saida#* }"
  local ok=1; [ "$n" = "$2" ] || ok=0
  IFS=, read -ra querer <<< "$3"; for t in "${querer[@]}"; do case ",$tipos," in *",$t,"*) ;; *) ok=0;; esac; done
  if [ $ok = 1 ]; then echo "ok      $1  blocos=$n  $tipos"; else echo "REPROVA $1  blocos=$n (esperado $2)  $tipos (esperado conter $3)"; falhas=$((falhas+1)); fi
}
confere / 2 Organization,WebSite,SoftwareApplication,FAQPage
confere /software-para-estetica-automotiva 2 Organization,WebSite,SoftwareApplication,BreadcrumbList,FAQPage
confere /blog/como-calcular-margem-de-lucro-real-estetica-automotiva 2 Organization,WebSite,SoftwareApplication,BlogPosting,BreadcrumbList
[ $falhas = 0 ] && echo "PASSA" || { echo "REPROVA: $falhas"; exit 1; }
