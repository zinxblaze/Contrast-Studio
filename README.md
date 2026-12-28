# Contrast Studio

[Open app](https://contrast-studio-7oh.pages.dev/) · [Download ZIP](https://github.com/zinxblaze/Contrast-Studio/archive/refs/heads/main.zip)

Check whether text is readable against a solid background. Pick two colors, enter hex values (`#RGB` or `#RRGGBB`), or start with a preset. Swap the colors to preview the reverse pairing, then choose **Copy CSS** to reuse it.

## Reading the results

| Text | WCAG AA | WCAG AAA |
| --- | ---: | ---: |
| Normal | 4.5:1 | 7:1 |
| Large (18 pt regular or 14 pt bold) | 3:1 | 4.5:1 |

The verdict uses the full ratio, even when the display rounds it up. For gradients or transparent layers, check the final rendered colors separately.

## Try a borderline color

Enter `#777777` on `#FFFFFF`. The ratio is about **4.48:1**, just below AA for normal text. Darken the foreground to `#767676` to reach about **4.54:1**. Swapping the pair changes the preview but keeps the same ratio.

Use opaque three- or six-digit hex values. A passing pair covers the selected colors only. Check actual text sizes and other page elements separately.

## Local development

[contrast.js](src/contrast.js) converts each color to relative luminance and compares the two values. [app.js](app.js) connects the inputs, preview and CSS copy button. Run the [contrast tests](test/contrast.test.js) when changing thresholds or rounding.

**Offline** · Extract the ZIP and open `index.html`. Keep the folder intact.

**Tests** · `npm test` with Node.js 18+ · [MIT license](LICENSE)
