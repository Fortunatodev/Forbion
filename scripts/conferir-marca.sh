#!/usr/bin/env bash
# Confere que as cores de src/styles/marca.css são as do app (fobion-front app/pele-v2.css em origin/main). ADR-005.
# Sai 1 se uma variável --m-* com «origem: --v2-*» tiver valor diferente do app, ou se o app não tiver a variável.
set -u
FRONT="${FRONT:-/home/fortunato/Documentos/forbion/products/auto-estetica/fobion-front}"
PELE="$(git -C "$FRONT" show origin/main:app/pele-v2.css)" || { echo "REPROVA: não li pele-v2.css em $FRONT"; exit 1; }
erros=0; n=0
while IFS= read -r linha; do
  nome="$(sed -E 's/^\s*(--m-[a-z-]+):.*/\1/' <<<"$linha")"
  valor="$(sed -E 's/^\s*--m-[a-z-]+:\s*([^;]+);.*/\1/' <<<"$linha")"
  origem="$(sed -E 's/.*origem: (--v2-[a-z-]+).*/\1/' <<<"$linha")"
  no_app="$(grep -oE -- "${origem}: #[0-9a-fA-F]+" <<<"$PELE" | head -1 | sed -E 's/.*: //')"
  n=$((n+1))
  if [ -z "$no_app" ]; then echo "REPROVA: $origem não existe no app"; erros=$((erros+1));
  elif [ "${valor,,}" != "${no_app,,}" ]; then echo "REPROVA: $nome = $valor, no app $origem = $no_app"; erros=$((erros+1)); fi
done < <(grep -E '^\s*--m-[a-z-]+:.*origem: --v2-' src/styles/marca.css)
[ "$n" -ge 10 ] || { echo "REPROVA: só $n variáveis com origem (esperado 10 ou mais)"; erros=$((erros+1)); }
echo "variaveis=$n erros=$erros"; [ "$erros" -eq 0 ] && echo PASSA || { echo REPROVADO; exit 1; }
