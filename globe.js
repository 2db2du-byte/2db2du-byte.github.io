// The Wanderer's globe. Our own code, no libraries. It reads ONE thing: the Wanderer's public trip list.
(()=>{const $=i=>document.getElementById(i),cv=$('globe'),x=cv.getContext('2d'),tip=$('gtip'),card=$('gcard');
const PAL=['#4aa3ff','#3ccf91','#ff5a36','#c58cff','#00d1c1','#f4a261','#ffd500','#8ecae6','#90be6d','#ff6b8b','#d9a5b3','#43d9a3','#f9844a','#8fa8ff','#a8dadc','#ffb703','#b86bff','#39ff14','#ff2fb3','#19e3ff','#ffffff'];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,cx=0,trips=[],hubs=[],yaw=0,pitch=-.35,zoom=1,spin=!still,route=false,hover=null,pick=null,goal=null,drag=false,lx=0,ly=0,moved=0;
const stars=Array.from({length:140},()=>[Math.random(),Math.random(),Math.random()*1.3+.3]);
function size(){const d=devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)}
const nice=t=>new Date(t).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
function place(list){const by={};list.forEach((e,i)=>(by[e.class]??=[]).push(i));const names=Object.keys(by).sort();
 hubs=names.map((n,i)=>{const p=Math.acos(1-2*(i+.5)/names.length),t=Math.PI*(1+Math.sqrt(5))*(i+.5);return{n,c:PAL[i%PAL.length],v:[Math.cos(t)*Math.sin(p),Math.cos(p),Math.sin(t)*Math.sin(p)],count:by[n].length}});
 const cap=Math.min(.42,1.5/Math.sqrt(names.length));
 hubs.forEach(h=>{const[a,b,c]=h.v,u=Math.abs(b)<.9?[0,1,0]:[1,0,0];let e1=[u[1]*c-u[2]*b,u[2]*a-u[0]*c,u[0]*b-u[1]*a];const l=Math.hypot(...e1);e1=e1.map(q=>q/l);const e2=[b*e1[2]-c*e1[1],c*e1[0]-a*e1[2],a*e1[1]-b*e1[0]];
  by[h.n].forEach((i,k)=>{const r=.07+cap*Math.sqrt((k+1)/Math.max(by[h.n].length,9)),t=k*2.39996;list[i].hub=h;list[i].v=[0,1,2].map(q=>h.v[q]*Math.cos(r)+(e1[q]*Math.cos(t)+e2[q]*Math.sin(t))*Math.sin(r))})});
 trips=list}
function pr(v){const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),X=v[0]*cy-v[2]*sy,z0=v[0]*sy+v[2]*cy,Y=v[1]*cp-z0*sp,Z=v[1]*sp+z0*cp,R=Math.min(W,H)*.41*zoom,s=2.9/(2.9+Z);return{x:cx+X*R*s,y:H/2+Y*R*s,z:Z,s}}
function line(a,b,c,w){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}
function frame(){const want=pick!==null&&W>800?W*.28:W/2;cx=cx&&!still?cx+(want-cx)*.12:want;if(goal){const d=Math.atan2(Math.sin(goal[0]-yaw),Math.cos(goal[0]-yaw)),e=goal[1]-pitch;yaw+=d*(still?1:.09);pitch+=e*(still?1:.09);if(Math.abs(d)+Math.abs(e)<.01)goal=null}else if(spin&&!drag&&hover===null&&pick===null)yaw+=.0022;
 x.fillStyle='#05050d';x.fillRect(0,0,W,H);x.fillStyle='#8f96c9';for(const[a,b,r]of stars){x.globalAlpha=.5;x.fillRect(a*W,b*H,r,r)}x.globalAlpha=1;
 for(let k=0;k<9;k++){let p=null;for(let q=0;q<=48;q++){const a=q/48*Math.PI*2,v=k<4?[Math.sin(a)*Math.cos(k*Math.PI/4),Math.cos(a),Math.sin(a)*Math.sin(k*Math.PI/4)]:[Math.cos(a)*Math.sin((k-3)*Math.PI/6),Math.cos((k-3)*Math.PI/6),Math.sin(a)*Math.sin((k-3)*Math.PI/6)],n=pr(v);if(p)line(p,n,`rgba(120,130,255,${n.z<0?.2:.07})`,1);p=n}}
 const P=trips.map(t=>pr(t.v)),Q=hubs.map(h=>pr(h.v));
 trips.forEach((t,i)=>{const h=Q[hubs.indexOf(t.hub)];x.globalAlpha=P[i].z<0?.5:.12;line(P[i],h,t.hub.c,1)});x.globalAlpha=1;
 if(route)for(let i=1;i<P.length;i++)line(P[i-1],P[i],`rgba(57,255,20,${P[i].z<0?.5:.12})`,1.4);
 P.map((p,i)=>i).sort((a,b)=>P[b].z-P[a].z).forEach(i=>{const p=P[i],big=i===hover||i===pick,r=(big?11:i===trips.length-1?8:6)*p.s;x.globalAlpha=p.z>0?.28:1;x.fillStyle=trips[i].hub.c;if(p.z<0){x.shadowColor=trips[i].hub.c;x.shadowBlur=big?26:9}x.beginPath();x.arc(p.x,p.y,r,0,7);x.fill();x.shadowBlur=0;if(big||i===trips.length-1){x.strokeStyle='#fff';x.lineWidth=2.5;x.stroke()}});
 x.globalAlpha=1;x.textAlign='center';x.lineJoin='round';hubs.forEach((h,i)=>{const p=Q[i];if(p.z>-.25)return;const f=Math.max(12,Math.min(17,W/62));x.font=`700 ${f}px "Space Grotesk",sans-serif`;const half=x.measureText(h.n).width/2+6,tx=Math.max(half,Math.min(W-half,p.x));x.lineWidth=5;x.strokeStyle='rgba(5,5,13,.9)';x.strokeText(h.n,tx,p.y);x.fillStyle='#fff';x.fillText(h.n,tx,p.y)});
 requestAnimationFrame(frame)}
