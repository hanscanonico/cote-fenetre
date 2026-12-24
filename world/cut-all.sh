#!/bin/sh
# Cuts the archives of a list (lines of "name size address") as they arrive, then deletes them: sh world/cut-all.sh LIST ARCHIVES RAW TAG
# Needs node and 7z. NAME.done says an archive has been cut, so that the download skips it if it starts again.
set -u
LIST=$1; A=$2; RAW=$3; TAG=$4; HERE=$(dirname "$0")
while :; do
  waiting=0
  while read -r n size url; do
    [ -e "$A/$n.done" ] || [ -e "$A/$n.failed" ] && continue
    if [ "$(stat -c %s "$A/$n.7z" 2>/dev/null || echo 0)" != "$size" ]; then waiting=1; continue; fi
    T="$A/$n.tmp"; rm -rf "${T:?}"; mkdir -p "$T"
    ok=1
    if [ "$TAG" = p ]; then WANT='*Parcelles*.gpkg'; else WANT='*.gpkg'; fi
    7z x -y -bso0 -bsp0 -o"$T" "$A/$n.7z" "-ir!$WANT" -ir'!FORMATION_VEGETALE.*' < /dev/null || ok=0
    find "$T" -name '*.gpkg' -o -name 'FORMATION_VEGETALE.shp' > "$T/list"
    [ -s "$T/list" ] || ok=0
    while read -r f; do node --no-warnings "$HERE/cut.mjs" "$f" "$RAW" "$TAG$n" < /dev/null || ok=0; done < "$T/list"
    rm -rf "${T:?}"
    if [ "$ok" = 1 ]; then touch "$A/$n.done"; rm -f "$A/$n.7z"; else echo "failed: $n"; touch "$A/$n.failed"; fi
  done < "$LIST"
  [ "$waiting" = 0 ] && break
  sleep 15
done
echo "all cut"
