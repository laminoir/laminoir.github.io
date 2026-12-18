const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#y').textContent=new Date().getFullYear();
setInterval(()=>$('#clock').textContent=new Date().toTimeString().slice(0,8),1000);

/* ---------- text scramble on name ---------- */
const nameEl=$('#name'),final=nameEl.dataset.text,chars='01ABCDEF<>/\\#%';
function scramble(){
  if(reduce)return;let f=0;
  const t=setInterval(()=>{
    nameEl.textContent=[...final].map((c,i)=>c===' '?' ':(i<f/2?c:chars[Math.random()*chars.length|0])).join('');
    if(++f>final.length*2){clearInterval(t);nameEl.textContent=final}
  },35);
}
scramble();nameEl.addEventListener('mouseenter',scramble);

/* ---------- typed tagline ---------- */
const lines=['CSE student at BRAC University.','AI & machine learning major.','frontend first, growing into full stack.','currently: open to opportunities.'];
let li=0,ci=0,del=false;
(function tick(){
  const s=lines[li];$('#typed').textContent=s.slice(0,ci);
  if(!del&&ci===s.length){del=true;return setTimeout(tick,1600)}
  if(del&&ci===0){del=false;li=(li+1)%lines.length}
  ci+=del?-1:1;setTimeout(tick,del?25:60);
})();

/* ---------- living network canvas ---------- */
const cv=$('#net'),cx=cv.getContext('2d');let W,H,nodes=[],pk=[],mouse={x:-999,y:-999};
function size(){W=cv.width=innerWidth*devicePixelRatio;H=cv.height=innerHeight*devicePixelRatio;
  const n=Math.min(90,Math.floor(innerWidth*innerHeight/14000));
  nodes=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35*devicePixelRatio,vy:(Math.random()-.5)*.35*devicePixelRatio}))}
addEventListener('resize',size);size();
addEventListener('mousemove',e=>{mouse.x=e.clientX*devicePixelRatio;mouse.y=e.clientY*devicePixelRatio});
addEventListener('click',e=>{ // click sends a burst of packets
  for(let i=0;i<5;i++)spawn(e.clientX*devicePixelRatio,e.clientY*devicePixelRatio)});
function spawn(x,y){
  let a=nodes[Math.random()*nodes.length|0],b=nearest(a);
  if(x!==undefined){a={x,y};b=nearest(a)}
  if(b)pk.push({a,b,t:0,col:Math.random()<.5?'#7dffb2':'#ff5cc8'})}
