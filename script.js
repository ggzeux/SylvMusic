const tracks=[{title:'Parabol',artist:'TOOL'},{title:'Parabola',artist:'TOOL'},{title:'Roots Bloody Roots',artist:'Sepultura'},{title:'Chaya',artist:'Highway'}];let current=0;
function choose(i){current=(i+tracks.length)%tracks.length;document.querySelector('#song').textContent=tracks[current].title;document.querySelector('#artist').textContent=tracks[current].artist;document.querySelector('#counter').textContent=`0${current+1} / 04`;document.querySelectorAll('.track').forEach((r,n)=>r.classList.toggle('active',n===current))}
document.querySelectorAll('.track').forEach(r=>r.addEventListener('click',()=>choose(Number(r.dataset.i))));
document.querySelector('#prev').addEventListener('click',()=>choose(current-1));document.querySelector('#next').addEventListener('click',()=>choose(current+1));
document.querySelector('#play').addEventListener('click',()=>document.querySelector('#status').textContent='Demo controls only · connect licensed audio to enable playback');
document.querySelector('#menu').addEventListener('click',()=>document.querySelector('#nav').classList.toggle('open'));
document.querySelector('#year').textContent=new Date().getFullYear();
