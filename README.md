# builtbysoham.github.io

Personal site, in English and Simplified Chinese. Nothing is loaded from other servers.

- `index.html`, `shanghai.html`, `work.html`, `about.html`, `contact.html`: the pages
- `site.js`: the projects, awards, phrases and all the motion
- `style.css`: the look, with the fonts built in

## Editing

Edit those files directly. After adding new Chinese text, refresh the fonts:

    python3 src/build.py FONT_DIR

`FONT_DIR` needs these files, made from Google Fonts, and a virtualenv named `v` with `fonttools` and `brotli`:

- `anton.ttf`: Anton
- `inter.ttf`: Inter Tight (variable)
- `mono7.ttf`: JetBrains Mono at weight 700
- `sans9.ttf`: Noto Sans SC at weight 900
- `serif9.ttf`: Noto Serif SC at weight 900

To show a WeChat button, set `WECHAT` at the top of `site.js`.
