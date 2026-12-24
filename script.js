/* ====== DATA — ganti dengan data asli organisasi ====== */
const identity=[
 ['badge','Logo & Filosofi','[Jelaskan filosofi logo organisasi]'],
 ['palette','Makna Warna','[Makna warna yang dipakai organisasi]'],
 ['quote','Slogan','[Slogan organisasi dan artinya]'],
 ['users','Karakter Anggota','[Ciri khas anggota organisasi]'],
 ['flame','Tradisi Internal','[Tradisi yang dijaga turun-temurun]']];
const values=[['crown','Leadership','[Penjelasan singkat]'],['handshake','Solidarity','[Penjelasan singkat]'],['shield-check','Discipline','[Penjelasan singkat]'],['target','Responsibility','[Penjelasan singkat]'],['lightbulb','Creativity','[Penjelasan singkat]'],['scale','Integrity','[Penjelasan singkat]']];
const cats=['Regular Training','Leadership Development','Camping','Competition','Social Activities','Internal Events'];
const acts=cats.map((c,i)=>({n:'[Nama Kegiatan '+(i+1)+']',d:'[Tanggal]',c,t:'[Deskripsi singkat kegiatan]',img:'assets/images/kegiatan-'+(i+1)+'.jpg'}));
const gal=Array.from({length:9},(_,i)=>({c:cats[i%cats.length],cap:'[Keterangan foto '+(i+1)+']',img:'assets/images/galeri-'+(i+1)+'.jpg',h:[260,340,220,300,380,240,320,280,360][i]}));
const timeline=[['[Tahun]','[Momen berdirinya organisasi]'],['[Tahun]','[Tonggak penting berikutnya]'],['[Tahun]','[Pencapaian terbaru]']];
const ach=[['trophy','Prestasi Perlombaan','[Nama lomba, tingkat, juara]'],['award','Penghargaan','[Nama penghargaan]'],['flag','Partisipasi Kegiatan','[Kegiatan yang diikuti]'],['star','Pencapaian Anggota','[Prestasi individu anggota]']];
const roles=['Pembina','Pratama Putra','Pratama Putri','Dewan Penggalang','Pemimpin Regu','Anggota'];
const team=roles.flatMap((r,i)=>Array.from({length:i<3?1:2},(_,j)=>({r,n:'[Nama '+r+(i<3?'':' '+(j+1))+']',p:'[Periode 2025/2026]',img:'assets/images/tim-'+(i+1)+'-'+(j+1)+'.jpg'})));

/* ====== RENDER ====== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ph=(img,cls='')=>`<div class="ph ${cls}" style="--img:url(${img})"></div>`;
$('#identityCards').innerHTML=identity.map(([i,t,p])=>`<div class="card rv"><i data-lucide="${i}"></i><h3>${t}</h3><p>${p}</p></div>`).join('');
$('#valueList').innerHTML=values.map(([i,t,p])=>`<div class="val rv"><i data-lucide="${i}"></i><h3>${t}</h3><p>${p}</p></div>`).join('');
$('#timeline').innerHTML=timeline.map(([y,t])=>`<div class="rv"><b>${y}</b><p>${t}</p></div>`).join('');
$('#achCards').innerHTML=ach.map(([i,t,p])=>`<div class="card rv"><i data-lucide="${i}"></i><h3>${t}</h3><p>${p}</p></div>`).join('');
function chips(el,list,cb){el.innerHTML=['Semua',...list].map((x,i)=>`<button class="chip${i?'':' on'}">${x}</button>`).join('');
 el.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;el.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b));cb(b.textContent)}}
function drawActs(f='Semua'){$('#actList').innerHTML=acts.filter(a=>f=='Semua'||a.c==f).map(a=>`<article class="act rv"><div class="img">${ph(a.img)}</div><small>${a.d} · ${a.c}</small><h3>${a.n}</h3><p>${a.t}</p></article>`).join('');reveal()}
let shown=[];
function drawGal(f='Semua'){shown=gal.filter(g=>f=='Semua'||g.c==f);
 $('#galGrid').innerHTML=shown.map((g,i)=>`<button class="gi rv" data-i="${i}" aria-label="${g.cap}"><div class="ph" style="--img:url(${g.img});height:${g.h}px"></div></button>`).join('');reveal()}
function drawTeam(f='Semua'){$('#teamGrid').innerHTML=team.filter(m=>f=='Semua'||m.r==f).map(m=>`<div class="pf rv">${ph(m.img)}<div class="cap"><h3>${m.n}</h3><p>${m.r}</p><span>${m.p}</span></div></div>`).join('');reveal()}
chips($('#actFilter'),cats,drawActs);chips($('#galFilter'),cats,drawGal);chips($('#teamFilter'),roles,drawTeam);
drawActs();drawGal();drawTeam();
$$('[data-img]').forEach(e=>{const i=new Image();i.onload=()=>{e.style.backgroundImage=`url(${e.dataset.img})`;e.textContent=''};i.src=e.dataset.img});
$('#yr').textContent=new Date().getFullYear();
$('#regLink').onclick=e=>{e.preventDefault();location.hash='contact'};

/* ====== NAV, SCROLL, REVEAL ====== */
const nav=$('#nav'),top=$('#top'),bg=$('#heroBg'),links=$$('.menu a');
const sections=links.map(a=>$(a.getAttribute('href')));
function onScroll(){const y=scrollY;nav.classList.toggle('solid',y>60);top.classList.toggle('show',y>600);
 if(y<innerHeight*1.2)bg.style.transform=`translateY(${y*.25}px)`;
 let cur=0;sections.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=i});
 links.forEach((a,i)=>a.classList.toggle('on',i==cur))}
addEventListener('scroll',onScroll,{passive:true});onScroll();
top.onclick=()=>scrollTo({top:0,behavior:'smooth'});
const burger=$('#burger'),menu=$('#menu');
const toggle=o=>{burger.classList.toggle('open',o);menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>toggle(!menu.classList.contains('open'));
links.forEach(a=>a.onclick=()=>toggle(false));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
function reveal(){$$('.rv:not(.in)').forEach(e=>io.observe(e))}reveal();

/* ====== LIGHTBOX ====== */
let cur=0;const lb=$('#lb');
function open(i){cur=(i+shown.length)%shown.length;const g=shown[cur];$('#lbImg').style.setProperty('--img',`url(${g.img})`);$('#lbCap').textContent=`${g.cap} · ${cur+1}/${shown.length}`;lb.hidden=false;document.body.style.overflow='hidden'}
function close(){lb.hidden=true;document.body.style.overflow=''}
$('#galGrid').onclick=e=>{const b=e.target.closest('.gi');if(b)open(+b.dataset.i)};
$('#lbX').onclick=close;$('#lbP').onclick=()=>open(cur-1);$('#lbN').onclick=()=>open(cur+1);
lb.onclick=e=>{if(e.target===lb)close()};
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key=='Escape')close();if(e.key=='ArrowLeft')open(cur-1);if(e.key=='ArrowRight')open(cur+1)});
addEventListener('load',()=>window.lucide&&lucide.createIcons());
new MutationObserver(()=>window.lucide&&lucide.createIcons()).observe(document.body,{childList:true,subtree:true});