function nearest(a){let best=null,d=1e12;for(const n of nodes){if(n===a)continue;const k=(n.x-a.x)**2+(n.y-a.y)**2;if(k<d&&k>0){d=k;best=n}}return best}
const D=160*devicePixelRatio;
function frame(){
  cx.clearRect(0,0,W,H);
  for(const n of nodes){
    if(!reduce){n.x+=n.vx;n.y+=n.vy;
      const dx=mouse.x-n.x,dy=mouse.y-n.y,d=Math.hypot(dx,dy);
      if(d<260*devicePixelRatio){n.x+=dx*.004;n.y+=dy*.004}}
    if(n.x<0||n.x>W)n.vx*=-1;if(n.y<0||n.y>H)n.vy*=-1;
  }
  cx.lineWidth=devicePixelRatio;
  for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
    const a=nodes[i],b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y);
    if(d<D){cx.strokeStyle=`rgba(92,214,255,${(1-d/D)*.28})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
  for(const n of nodes){cx.fillStyle='rgba(215,227,244,.55)';cx.beginPath();cx.arc(n.x,n.y,2*devicePixelRatio,0,7);cx.fill()}
  for(let i=pk.length-1;i>=0;i--){const p=pk[i];p.t+=.02;
    if(p.t>=1){pk.splice(i,1);continue}
    const x=p.a.x+(p.b.x-p.a.x)*p.t,y=p.a.y+(p.b.y-p.a.y)*p.t;
    cx.shadowBlur=14;cx.shadowColor=p.col;cx.fillStyle=p.col;cx.beginPath();cx.arc(x,y,3.2*devicePixelRatio,0,7);cx.fill();cx.shadowBlur=0}
  if(!reduce&&Math.random()<.08&&pk.length<30)spawn();
  requestAnimationFrame(frame)}
frame();

/* ---------- interactive shell ---------- */
const out=$('#out'),inp=$('#in'),term=$('#term');
const hist=[];let hi=0;
const say=(t,c='')=>{const d=document.createElement('div');d.className=c;d.textContent=t;out.append(d);term.scrollTop=term.scrollHeight};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const cmds={
  help:()=>say(`commands:
  whoami      who is this
  about       a short story
  skills      what I work with
  projects    things I've built
  contact     get in touch
  ping <host> try: ping lamia
  traceroute  path to my GitHub
  hire        the important one\n  neofetch    system info
  theme       cycle accent colour
  clear       wipe the screen`),
  whoami:()=>say('lamia chowdhury — CSE student at BRAC University, frontend developer growing into full stack.'),
  about:()=>say('BSc in CSE at BRAC University (2023-2027), major in AI & machine learning.\nI build responsive web apps and learn by shipping real projects:\na 3D flight game, a banking system in assembly, and web apps.\nTutor for 2 years, English-medium students: all subjects at junior level;\nComputer Science, Math and Physics for O Level and A Level (CareTutor certified). Scout in my younger years (certified). Member of the BRAC University Adventure Club (BUAC) and the BRAC Cultural Club.'),
  skills:()=>say('frontend:  HTML, CSS, JavaScript, Bootstrap, React, Next.js\nbackend:   Node.js\ndata:      MySQL, MongoDB, MariaDB\nlanguages: JavaScript, Python, C, Assembly\ntools:     Git, GitHub, Replit, emu8086\ndesign:    Figma, Canva, Illustrator, Photoshop, Tinkercad'),
  projects:()=>say('SkyDrift: Infinite      (3D flight game, Python + PyOpenGL)\nBanking System         (assembly language)\nQuiet Hunter           (mobile web app / PWA)\nPacket Loss Tracker    (Express + SQLite full stack)\nAttention Packet Loss  (frontend app)\n→ github.com/laminoir'),
  contact:()=>say('lamia.chowdhury0014@gmail.com\ngithub.com/laminoir','ok'),
  hire:()=>say('200 OK — Lamia is available for frontend / full stack roles.\nlamia.chowdhury0014@gmail.com','ok'),
  ls:()=>say('about  skills  projects  contact  secrets.txt'),
  cat:a=>say(a==='secrets.txt'?'there are no secrets. only unclosed file descriptors.':a?`cat: ${a}: try "about", "skills"...`:'cat: missing file','err'),
  sudo:()=>say('lamia is not in the sudoers file. this incident will be reported.','err'),
  rm:()=>say('nice try.','err'),
  clear:()=>{out.innerHTML=''},
  theme:()=>{const p=[['#7dffb2','#ff5cc8'],['#ffd166','#ef476f'],['#c4a1ff','#5cd6ff'],['#7dffb2','#ff5cc8']];
    window._t=((window._t||0)+1)%3;document.documentElement.style.setProperty('--g',p[window._t][0]);document.documentElement.style.setProperty('--m',p[window._t][1]);say('accent updated.','ok')},
  neofetch:()=>say(`visitor@lamia
-------------
uni:    BRAC University (BSc CSE)
major:  AI & machine learning
langs:  JavaScript, Python, C, Assembly
stack:  HTML, CSS, JS, React, Node
status: open to opportunities`),
  async ping(h){
    if(!h)return say('usage: ping <host>','err');
    say(`PING ${h} (127.0.0.1): 56 data bytes`);
    for(let i=0;i<4;i++){await sleep(450);say(`64 bytes from ${h}: icmp_seq=${i} ttl=64 time=${(Math.random()*9+1).toFixed(2)} ms`)}
    say(h==='lamia'?'4 packets received, 0% loss. she replies fast.':'4 packets transmitted, 4 received, 0% packet loss','ok')},
  async traceroute(){
    const hops=['your-device','home-router','isp-edge','backbone-7','github-edge','github.com/laminoir'];
    for(let i=0;i<hops.length;i++){await sleep(380);say(` ${i+1}  ${hops[i]}  ${(i*3+Math.random()*3).toFixed(1)} ms`)}
    say('destination reached.','ok')}
};
inp.addEventListener('keydown',async e=>{
  if(e.key==='ArrowUp'){hi=Math.max(0,hi-1);inp.value=hist[hi]||'';e.preventDefault()}
  if(e.key==='ArrowDown'){hi=Math.min(hist.length,hi+1);inp.value=hist[hi]||'';e.preventDefault()}
  if(e.key!=='Enter')return;
  const raw=inp.value.trim();inp.value='';if(!raw)return;
  hist.push(raw);hi=hist.length;
  say('visitor@lamia ~ % '+raw,'cmd');
  const [c,...a]=raw.split(/\s+/);
  const f=Object.hasOwn(cmds,c)?cmds[c]:null;
  if(f)await f(a.join(' '));else say(`zsh: command not found: ${c} (try "help")`,'err');
});
term.addEventListener('click',()=>inp.focus());
say('Welcome. Type "help" to see what this shell knows.','ok');

/* ---------- design section: live theme swatches ---------- */
const root=document.documentElement.style;
document.getElementById('sw').addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;
  const hex=b.dataset.hex,name=b.querySelector('b').textContent,m=document.getElementById('swMsg');
  const reset=(name==='ink'||name==='signal');
  document.querySelectorAll('#sw button').forEach(x=>x.classList.toggle('on',x===b&&!reset));
  if(reset){root.removeProperty('--g');root.removeProperty('--c');m.textContent='theme reset';}
  else{root.setProperty('--g',hex);root.setProperty('--c',hex);m.textContent='page repainted with '+name+' '+hex;}
  try{await navigator.clipboard.writeText(hex);m.textContent+=' · copied'}catch{}
});
const wt=document.getElementById('wt'),td=document.getElementById('typeDemo');
wt.addEventListener('input',()=>{td.style.fontWeight=wt.value;document.getElementById('wtOut').textContent=wt.value});
const sendBtn=document.getElementById('send'),dot=document.querySelector('.pktline i');
sendBtn.addEventListener('click',()=>{
  const lost=Math.random()<.4;
  dot.style.animation='none';void dot.offsetWidth;
  dot.style.animation=(lost?'pkt':'pktOk')+' 1.6s linear 1 forwards';
  sendBtn.textContent=lost?'packet lost :( try again':'delivered ✓ send another';
});
