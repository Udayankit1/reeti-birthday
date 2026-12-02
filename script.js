const screens=[...document.querySelectorAll(".screen")];
function show(id){screens.forEach(s=>s.classList.toggle("active",s.id===id));window.scrollTo({top:0,behavior:"smooth"});}
document.getElementById("begin").addEventListener("click",()=>show("puzzle"));
document.querySelectorAll(".answer").forEach(b=>b.addEventListener("click",()=>{
 const hint=document.getElementById("hint");
 if(b.dataset.answer==="yes"){hint.textContent="You remembered our beginning. Keep going, my love. ♡";hint.style.color="#f5a9c5";setTimeout(()=>show("story"),900);}
 else{hint.textContent="Not quite, baby. Think of our Madhubani memory. Try again. ♡";}
}));
document.querySelectorAll("[data-next]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.next)));
document.getElementById("replay").addEventListener("click",()=>show("welcome"));
const photos=["memory-02.jpg","memory-03.jpg","memory-04.jpg","memory-05.jpg","memory-06.jpg","memory-07.jpg","memory-08.jpg","memory-09.jpg","memory-10.jpg"];
const captions=["A smile worth saving","Little moments, forever memories","A favourite view","The kind of beauty that stays","My favourite girl","A memory to keep close","You, being you","A little piece of happiness","Always my favourite"];
const gallery=document.getElementById("gallery");
photos.forEach((p,i)=>{const f=document.createElement("figure");const im=document.createElement("img");im.src="assets/"+p;im.alt="Reeti memory "+(i+1);const c=document.createElement("figcaption");c.textContent=captions[i];f.append(im,c);gallery.append(f);});
document.getElementById("music").addEventListener("click",async()=>{const a=document.getElementById("song");try{if(a.paused){await a.play();document.getElementById("music").textContent="♫ Pause birthday tune";}else{a.pause();document.getElementById("music").textContent="♫ Play a little birthday tune";}}catch(e){document.getElementById("music").textContent="♫ Music unavailable — but all my love is here";}});
