"""Subsets the fonts to the characters the page uses and writes ../index.html. Usage: build.py FONT_DIR"""
import base64,subprocess,sys,pathlib
here=pathlib.Path(__file__).parent; F=pathlib.Path(sys.argv[1]); s=(here/'page.html').read_text('utf-8')
han=''.join(sorted({c for c in s if ord(c)>0x2e80})); lat=''.join(map(chr,range(32,127)))+'āǎàáēéěèīíǐìōóǒòūúǔùǘüĀ–—·×→−₹£©…’'
out=[]
for fam,f,txt,w in [('Anton','anton.ttf',lat,'400'),('Inter T','inter.ttf',lat,'100 900'),('JB Mono','mono7.ttf',lat,'700'),('SC Black','sans9.ttf',han,'400 900'),('SC Serif','serif9.ttf','上海','900')]:
    o=F/(f+'.woff2'); subprocess.run([str(F/'v/bin/fonttools'),'subset',str(F/f),'--text='+txt,'--flavor=woff2','--output-file='+str(o),'--layout-features=kern,liga,mark,ccmp'],check=True)
    b=o.read_bytes(); print(fam,len(b)); out.append(f'@font-face{{font-family:"{fam}";font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b).decode()}) format("woff2")}}')
r=s.replace('/*FONTS*/','\n'.join(out)); (here.parent/'index.html').write_text(r,'utf-8'); print('total',len(r.encode()))
