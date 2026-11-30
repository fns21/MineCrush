Jogo desenvolvido em C com a biblioteca Allegro para a disciplina de Programação II (3º Período)

É jogo em estilo de CandyCrush com temática de Minecraft, por isso o nome MineCrush. Funciona através do agrupamento de elementos visuais iguais em linha ou coluna.
Foi implementado usando lógica de ponteiros, estruturas de dados, suor e lágrimas.

![Captura de tela de 2024-09-28 18-35-01](https://github.com/user-attachments/assets/642a9eae-2583-489d-8e43-8b663243d6aa)

![Captura de tela de 2024-09-28 18-39-21](https://github.com/user-attachments/assets/f04a52e5-f318-4fd3-915c-4cdf0cadaa81)


Me orgulho do resultado, espero que gostem :D

Contém alguns bugs.

## Jogue no navegador

https://www.inf.ufpr.br/fns21/minecrush.html

### Versão web (Emscripten)

A pasta `MineCrush/` compila tanto para desktop (`make`) quanto para o navegador (`./build-web.sh`).
As diferenças da versão web ficam em `#ifdef __EMSCRIPTEN__`, sem mudar o jogo no desktop:

- **Som:** a música usa o player de áudio do navegador (`web_music.h` / `web_music.js`), porque os
  *audio streams* do Allegro precisam de threads, que um site comum não pode usar. Os efeitos continuam no Allegro.
  O Allegro precisa ser compilado com suporte a Ogg/Vorbis.
- **Botão Voltar:** a confirmação usa o `confirm()` do navegador no lugar da caixa de diálogo nativa.
- **Sair:** volta para o portfólio em vez de deixar a tela congelada.
- `web/minecrush.html` é a página do jogo (tela ajustável, tela cheia, botão de som) e `web/minecrush-sw.js`
  guarda os arquivos em cache para a segunda visita abrir na hora.

### Correção do fim de jogo

`end_game` foi reescrita: agora testa de verdade cada troca entre vizinhos dentro do tabuleiro
(bedrock não se move e interrompe a linha; Nether Star sempre é jogada válida) e só é chamada com o
tabuleiro estável. Antes ela lia fora dos limites da matriz e podia encerrar o jogo com jogadas
disponíveis ou deixar o jogador preso sem jogadas.