function near(e,max){const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;let b=null,d=max;trips.forEach((t,i)=>{const p=pr(t.v);if(p.z>.05)return;const q=Math.hypot(p.x-mx,p.y-my);if(q<d){d=q;b=i}});return[b,mx,my]}
function face(i){const v=trips[i].v,y=Math.atan2(v[0],v[2])+Math.PI;goal=[y,-Math.asin(Math.max(-1,Math.min(1,v[1])))]}
function show(i,turn){pick=i;const t=trips[i];if(turn)face(i);$('gwhen').textContent=`Trip ${i+1} · ${nice(t.time)} · ${t.subject}`;$('ghead').textContent=t.headline;$('gweird').textContent=t.weird_fact;$('gnote').hidden=true;$('gread').hidden=false;$('gread').disabled=false;
 const w=$('gwiki');w.hidden=!/^https:\/\/en\.wikipedia\.org\//.test(t.url||'');if(!w.hidden)w.href=t.url;card.hidden=false;tip.hidden=true}
$('gread').onclick=async()=>{const t=trips[pick],n=$('gnote'),b=$('gread');b.disabled=true;n.hidden=false;n.textContent='Getting it…';try{if(!/^notes\/[\w.-]+\.md$/.test(t.file))throw 0;const r=await fetch('https://raw.githubusercontent.com/2db2du-byte/wanderer/main/'+t.file);if(!r.ok)throw 0;const m=await r.text();if(trips[pick]!==t)return;n.textContent=m.replace(/^[\s\S]{0,600}?· read:[^\n]*\n/,'').replace(/^---[\s\S]*?\n---\n/,'').replace(/^#+ */gm,'').replace(/\*\*|__/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/(^|\s)[*_]([^*_\n]+)[*_]/g,'$1$2').trim();b.hidden=true}catch(e){n.textContent="Couldn't get the note right now. Try again in a minute.";b.disabled=false}};
$('gclose').onclick=()=>{pick=null;card.hidden=true};
const top=()=>{if(matchMedia('(max-width:900px)').matches)card.scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'})};
$('gany').onclick=()=>{let i;do i=Math.floor(Math.random()*trips.length);while(trips.length>1&&i===pick);show(i,true);top()};
$('gnew').onclick=()=>{show(trips.length-1,true);top()};
$('gspin').onclick=e=>{spin=!spin;e.target.textContent=spin?'⏸️ Stop spinning':'▶️ Spin'};if(still)$('gspin').textContent='▶️ Spin';
$('groute').onclick=e=>{route=!route;e.target.textContent=route?'🧭 Hide its route':'🧭 Show its route'};
$('gin').onclick=()=>zoom=Math.min(2.6,zoom*1.25);$('gout').onclick=()=>zoom=Math.max(.7,zoom/1.25);
cv.onpointerdown=e=>{drag=true;moved=0;lx=e.clientX;ly=e.clientY;goal=null;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(drag){const dx=e.clientX-lx,dy=e.clientY-ly;moved+=Math.abs(dx)+Math.abs(dy);if(moved>10){yaw+=dx*.006;pitch=Math.max(-1.4,Math.min(1.4,pitch+dy*.006))}lx=e.clientX;ly=e.clientY;return}
 const[i,mx,my]=near(e,26);hover=i;cv.style.cursor=i===null?'grab':'pointer';tip.hidden=i===null;if(i!==null){tip.textContent=trips[i].article;tip.style.left=Math.min(mx+16,W-230)+'px';tip.style.top=my+14+'px'}};
cv.onpointerup=e=>{drag=false;if(moved<=10){const[i]=near(e,38);if(i!==null){show(i);top()}}hover=null};cv.onpointercancel=()=>{drag=false};cv.onpointerleave=()=>{hover=null;tip.hidden=true};
function list(q){q=q.trim().toLowerCase();const hit=trips.map((t,i)=>[t,i]).reverse().filter(([t])=>!q||`${t.article} ${t.subject} ${t.class} ${t.headline}`.toLowerCase().includes(q)),shown=hit.slice(0,q?40:12);
 $('gcount').textContent=q?`${hit.length} trip${hit.length===1?'':'s'} found`:'The newest 12. Type to search them all.';$('glist').replaceChildren(...shown.map(([t,i])=>{const b=document.createElement('button');b.type='button';b.style.borderLeftColor=t.hub.c;const s=document.createElement('b');s.textContent=t.article;b.append(s,document.createElement('br'),t.headline);b.onclick=()=>{show(i,true);$('gwrap').scrollIntoView({behavior:still?'auto':'smooth'})};return b}))}
$('gfind').oninput=e=>list(e.target.value);
addEventListener('resize',size);size();
fetch('/wanderer/journal.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{place(j.filter(e=>e.class&&e.article&&e.headline));$('gstats').textContent=`${trips.length} trips so far, across ${hubs.length} subjects. It adds new ones by itself, day and night.`;list('');requestAnimationFrame(frame)}).catch(()=>{$('gstats').textContent="Couldn't load the trips right now. Refresh the page in a minute."})})();
