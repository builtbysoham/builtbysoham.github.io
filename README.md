# builtbysoham.github.io

Personal site, in English and Simplified Chinese. `index.html` is the whole site in one file, with nothing loaded from other servers.

## Editing

Edit `src/page.html`, then rebuild `index.html`:

    python3 src/build.py FONT_DIR

`build.py` cuts the fonts down to the characters the page uses, so run it again after adding any new Chinese text.
`FONT_DIR` needs these files, made from Google Fonts, and a virtualenv named `v` with `fonttools` and `brotli`:

- `anton.ttf`: Anton
- `inter.ttf`: Inter Tight (variable)
- `mono7.ttf`: JetBrains Mono at weight 700
- `sans9.ttf`: Noto Sans SC at weight 900
- `serif9.ttf`: Noto Serif SC at weight 900

To show a WeChat button, set `WECHAT` near the top of the script in `src/page.html`.
