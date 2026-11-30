#!/bin/bash
# Compila a versao web do MineCrush (Allegro + Emscripten com ASYNCIFY).
# Requer: Emscripten (EMSDK, padrao ~/emsdk) e Allegro 5 compilado para Emscripten com Ogg/Vorbis (ALLEGRO_EM, padrao ~/allegro-em).
set -e
source "${EMSDK:-$HOME/emsdk}/emsdk_env.sh" >/dev/null 2>&1
cd "$(dirname "$0")"
mkdir -p out
emcc init.c destroy.c main.c draw.c update.c -o out/minecrush.js -std=gnu99 -O2 \
  -include web_music.h -I"${ALLEGRO_EM:-$HOME/allegro-em}"/include "${ALLEGRO_EM:-$HOME/allegro-em}"/lib/liballegro_monolith-static.a \
  -sUSE_SDL=2 -sUSE_FREETYPE=1 -sUSE_VORBIS=1 -sUSE_OGG=1 -sUSE_LIBPNG=1 -sUSE_LIBJPEG=1 -sFULL_ES2=1 \
  -sASYNCIFY -sASYNCIFY_STACK_SIZE=65536 -sALLOW_MEMORY_GROWTH=1 -sINITIAL_MEMORY=268435456 -sSTACK_SIZE=1048576 \
  --pre-js web_music.js --preload-file resources
echo "Pronto: out/minecrush.{js,wasm,data}. Publique out/ junto com web/minecrush.html e web/minecrush-sw.js (aumente VERSION no service worker)."
