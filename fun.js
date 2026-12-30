const $=s=>document.querySelector(s),mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// memory
let open=[],lock=false,left=0,turns=0;
function mem(){const p=mix([...CREW]).slice(0,6);open=[];lock=false;left=6;turns=0;$('#msay').textContent='Find the matching pairs!';const g=$('#mem');g.innerHTML='';
 mix([...p,...p]).forEach(([s,n])=>{const b=document.createElement('button');b.dataset.s=s;b.setAttribute('aria-label','Hidden card');b.innerHTML=`<img src="/img/crew/${s}.jpg" alt="${n}">`;
  b.onclick=()=>{if(lock||b.classList.contains('up'))return;b.classList.add('up');b.setAttribute('aria-label',n);open.push(b);if(open.length<2)return;turns++;const[x,y]=open;open=[];
   if(x.dataset.s===y.dataset.s){x.classList.add('ok');y.classList.add('ok');left--;$('#msay').textContent=left?`You found ${n}!`:`You found everybody in ${turns} turns! 🎉`}
   else{lock=true;$('#msay').textContent='Nope. Try again!';setTimeout(()=>{[x,y].forEach(c=>{c.classList.remove('up');c.setAttribute('aria-label','Hidden card')});lock=false},1100)}};g.append(b)})}
$('#mnew').onclick=mem;mem();
// tic-tac-toe
const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];let B,over;
const win=p=>L.some(l=>l.every(i=>B[i]===p));
function draw(){$('#ttt').innerHTML='';B.forEach((v,i)=>{const b=document.createElement('button');b.textContent=v;b.setAttribute('aria-label',`Square ${i+1} ${v||'empty'}`);b.onclick=()=>play(i);$('#ttt').append(b)})}
function end(){if(win('🦝'))$('#tsay').textContent='You win! 🎉';else if(win('🤖'))$('#tsay').textContent='The robot got you. Go again!';else if(B.every(x=>x))$('#tsay').textContent="It's a tie!";else return false;over=true;return true}
function play(i){if(over||B[i])return;B[i]='🦝';if(!end()){const f=B.map((v,k)=>v?-1:k).filter(k=>k>=0),t=p=>f.find(k=>{B[k]=p;const w=win(p);B[k]='';return w});let k=t('🤖');if(k===undefined&&Math.random()<.7)k=t('🦝');if(k===undefined)k=f[Math.floor(Math.random()*f.length)];B[k]='🤖';end()}draw()}
function ttt(){B=Array(9).fill('');over=false;$('#tsay').textContent="You're the raccoon. Pick a square!";draw()}$('#tnew').onclick=ttt;ttt();
// drawing
const c=$('#pad'),x=c.getContext('2d');let col='#111',on=false;x.lineCap=x.lineJoin='round';const clear=()=>{x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height)};clear();
[['#111','Black'],['#e6194b','Red'],['#ff8c00','Orange'],['#ffd500','Yellow'],['#2ecc40','Green'],['#0074d9','Blue'],['#8e44ad','Purple'],['#ff2fb3','Pink'],['#8b5a2b','Brown'],['#fff','Eraser']].forEach(([v,n],i)=>{const b=document.createElement('button');b.style.background=v;b.title=n;b.setAttribute('aria-label',n);if(!i)b.className='on';b.onclick=()=>{col=v;document.querySelectorAll('#cols button').forEach(q=>q.className='');b.className='on'};$('#cols').append(b)});
const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
c.onpointerdown=e=>{on=true;c.setPointerCapture(e.pointerId);const p=at(e);x.strokeStyle=col;x.lineWidth=col==='#fff'?60:16;x.beginPath();x.moveTo(...p);x.lineTo(p[0]+.1,p[1]);x.stroke()};
c.onpointermove=e=>{if(on){x.lineTo(...at(e));x.stroke()}};c.onpointerup=c.onpointercancel=()=>on=false;
$('#pclear').onclick=clear;$('#psave').onclick=()=>{const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='my-drawing.png';a.click()};
// dinner
const F=['🍝 Spaghetti','🌮 Tacos','🍕 Pizza','🍔 Burgers','🥞 Breakfast for dinner','🍲 Chili','🧀 Grilled cheese and tomato soup','🍗 Chicken and potatoes','🥘 Pot roast','🌭 Hot dogs and beans','🥪 Sandwiches. It was a long day.','🍜 Chicken noodle soup','🍚 Stir fry','🥔 Loaded baked potatoes','🐟 Fish sticks and mac','🥡 Leftovers. Be brave.','📞 Somebody else is cooking. Order in.'];let last;
$('#dgo').onclick=()=>{let f;do f=F[Math.floor(Math.random()*F.length)];while(f===last);last=f;$('#dinner').textContent=f};
