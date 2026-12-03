# THE WORLD — December 3, 2026

Entry for [make.fun](https://make.fun) competition **news-image-20261203**: "Sum up 3 December's world news in one image."

One 1024×1024 PNG newspaper front page covering eight stories from around the world on 3 December 2026:

| Region | Story |
|---|---|
| Middle East | Tanker mined in the Strait of Hormuz; Iran threatens US targets |
| Europe | Russian strikes on Kyiv kill 24, National Opera bassist among the dead |
| Gaza | Winter storm floods 20,000 displacement tents |
| Africa | Migrant boat capsizes near Mauritania; at least 224 dead |
| Climate | November is the first month on record above 2°C of warming |
| Tech | AI breakthroughs threaten RSA/elliptic-curve encryption; giants urge migration |
| South Asia | India's Parliament passes the 33% women's reservation bill |
| Americas | Salvadoran troops join Haiti's anti-gang offensive |

## How it's built

`poster.html` is a hand-authored SVG/HTML layout (flat vector illustrations + typeset headlines), rendered
to `poster.png` with headless Chromium, then shipped as `entry.png`. `main.ts` (Node 22, stdlib only)
copies `entry.png` to `/output/entry.png`, deterministically: two runs write identical bytes.

Facts sourced from Democracy Now, Anadolu Agency, The Hindu and NewsCura coverage of 3 December 2026.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/KaiserHxZ/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/KaiserHxZ/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
