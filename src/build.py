"""Refreshes the fonts inside style.css so they cover every character the site uses. Usage: python3 src/build.py FONT_DIR"""
import base64,pathlib,re,subprocess,sys
root=pathlib.Path(__file__).resolve().parent.parent; F=pathlib.Path(sys.argv[1])
s=''.join(p.read_text('utf-8') for p in [*sorted(root.glob('*.html')),root/'site.js'])
han=''.join(sorted({c for c in s if ord(c)>0x2e80})); lat=''.join(map(chr,range(32,127)))+'āǎàáēéěèīíǐìōóǒòūúǔùǘüĀ–—·×→−₹£¥©…’'
out=[]
for fam,f,txt,w in [('Anton','anton.ttf',lat,'400'),('Inter T','inter.ttf',lat,'100 900'),('JB Mono','mono7.ttf',lat,'700'),('SC Black','sans9.ttf',han,'400 900'),('SC Serif','serif9.ttf','上海','900')]:
    o=F/(f+'.woff2'); subprocess.run([str(F/'v/bin/fonttools'),'subset',str(F/f),'--text='+txt,'--flavor=woff2','--output-file='+str(o),'--layout-features=kern,liga,mark,ccmp'],check=True)
    out.append(f'@font-face{{font-family:"{fam}";font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(o.read_bytes()).decode()}) format("woff2")}}')
css=(root/'style.css').read_text('utf-8'); rest=re.sub(r'@font-face\{[^}]*\}\n?','',css)
(root/'style.css').write_text('\n'.join(out)+'\n'+rest.lstrip('\n'),'utf-8'); print('fonts',len(out),'removed',css.count('@font-face'),'han',len(han))
