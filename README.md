# Show Desktop Corner

Extensão do GNOME que mostra a área de trabalho ao levar o mouse ao canto inferior direito da tela. Levando de novo, as janelas voltam.

## Instalação

```bash
DEST=~/.local/share/gnome-shell/extensions/show-desktop-corner@local
mkdir -p "$DEST" && cp extension.js metadata.json "$DEST"
gnome-extensions enable show-desktop-corner@local
```

Depois saia e entre de novo na sessão.

Testado no GNOME 50.
