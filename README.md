# Contrast Studio

[Open app](https://contrast-studio-7oh.pages.dev/) · [Download ZIP](https://github.com/zinxblaze/contrast-studio/archive/refs/heads/main.zip)

Check whether text is readable against a solid background. Pick two colors, enter hex values (`#RGB` or `#RRGGBB`), or start with a preset. Swap the colors to preview the reverse pairing, then choose **Copy CSS** to reuse it.

| Text | WCAG AA | WCAG AAA |
| --- | ---: | ---: |
| Normal | 4.5:1 | 7:1 |
| Large (18 pt regular or 14 pt bold) | 3:1 | 4.5:1 |

The verdict uses the full ratio, even when the display rounds it up. For gradients or transparent layers, check the final rendered colors separately.

**Offline** · Extract the ZIP and open `index.html`. Keep the folder intact.

**Tests** · `npm test` with Node.js 18+ · [MIT license](LICENSE)
