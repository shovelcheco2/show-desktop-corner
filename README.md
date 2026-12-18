# Show Desktop Corner

[![Versão](https://img.shields.io/github/v/release/shovelcheco2/show-desktop-corner?label=vers%C3%A3o)](https://github.com/shovelcheco2/show-desktop-corner/releases/latest)
[![GNOME](https://img.shields.io/badge/GNOME-50-informational)](#requisitos)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green)](LICENSE)

Extensão do GNOME que mostra a área de trabalho ao levar o mouse ao canto
inferior direito da tela. Levando de novo, as janelas voltam como estavam.

<!-- Captura: ainda não há. -->

- Encoste o mouse no canto e as janelas da área de trabalho atual são minimizadas
- Encoste de novo e as mesmas janelas voltam, com a que estava na frente em foco
- Em tela cheia o canto não reage, então jogos e vídeos não são interrompidos

## Como funciona

O canto fica no monitor principal. Ao encostar nele, a extensão minimiza as
janelas visíveis da área de trabalho atual e guarda quais eram. Se nenhuma
janela estiver visível, ela restaura as que guardou. Se você abrir outra janela
nesse meio-tempo, o próximo toque no canto minimiza de novo em vez de restaurar.

Depois de cada toque há uma pausa de 0,6 segundo, para que o mouse parado no
canto não fique alternando.

## Instalação

```bash
curl -fsSL https://raw.githubusercontent.com/shovelcheco2/show-desktop-corner/main/instalar.sh | bash
```

Depois saia e entre de novo: no Wayland, o GNOME só carrega extensões novas
no login. Rode o mesmo comando para atualizar.

Pelo repositório:

```bash
git clone https://github.com/shovelcheco2/show-desktop-corner.git
cd show-desktop-corner
./instalar.sh
```

A extensão vai para `~/.local/share/gnome-shell/extensions`, sem `sudo`.

Desinstalar: `./instalar.sh --remover`, ou
`curl -fsSL https://raw.githubusercontent.com/shovelcheco2/show-desktop-corner/main/instalar.sh | bash -s -- --remover`.

### Requisitos

GNOME Shell 50. Testado no GNOME 50 (Ubuntu 26.04).

## Créditos

Desenvolvido com auxílio de ferramentas de IA.

## Licença

[MIT](LICENSE)
