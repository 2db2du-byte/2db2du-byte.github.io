(()=>{const $=i=>document.getElementById(i),box=$('ask'),who=box.dataset.who,name=box.dataset.name,log=$('log'),q=$('q'),go=$('send');
const local=location.hostname==='127.0.0.1',API=local?'http://127.0.0.1:8766/misfit':'https://the-wanderer.2db2du.workers.dev/misfit';let hist=[],busy=false;
const add=(c,t)=>{const d=document.createElement('div');d.className='msg '+c;d.textContent=t;log.append(d);log.hidden=false;log.scrollTop=log.scrollHeight;return d};
async function ask(t){t=t.trim();if(!t||busy)return;add('me',t);const care=careFor(t);if(care){add('it care',care);return}busy=true;go.disabled=true;hist.push({role:'user',content:t});const w=add('it wait',name+' is thinking…');
 try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({who,messages:hist.slice(-7)}),signal:AbortSignal.timeout(45000)}),j=await r.json();if(!j.reply)throw 0;w.textContent=j.reply;w.className='msg it';if(j.ok)hist.push({role:'assistant',content:j.reply});else hist.pop()}
 catch(e){w.textContent="I couldn't get through. Try again in a minute.";w.className='msg it';hist.pop()}
 log.scrollTop=log.scrollHeight;busy=false;go.disabled=false}
$('askf').onsubmit=e=>{e.preventDefault();const t=q.value;if(busy||!t.trim())return;q.value='';ask(t)};
document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>ask(b.textContent))})();
