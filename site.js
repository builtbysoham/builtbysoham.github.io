{
/* ---- Edit these ---- */
const EMAIL="handasoham@gmail.com", LINKEDIN="https://www.linkedin.com/in/soham-handa-174b40235";
const WECHAT=""; /* put your WeChat ID between the quotes and a copy button appears in the footer */
/* Text pairs are [English, 中文]. */
const V=[
 {w:"JAN 27",c:"SHANGHAI",n:["Shanghai Venture","上海新项目"],t:["NEW VENTURE","全新项目"],s:["STEALTH","保密中"],k:"#7f9bff",live:1,cat:["Founder, launching 2027","创始人 · 2027年启动"],d:["A new venture built on the ground in Shanghai with a cross-cultural founding team. The idea is under wraps until launch.","与跨文化创始团队在上海落地打造的新项目，发布前暂时保密。"],g:[["Spring 2027","2027年春"],["Stealth","保密"]]},
 {w:"2026",c:"ZAMEEN",n:["Zāmeen","Zāmeen"],t:["APPAREL BRAND","服装品牌"],s:["SOLD OUT","已售罄"],k:"#ff8a3d",cat:["Sales lead, Brand Wars","销售负责人 · Brand Wars"],d:["Led sales for an apparel brand in Tetr's Brand Wars competition. Our black One Culture jacket sold out and became the most-wanted piece in the range.","在 Tetr 的 Brand Wars 品牌竞赛中负责服装品牌的销售。黑色 One Culture 夹克售罄，成为系列中最抢手的单品。"],g:[["Sales lead","销售负责人"],["Sold-out jacket","售罄夹克"]]},
 {w:"2026",c:"SOL",n:["Sol","Sol"],t:["STREETWEAR","街头服饰"],s:["LAUNCHED","已发布"],k:"#ff5a40",cat:["Co-founder, apparel","联合创始人 · 服装"],d:["A youth streetwear label built around individuality. Led product, branding, pricing and go-to-market, ran the first production run of 100 cotton tees and an in-person retail launch.","主张个性的年轻街头品牌。负责产品、品牌、定价与上市，完成首批100件纯棉T恤的生产，并举办线下发售。"],g:[["100-tee first run","首批100件T恤"],["Retail launch","线下发售"]]},
 {w:"2026",c:"TETR HACK",n:["Global Startup Hackathon","全球创业黑客松"],t:["TETR COLLEGE","TETR商学院"],s:["TOP 8","八强"],k:"#ffd23f",cat:["Finalist, startup challenge","决赛入围 · 创业挑战赛"],d:["Reached the top eight finalist teams, building and pitching a business concept with an international team under time pressure.","与国际团队在限时压力下完成商业方案并路演，跻身决赛八强。"],g:[["Finalist","决赛团队"],["Pitching","路演"]]},
 {w:"2026",c:"STUDENT LEAD",n:["Student Leadership","学生事务"],t:["TETR COLLEGE","TETR商学院"],s:["30% SAVED","省下30%"],k:"#7ee081",cat:["Leadership at Tetr","Tetr 学生代表"],d:["Negotiated a group gym deal that cut a three-month membership from ₹12,000 to ₹8,400 per student, and ran for Tetr President.","为同学谈下健身房团购价，三个月会员从每人12,000卢比降至8,400卢比，并参选 Tetr 学生会主席。"],g:[["₹12,000 → ₹8,400","₹12,000 → ₹8,400"],["Negotiation","谈判"]]},
 {w:"2025",c:"WEB DEV",n:["Freelance Web Dev","自由网站开发"],t:["SMALL BUSINESS SITES","小企业网站"],s:["ACTIVE","进行中"],k:"#b388ff",cat:["Freelance, 2025 to present","自由职业 · 2025年至今"],d:["Designing and building websites for small businesses with AI-assisted tools, including Mindful Momentum and L Code Driving School.","借助 AI 工具为小企业设计和开发网站，客户包括 Mindful Momentum 和 L Code 驾校。"],g:[["Mindful Momentum","Mindful Momentum"],["L Code Driving School","L Code 驾校"]]},
 {w:"LEEDS",c:"TRINKETS",n:["Timeless Trinkets","Timeless Trinkets"],t:["JEWELLERY RETAIL","首饰零售"],s:["43% MARGIN","利润率43%"],k:"#ff8fdc",cat:["Founder, student venture","创始人 · 学生创业"],d:["A jewellery and accessories venture I ran end to end: product selection, pricing, promotion and stock. About £300 in sales at a 43% margin.","独立运营的首饰配饰生意，选品、定价、推广、库存全包。销售额约300英镑，利润率43%。"],g:[["About £300 sales","销售额约£300"],["43% margin","利润率43%"]]},
 {w:"2026",c:"VIBE",n:["VIBE Gummies","VIBE 功能软糖"],t:["FUNCTIONAL GUMMIES","功能软糖"],s:["IN R&D","研发中"],k:"#ffb03b",cat:["Founder, food","创始人 · 食品"],d:["Four functional SKUs, ON, OFF, UP and GO, planned for a Gurugram launch. Sourcing manufacturers on a lean budget.","ON、OFF、UP、GO 四款功能软糖，计划在古尔冈上市，正以精简预算寻找代工厂。"],g:[["4 SKUs","4款产品"],["Sourcing","寻找工厂"]]},
 {w:"2026",c:"SLING",n:["Sling Lunch Bag","斜挎午餐包"],t:["CROSSBODY CARRY","斜挎包"],s:["PROTOTYPE","打样中"],k:"#5fd3e0",cat:["Product design","产品设计"],d:["A side-opening sling for 16 to 25 year olds: its own flat bottle compartment, lunch-box access and a laptop sleeve.","面向16至25岁人群的侧开斜挎包：独立水瓶仓、午餐盒取放口和电脑夹层。"],g:[["Prototype","样品阶段"],["Gurugram makers","古尔冈工坊"]]}];
const PIC=[
 '<path d="M60 170h180v-90l-90-34-90 34z" fill="#0c0c0c"/><path d="M60 80l90 34 90-34M150 114v56" stroke="#7f9bff" stroke-width="5" fill="none"/><g class="fo"><circle cx="150" cy="96" r="34" fill="#ff3b1f"/><text x="150" y="113" text-anchor="middle" font-size="48" font-family="Anton,Impact" fill="#f4efe6">?</text></g>',
 '<g class="fo"><path d="M112 50l-46 26-14 84 28 6 10-52v72h120v-72l10 52 28-6-14-84-46-26-20 14h-36z" fill="#0c0c0c"/><path d="M150 64v122" stroke="#ff8a3d" stroke-width="5" stroke-dasharray="7 4"/><path d="M112 50l38 34 38-34-20 14h-36z" fill="#444"/><path d="M104 142h26M170 142h26" stroke="#ff8a3d" stroke-width="5"/></g>',
 '<g class="fo"><path d="M114 48l-58 32 18 38 22-10v80h108v-80l22 10 18-38-58-32q-36 26-72 0z" fill="#f4efe6" stroke="#0c0c0c" stroke-width="5" stroke-linejoin="round"/><circle cx="150" cy="118" r="20" fill="#ff3b1f"/><path d="M150 86v-8M150 158v-8M118 118h-8M190 118h-8M127 95l-6-6M179 147l-6-6M173 95l6-6M127 141l-6 6" stroke="#ff3b1f" stroke-width="6" stroke-linecap="round"/></g>',
 '<path d="M30 188h240v-22H30z" fill="#0c0c0c"/><path d="M50 40l60 126H20z" fill="#fff" opacity=".6" class="tw"/><path d="M250 40l30 126h-90z" fill="#fff" opacity=".6" class="tw d2"/><g class="fo"><path d="M116 62h68v34q0 34-34 34t-34-34z" fill="#ff3b1f" stroke="#0c0c0c" stroke-width="5"/><path d="M116 72h-20q0 34 26 34M184 72h20q0 34-26 34M150 130v22M124 160h52" fill="none" stroke="#0c0c0c" stroke-width="8"/><text x="150" y="108" text-anchor="middle" font-size="36" font-family="Anton,Impact">8</text></g>',
 '<g class="fo"><path d="M96 118h108" stroke="#0c0c0c" stroke-width="14"/><rect x="72" y="78" width="24" height="80" rx="8"/><rect x="50" y="92" width="20" height="52" rx="7"/><rect x="204" y="78" width="24" height="80" rx="8"/><rect x="230" y="92" width="20" height="52" rx="7"/></g><g class="fo d2"><circle cx="86" cy="76" r="30" fill="#ff3b1f"/><text x="86" y="87" text-anchor="middle" font-size="28" font-family="Anton,Impact" fill="#fff">−30</text></g>',
 '<rect x="52" y="56" width="196" height="130" rx="12" fill="#fff" stroke="#0c0c0c" stroke-width="5"/><path d="M52 84h196" stroke="#0c0c0c" stroke-width="5"/><circle cx="70" cy="70" r="5" fill="#ff3b1f"/><circle cx="86" cy="70" r="5" fill="#ffd23f"/><rect x="70" y="100" width="76" height="68" rx="6" fill="#ff3b1f"/><rect x="160" y="102" width="70" height="12"/><rect x="160" y="124" width="50" height="8" opacity=".5"/><g class="fo"><path d="M196 138l40 18-17 6-7 17z" fill="#2f5bff" stroke="#0c0c0c" stroke-width="4" stroke-linejoin="round"/></g>',
 '<g class="fo"><circle cx="150" cy="140" r="46" fill="none" stroke="#0c0c0c" stroke-width="20"/><circle cx="150" cy="140" r="46" fill="none" stroke="#ffd23f" stroke-width="11"/><path d="M126 62h48l18 20-42 34-42-34z" fill="#fff" stroke="#0c0c0c" stroke-width="5" stroke-linejoin="round"/><path d="M108 82h84M138 82l12 34 12-34-12-20z" fill="none" stroke="#0c0c0c" stroke-width="3"/></g><path class="tw" d="M226 60l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill="#fff"/><path class="tw d2" d="M74 100l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="#fff"/>',
 ["#ff3b1f,ON,84,90,","#2f5bff,OFF,212,86,d2","#7ee081,UP,104,156,d3","#ff6ad5,GO,196,156,d2"].map(x=>{const[a,b,X,Y,d]=x.split(",");return`<g class="fo ${d}"><rect x="${X-36}" y="${Y-28}" width="72" height="56" rx="24" fill="${a}" stroke="#0c0c0c" stroke-width="5"/><text x="${X}" y="${+Y+10}" text-anchor="middle" font-size="27" font-family="Anton,Impact">${b}</text></g>`}).join(""),
 '<g class="fo"><path d="M86 96Q150 -20 214 96" fill="none" stroke="#0c0c0c" stroke-width="9"/><rect x="70" y="86" width="160" height="96" rx="20" fill="#f4efe6" stroke="#0c0c0c" stroke-width="5"/><path d="M84 108h132" stroke="#ff3b1f" stroke-width="6"/><rect x="184" y="120" width="30" height="50" rx="8" fill="#2f5bff" stroke="#0c0c0c" stroke-width="4"/><rect x="90" y="124" width="78" height="42" rx="7" fill="#ffd23f" stroke="#0c0c0c" stroke-width="4"/></g>'];
const WANT=[[["Makers and factories","工厂与制造商"],["People who can turn a sketch into a sample, and a sample into a first run.","能把草图变成样品，再把样品变成首批订单的伙伴。"]],[["Building","正在打造"],["A new venture, made on the ground in Shanghai with a cross-cultural founding team.","与跨文化创始团队一起，在上海落地打造全新项目。"]],[["First customers","第一批用户"],["Anyone in the city willing to try something new and tell us the truth about it.","愿意尝试新产品，并且说真话的上海朋友。"]]];
/* audio/1.mp3 to audio/6.mp3 are these phrases in this order: record a new file if you change one */
const PH=[["你好！我是 Soham，来自英国利兹。","Nǐ hǎo! Wǒ shì Soham, láizì Yīngguó Lìzī.","Hello! I'm Soham, from Leeds in the UK."],["我在找工厂做样品。","Wǒ zài zhǎo gōngchǎng zuò yàngpǐn.","I'm looking for a factory to make samples."],["起订量是多少？","Qǐdìngliàng shì duōshao?","What is the minimum order?"],["我正在上海打造新项目。","Wǒ zhèngzài Shànghǎi dǎzào xīn xiàngmù.","I'm building something new in Shanghai."],["可以加个微信吗？","Kěyǐ jiā ge Wēixìn ma?","Can we connect on WeChat?"],["谢谢您，合作愉快！","Xièxie nín, hézuò yúkuài!","Thank you, here's to working together!"]];
const FIG=[[150,"","+",["businesses built","个创业项目"]],[504,"$","K+",["revenue generated","美元累计营收"]],[180,"$","K+",["funds raised","美元累计融资"]],[7,"","",["countries in four years","个国家，四年"]]];
const AW=[["King's Scout Award","国王童军奖",["2025","2025"],["The top award in UK Scouting","英国童军的最高奖项"]],["Gold Duke of Edinburgh's Award","爱丁堡公爵金奖",["2025","2025"],["The highest of its three levels","三个级别中的最高级"]],["ATCL Diploma","ATCL 文凭",["Distinction","优异"],["Communication Skills, Trinity College London","沟通技能，伦敦圣三一学院"]],["ESB Spoken English","ESB 英语口语",["Distinction","优异"],["English Speaking Board","英语口语委员会认证"]],["Cambridge & Durham debating","剑桥与杜伦辩论赛",["Finalist","决赛选手"],["Debating competition","辩论竞赛"]],["House debating","学院辩论赛",["Champion","冠军"],["School competition","校内比赛"]],["Scout Patrol Leader","童军小队长",["Leader","队长"],["Scouting leadership role","童军领导职务"]],["Shanghai","上海",["16 Jan 2027","2027年1月16日"],["The next stamp","下一枚印章"]]];
const KIT=[[["Business","商业"],["Business development, e-commerce operations, product development, pricing, market research, inventory, retail","商务拓展、电商运营、产品开发、定价、市场调研、库存、零售"]],[["Digital","数字"],["Website development, digital marketing, data analysis, Excel, Google Workspace, AI tools","网站开发、数字营销、数据分析、Excel、Google Workspace、AI 工具"]],[["People","团队"],["Public speaking, negotiation, stakeholder engagement, team leadership, cross-cultural work","演讲、谈判、沟通协调、团队领导、跨文化合作"]]];
const WHY=[[["Collab","合作"],"CLB"],[["Hire me","聘请你"],"HRE"],[["Build a brand","做品牌"],"BLD"],[["Just say hi","打个招呼"],"HI"]];
const BIG=["HELLO SHANGHAI","  你好，上海  ","LANDING 16 JAN"," 一起做点大事 ","BUILD WITH ME "];
const CAPS=[["Cabin crew, seats for landing","请系好安全带"],["Through the clouds","穿过云层"],["Touchdown, Shanghai","上海，到了"]];

const $=i=>document.getElementById(i)||document.createElement("div"),has=i=>!!document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let L=0,pick=0,who="",msg="";
try{const s=localStorage.getItem("lang");L=s?+(s==="zh"):+/^zh/i.test(navigator.language||"")}catch(e){L=+/^zh/i.test(navigator.language||"")}
const t=p=>p[L];

/* split-flap engine: one timer drives every tile */
const AZ="ABCDEFGHJKLMNPRSTUVWXYZ0123456789",jobs=new Set();
const cells=(s,n)=>[...(s+" ".repeat(n))].slice(0,n);
const flap=(s,n,c="")=>`<span class="fl ${c}" data-t="${esc(s)}" data-n="${n}">${cells(s,n).map(x=>`<i>${esc(x)}</i>`).join("")}</span>`;
const roll=(el,s,lag=0)=>{cells(s,el.children.length).forEach((ch,i)=>{const e=el.children[i];for(const j of jobs)if(j.e===e)jobs.delete(j);
  if(calm){e.textContent=ch;return}if(e.textContent===ch&&ch===" ")return;jobs.add({e,ch,n:5+((i*5+lag)%9)+lag})})};
setInterval(()=>{for(const j of jobs){if(--j.n>0){if(j.n<9)j.e.textContent=AZ[Math.random()*AZ.length|0]}else{j.e.textContent=j.ch;jobs.delete(j);if(j.e.animate)j.e.animate([{transform:"perspective(200px) rotateX(-70deg)"},{transform:"none"}],{duration:200,easing:"ease-out"})}}},55);

$("h1").innerHTML=["SOHAM","HANDA"].map(w=>`<span aria-hidden="true">${[...w].map(c=>`<b>${c}</b>`).join("")}</span>`).join("");
if(!calm&&$("h1").animate)document.querySelectorAll("#h1 b").forEach((b,i)=>b.animate([{transform:"translateY(-120%) rotate(14deg)"},{transform:"translateY(6%) rotate(-2deg)",offset:.75},{transform:"none"}],{duration:800,delay:i*55,easing:"cubic-bezier(.2,.8,.3,1)",fill:"backwards"}));
$("big").innerHTML=cells(BIG[0],14).map(c=>`<i>${c}</i>`).join("");roll($("big"),BIG[0]);
let bi=0;if(!calm)setInterval(()=>{if(!document.hidden)roll($("big"),BIG[bi=(bi+1)%BIG.length])},4200);
if(calm&&has("arcs")&&$("arcs").pauseAnimations){$("arcs").setCurrentTime(4.5);$("arcs").pauseAnimations()}
const M=["Next stop Shanghai","下一站，上海","Found a gap","找到空白","Built the thing","做出产品","Sold it","卖出去"].map(x=>`<span>${x}</span>`).join("");$("mq").innerHTML=M+M+M+M;

/* skyline */
{let r=91;const R=()=>(r=r*16807%2147483647)/2147483647;let o=`<defs><linearGradient id="gt" x1="0" x2="1"><stop offset="0" stop-color="#5661b8"/><stop offset="1" stop-color="#262a63"/></linearGradient><linearGradient id="gp" x1="0" x2="1"><stop offset="0" stop-color="#ff5b8d"/><stop offset="1" stop-color="#b30d4c"/></linearGradient><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b1a4c"/><stop offset="1" stop-color="#0b0d1f"/></linearGradient></defs>`;
const win=(x,y,w,h)=>{let s="";for(let b=y+9;b<y+h-8;b+=13)for(let a=x+6;a<x+w-7;a+=10)if(R()>.5)s+=`<rect ${R()>.93?'class="tw"':""} x="${a|0}" y="${b|0}" width="4" height="6" fill="#ffd23f" opacity="${(.4+R()*.6).toFixed(2)}"/>`;return s};
for(let x=0;x<1200;){const w=34+R()*48,h=70+R()*110;o+=`<rect x="${x|0}" y="${430-h|0}" width="${w+1|0}" height="${h|0}" fill="#2b2558"/>`;x+=w}
o+=`<path d="M560 430V205h8v-32h8v-30h8v-28l10-40 10 40v28h8v30h8v32h8v225z" fill="url(#gt)"/>`+win(562,210,64,215);
o+=`<path d="M652 430l10-330h66l12 330z" fill="url(#gt)"/><path d="M677 110h36l-5 32h-26z" fill="#ff7a5d"/>`+win(664,150,64,275);
o+=`<path d="M766 430C768 280 776 130 806 28c14 60 26 220 48 402z" fill="url(#gt)"/><path d="M806 28c4 120 18 260 48 402h-26C814 290 800 150 806 28z" fill="#1b1e4d"/>`+win(778,170,48,255);
o+=`<path d="M296 430l40-150h8l40 150h-14l-30-112-30 112z" fill="#6a4a9c"/><rect x="334" y="60" width="12" height="370" fill="#6a4a9c"/><rect x="338" y="8" width="4" height="60" fill="#ffd3e0"/><circle cx="340" cy="296" r="46" fill="url(#gp)"/><circle cx="340" cy="150" r="29" fill="url(#gp)"/><circle cx="340" cy="86" r="12" fill="url(#gp)"/><path d="M294 296h92M311 150h58" stroke="#ffd3e0" stroke-width="5" stroke-dasharray="5 6" class="tw"/><circle cx="340" cy="6" r="5" fill="#fff" class="tw"/>`;
for(let x=-10;x<1210;){const w=52+R()*70,h=46+R()*88;if((x+w>288&&x<392)||(x+w>552&&x<860)){x+=24;continue}o+=`<rect x="${x|0}" y="${430-h|0}" width="${w|0}" height="${h|0}" fill="#15132f"/>`+win(x,430-h,w,h);x+=w+3}
o+=`<rect y="410" width="1200" height="8" fill="#0b0d1f"/><g class="train"><rect y="396" width="220" height="15" rx="7" fill="#f4efe6"/><path d="M14 402h196" stroke="#2f5bff" stroke-width="5" stroke-dasharray="14 5"/></g><rect y="430" width="1200" height="170" fill="url(#wt)"/>`;
for(let i=0;i<54;i++)o+=`<rect ${i%4?"":'class="tw"'} x="${R()*1180|0}" y="${438+R()*150|0}" width="${20+R()*80|0}" height="3" rx="1" fill="${["#ff5b8d","#ffd23f","#ff7a5d"][i%3]}" opacity="${(.2+R()*.45).toFixed(2)}"/>`;
o+=`<g class="boat"><path d="M0 482h130l-18 24H16z" fill="#0c0c0c"/><path d="M22 482v-16h78v16z" fill="#ff3b1f"/><path d="M28 474h68" stroke="#ffd23f" stroke-width="5" stroke-dasharray="6 6"/></g>`;
$("sky").innerHTML=`<svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice">${o}</svg>`;
const cloud=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${f}"><ellipse cx="0" cy="0" rx="150" ry="38"/><circle cx="-60" cy="-26" r="46"/><circle cx="10" cy="-48" r="64"/><circle cx="76" cy="-20" r="42"/></g>`;
const cs=(n,f,a,b)=>`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${Array.from({length:n},()=>cloud(R()*1600|0,120+R()*740|0,(a+R()*b).toFixed(2),f)).join("")}</svg>`;
$("c1").innerHTML=cs(8,"#ffe9cf",.6,.7);$("c2").innerHTML=cs(7,"#fff",1.2,1.1)}

/* landing, driven by scroll */
let capI=-1,queued=false;
const land=()=>{queued=false;if(!has("land"))return;const b=$("land").getBoundingClientRect(),h=innerHeight;if(!calm&&(b.bottom<-50||b.top>h+50))return;
 const p=calm?1:Math.min(1,Math.max(0,-b.top/(b.height-h))),q=Math.min(1,p/.85),ease=1-(1-q)**3;
 $("day").style.opacity=1-Math.min(1,Math.max(0,(p-.3)/.45));
 $("sun").style.transform=`translateY(${p*62}vh)`;
 $("han").style.transform=`translateY(${(1-ease)*26}vh) scale(${.7+ease*.3})`;$("han").style.opacity=Math.min(1,.12+p*1.6);
 $("sky").style.transform=`translateY(${(1-ease)*92}%)`;
 $("c1").style.transform=`translateY(${20-p*150}%)`;$("c2").style.transform=`translateY(${45-p*260}%) scale(${1+p*.5})`;
 $("alt").textContent=(Math.round(35000*(1-q)**1.6/50)*50).toLocaleString("en-US");
 const i=p<.3?0:p<.68?1:2;if(i!==capI){capI=i;const c=$("cap");c.innerHTML=`<span>${t(CAPS[i])}</span>`;if(!calm&&c.animate)c.animate([{transform:"translateY(70px)",opacity:0},{transform:"none",opacity:1}],{duration:450,easing:"cubic-bezier(.2,.8,.2,1)"})}};
const ask=()=>{if(!queued){queued=true;requestAnimationFrame(land)}};
addEventListener("scroll",ask,{passive:true});addEventListener("resize",ask);

/* countdown: 16 Jan 2027 00:00 in Shanghai */
const LAND=Date.UTC(2027,0,15,16);
const tick=()=>{if(!has("cd")){const n=new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Shanghai",hour:"2-digit",minute:"2-digit"});$("clock2").textContent=(L?"上海 ":"SHA ")+n;return}const d=LAND-Date.now(),a=Math.abs(d),up=d<=0,c=$("cd").children,u=L?["天","小时","分","秒"]:["days","hours","minutes","seconds"];
 [Math.floor(a/864e5),Math.floor(a/36e5)%24,Math.floor(a/6e4)%60,Math.floor(a/1e3)%60].forEach((v,i)=>{const s=String(v).padStart(2,"0"),b=c[i].firstChild;if(b.textContent!==s){b.textContent=s;if(!calm&&b.animate)b.animate([{transform:"translateY(-18%)",opacity:.3},{transform:"none",opacity:1}],{duration:220})}if(c[i].lastChild.textContent!==u[i])c[i].lastChild.textContent=u[i]});
 const x=up?["On the ground since 16 January 2027. Spring term runs until 14 May.","2027年1月16日已抵达上海，春季学期至5月14日。"]:["Touchdown on 16 January 2027. Spring term runs from 20 January to 14 May, and a new venture gets built inside it.","2027年1月16日抵达。春季学期从1月20日到5月14日，新项目就在这段时间里诞生。"];
 if($("cdl").textContent!==t(x))$("cdl").textContent=t(x);
 const now=new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Shanghai",hour:"2-digit",minute:"2-digit"});$("clock").textContent=now;$("clock2").textContent=(L?"上海 ":"SHA ")+now};

/* pass printer */
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const bars=h=>{let x=0,s=h%2147483646+1,o="";while(x<300){s=s*16807%2147483647;const w=1+s%5;o+=`<rect x="${x}" width="${w}" height="60"/>`;x+=w+1+(s>>5)%4}return`<svg class="bar" viewBox="0 0 300 60" preserveAspectRatio="none">${o}</svg>`};
const pass=go=>{const n=who||(L?"你的名字":"Your name"),h=hash(n+pick),w=WHY[pick],seat=1+h%32+"ABCDEF"[h%6],fl="SH"+(100+(h>>>7)%900),z=(a,b)=>L?b:a;
 $("pass").innerHTML=`<div><small>${z("Passenger","乘客")}</small><b class="n">${esc(n)}</b><small>${z("Route","航线")}</small><b>${z("You → Soham","你 → Soham")}</b><div class="pg"><div><small>${z("Flight","航班")}</small><b>${fl}</b></div><div><small>${z("Gate","登机口")}</small><b>Z${1+(h>>>3)%9}</b></div><div><small>${z("Seat","座位")}</small><b>${seat}</b></div></div>${bars(h)}</div><div><small>${z("Class","舱位")}</small><b>${w[1]}</b><small>${z("Boarding","登机")}</small><b>${z("Now","现在")}</b><small>${z("To","到达")}</small><b>SHA</b></div>`;
 msg=L?`你好 Soham！我是${who||"……"}，航班 ${fl}，座位 ${seat}。登机原因：${t(w[0])}。`:`Hi Soham! I'm ${who||"..."}, seat ${seat} on flight ${fl}. Boarding for: ${t(w[0])}.`;
 $("ml").href=`mailto:${EMAIL}?subject=${encodeURIComponent("Boarding pass "+fl)}&body=${encodeURIComponent(msg)}`;
 $("note").textContent=z("Send it to ","发送至 ")+EMAIL;
 if(go&&!calm){const p=$("pass");p.classList.remove("out");void p.offsetWidth;p.classList.add("out")}};
const copy=(s,done)=>{const old=()=>{const a=document.createElement("textarea");a.value=s;a.style.cssText="position:fixed;opacity:0";document.body.append(a);a.select();let k=false;try{k=document.execCommand("copy")}catch(e){}a.remove();done(k)};try{navigator.clipboard.writeText(s).then(()=>done(true),old)}catch(e){old()}};
const why=()=>$("why").innerHTML=WHY.map((w,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===pick}">${t(w[0])}</button>`).join("");

/* phrase audio: one player, so a new phrase stops the last */
const EAR='<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8.5q3 3.5 0 7M18.7 5.5q5.6 6.5 0 13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
const snd=new Audio();let on=null,open=0;
const hush=()=>{snd.pause();if(on){on.classList.remove("on");on=null}};
snd.onended=hush;
const say=(b,i,r)=>{const again=on===b;hush();if(again)return;const f="audio/"+(i+1)+".mp3";if(snd.dataset.f!==f){snd.src=f;snd.dataset.f=f}
 snd.currentTime=0;snd.defaultPlaybackRate=snd.playbackRate=r;on=b;b.classList.add("on");const p=snd.play();if(p&&p.catch)p.catch(e=>{if(e.name!=="AbortError")hush()})};

/* draw everything in the chosen language */
const draw=first=>{document.documentElement.lang=L?"zh-CN":"en";$("en").setAttribute("aria-pressed",!L);$("zh").setAttribute("aria-pressed",!!L);
 document.querySelectorAll("[data-zh]").forEach(e=>{if(e.dataset.en===undefined)e.dataset.en=e.textContent;e.textContent=L?e.dataset.zh:e.dataset.en});
 if(first)$("rows").innerHTML=V.map((v,i)=>`<a class="row${v.live?" live":""}" href="work.html#v${i}" aria-label="${esc(v.n[0])}">${flap(v.w,6)}${flap(v.c,12)}${flap(t(v.t),20)}${flap(t(v.s),10,"st")}</a>`).join("");
 else[...$("rows").children].forEach((r,i)=>{roll(r.children[2],t(V[i].t),i);roll(r.children[3],t(V[i].s),i)});
 $("tix").innerHTML=V.map((v,i)=>`<article class="tk" id="v${i}" style="--k:${v.k}"><div class="pic"><svg viewBox="0 0 300 210" aria-hidden="true">${PIC[i]}</svg><u>${v.w}</u><s>${esc(t(v.s))}</s></div><div class="m"><small>${esc(t(v.cat))}</small><h3>${esc(t(v.n))}</h3><p>${esc(t(v.d))}</p><ul>${v.g.map(g=>`<li>${esc(t(g))}</li>`).join("")}</ul></div></article>`).join("");
 $("want").innerHTML=WANT.map(w=>`<div><h3>${t(w[0])}</h3><p>${t(w[1])}</p></div>`).join("");
 $("ph").innerHTML=PH.map((p,i)=>`<div class="pc"><button type="button" class="show" data-i="${i}"><b lang="zh">${p[0]}</b><em>${p[1]}</em><span lang="en">${p[2]}</span></button><button type="button" class="say" data-say="${i}" aria-label="${L?"播放":"Listen"}: ${esc(p[0])}">${EAR}<span>${L?"播放":"Listen"}</span></button></div>`).join("");
 $("fig").innerHTML=FIG.map(f=>`<div><b data-v="${f[0]}" data-a="${f[1]}" data-z="${f[2]}">${f[1]+f[0]+f[2]}</b><span>${t(f[3])}</span></div>`).join("");
 $("stamps").innerHTML=AW.map((a,i)=>`<div class="sp" style="--sc:${["#c4210a","#1d3fc4","#0c0c0c","#7a1f8f"][i%4]};--r:${[-4,3,-2,5,3,-5,2,-6][i]}deg;--br:${["50%/42%","18px","26px 90px","18px"][i%4]}"><b>${esc(a[L])}</b><i>${t(a[2])}</i><span>${t(a[3])}</span></div>`).join("");
 $("kit").innerHTML=KIT.map(k=>`<div><h3>${t(k[0])}</h3><p>${t(k[1])}</p></div>`).join("");
 $("links").innerHTML=`<button type="button" data-c="${EMAIL}">${EMAIL}</button>${WECHAT?`<button type="button" data-c="${esc(WECHAT)}">${L?"微信":"WeChat"}: ${esc(WECHAT)}</button>`:""}<a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a>`;
 why();pass();tick();capI=-1;land();watch()};

/* entrances: things rest visible, and only play a motion as they arrive */
const enter=(e,k,o)=>{if(!calm&&e.animate)e.animate(k,{duration:700,easing:"cubic-bezier(.2,.9,.25,1)",fill:"backwards",...o})};
const io="IntersectionObserver"in window?new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const e=x.target,n=[...e.parentNode.children].indexOf(e);io.unobserve(e);
 if(e.matches(".sp"))enter(e,[{transform:"scale(2.6) rotate(25deg)",opacity:0},{transform:`scale(.92) rotate(var(--r))`,opacity:1,offset:.7},{transform:"rotate(var(--r))"}],{duration:480,delay:n*110});
 else if(e.matches(".row"))[...e.children].forEach(c=>c.dataset.t&&roll(c,c.dataset.t,n%9));
 else if(e.dataset.v){if(calm)return;const v=+e.dataset.v,s=performance.now(),f=N=>{const q=Math.min(1,(N-s)/1300);e.textContent=e.dataset.a+Math.round(v*(1-(1-q)**4))+e.dataset.z;if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
 else enter(e,[{transform:`translateY(90px) rotate(${n%2?3:-3}deg)`,opacity:0},{transform:"none",opacity:1}],{delay:(n%3)*90})}),{rootMargin:"0px 0px -4% 0px"}):null;
const seen=new Set();const watch=()=>{if(!io)return;document.querySelectorAll(".tk,.sp,#rows .row,.fig b,.want div,.pc,.stops div,.ab,.band h2").forEach(e=>{const k=e.className+[...e.parentNode.children].indexOf(e)+(e.closest("section,footer")||{}).id;if(!seen.has(k)){seen.add(k);io.observe(e)}})};

const lang=l=>{L=l;try{localStorage.setItem("lang",l?"zh":"en")}catch(e){}V.forEach((v,i)=>{const r=$("rows").children[i];if(r)r.children[2].dataset.t=t(v.t);if(r)r.children[3].dataset.t=t(v.s)});draw()};
$("en").onclick=()=>lang(0);$("zh").onclick=()=>lang(1);
$("why").onclick=e=>{const b=e.target.closest("button");if(b){pick=+b.dataset.i;why();pass()}};
const doPrint=()=>{who=$("pname").value.trim();pass(true)};
$("print").onclick=doPrint;$("pname").onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing)doPrint()};
$("cm").onclick=()=>copy(msg,k=>$("note").textContent=k?(L?"已复制，粘贴发给我即可。":"Copied. Paste it anywhere and send it to ")+(L?" "+EMAIL:EMAIL):msg);
$("links").onclick=e=>{const b=e.target.closest("button");if(b)copy(b.dataset.c,k=>{if(!k)return;b.textContent=L?"已复制":"Copied";setTimeout(()=>{b.textContent=b.dataset.c},1600)})};
$("dlg").onclick=e=>{const b=e.target.closest(".say");if(b)say(b,open,+b.dataset.r)};
$("dlg").addEventListener("close",hush);
$("ph").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.say){say(b,+b.dataset.say,1);return}hush();open=+b.dataset.i;const p=PH[open];$("dz").textContent=p[0];$("dp").textContent=p[1];$("de").textContent=p[2];$("dlg").showModal()};
$("dx").onclick=()=>$("dlg").close();
draw(true);setInterval(tick,1000);
/* on claude.ai only: keep what a visitor typed when the page updates */
const hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot){hot.snapshot(()=>({n:$("pname").value,who,pick}));const back=d=>{if(d&&d.n!==undefined){$("pname").value=d.n;who=d.who||"";pick=d.pick||0;why();pass()}};hot.ready?hot.ready(back):back(hot.data)}
}
