const tracks=[
 {title:'Parabol',artist:'TOOL',cover:'assets/tool-parabol.jpg',alt:'Tool album artwork',language:'ENGLISH',lyrics:null},
 {title:'Parabola',artist:'TOOL',cover:'assets/tool-parabol.jpg',alt:'Tool album artwork',language:'ENGLISH',lyrics:null},
 {title:'Roots Bloody Roots',artist:'Sepultura',cover:'assets/sepultura-roots.jpg',alt:'Sepultura Roots artwork',language:'ENGLISH',lyrics:null},
 {title:'Chaya',artist:'Highway',cover:'assets/highway-chaya.jpg',alt:'Chaya artwork',language:'বাংলা',lyrics:null}
];
let current=0;
function renderLyrics(track){
 const box=document.querySelector('#lyrics');
 document.querySelector('#lyric-language').textContent=track.language;
 box.classList.toggle('bengali',track.title==='Chaya');
 if(track.lyrics && track.lyrics.length){box.innerHTML=track.lyrics.map((line,i)=>`<p class="${i===0?'active':''}">${line}</p>`).join('');}
 else if(track.title==='Chaya'){box.innerHTML='<p class="lyric-placeholder">চায়া — বাংলা লিরিক্স এখানে দেখানো হবে</p><p class="lyric-placeholder">লিরিক্স যোগ করার পর এখানে লাইন ধরে দেখা যাবে।</p>';}
 else {box.innerHTML='<p class="lyric-placeholder">Lyrics will appear here once added.</p><p class="lyric-placeholder">Line-by-line lyric display is ready.</p>';}
}
function choose(i){
 current=(i+tracks.length)%tracks.length; const track=tracks[current];
 document.querySelector('#song').textContent=track.title; document.querySelector('#artist').textContent=track.artist;
 document.querySelector('#counter').textContent=`0${current+1} / 04`;
 const cover=document.querySelector('#cover'); cover.src=track.cover; cover.alt=track.alt;
 document.querySelectorAll('.track').forEach((r,n)=>r.classList.toggle('active',n===current)); renderLyrics(track);
}
document.querySelectorAll('.track').forEach(r=>r.addEventListener('click',()=>choose(Number(r.dataset.i))));
document.querySelector('#prev').addEventListener('click',()=>choose(current-1));
document.querySelector('#next').addEventListener('click',()=>choose(current+1));
document.querySelector('#play').addEventListener('click',()=>document.querySelector('#status').textContent='Demo controls only · audio playback is not connected');
document.querySelector('#menu').addEventListener('click',()=>document.querySelector('#nav').classList.toggle('open'));
document.querySelector('#year').textContent=new Date().getFullYear(); choose(0);
