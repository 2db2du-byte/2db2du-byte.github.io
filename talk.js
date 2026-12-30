(()=>{const $=i=>document.getElementById(i),who=$('talk').dataset.who,b=$('bubble'),pic=document.querySelector('.two>img'),a=new Audio();let next=1;
const quiet=()=>pic.classList.remove('talking');a.onended=a.onpause=a.onerror=quiet;
function say(i){a.pause();a.src=`/voice/${who}-${i}.mp3`;b.textContent=LINES[i];b.hidden=false;a.play().then(()=>pic.classList.add('talking')).catch(quiet)}
$('hello').onclick=()=>say(0);$('more').onclick=()=>{say(next);next=next%(LINES.length-1)+1}})();
