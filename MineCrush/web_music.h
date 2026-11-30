/* web_music.h — so na versao web (Emscripten).
 * O Allegro toca musica com ALLEGRO_AUDIO_STREAM, que precisa de uma thread
 * para alimentar o audio. Sites comuns nao podem usar threads (exigem cabecalhos
 * COOP/COEP no servidor), entao no navegador a musica vai para o player de audio
 * do proprio browser (ver web_music.js). Os efeitos sonoros continuam no Allegro.
 * Incluido via "-include web_music.h"; no desktop este arquivo nao faz nada. */
#ifndef WEB_MUSIC_H
#define WEB_MUSIC_H
#ifdef __EMSCRIPTEN__
#include <stdlib.h>
#include <stdbool.h>
#include <allegro5/allegro.h>
#include <allegro5/allegro_audio.h>
#include <emscripten.h>

typedef struct WEB_MUSIC { int id; } WEB_MUSIC;

static inline WEB_MUSIC *web_music_load(const char *path, size_t buffers, unsigned int samples) {
    (void)buffers; (void)samples;
    int id = EM_ASM_INT({ return Module.webMusic.load(UTF8ToString($0)); }, path);
    if (id < 0) return NULL;
    WEB_MUSIC *m = malloc(sizeof *m);
    m->id = id;
    return m;
}
static inline bool web_music_playmode(WEB_MUSIC *m, ALLEGRO_PLAYMODE mode) {
    if (m) EM_ASM({ Module.webMusic.loop($0, $1); }, m->id, mode == ALLEGRO_PLAYMODE_LOOP);
    return true;
}
static inline bool web_music_attach(WEB_MUSIC *m, ALLEGRO_MIXER *mixer) {
    (void)mixer;
    if (m) EM_ASM({ Module.webMusic.play($0); }, m->id);
    return true;
}
static inline bool web_music_detach(WEB_MUSIC *m) {
    if (m) EM_ASM({ Module.webMusic.stop($0); }, m->id);
    return true;
}
static inline void web_music_destroy(WEB_MUSIC *m) {
    if (!m) return;
    web_music_detach(m);
    free(m);
}

#define ALLEGRO_AUDIO_STREAM            WEB_MUSIC
#define al_load_audio_stream            web_music_load
#define al_set_audio_stream_playmode    web_music_playmode
#define al_attach_audio_stream_to_mixer web_music_attach
#define al_detach_audio_stream          web_music_detach
#define al_destroy_audio_stream         web_music_destroy
#endif
#endif
