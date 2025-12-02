let ytClicked=false,instaClicked=false;
const xmlLink="YOUR_XML_LINK_HERE";

function checkStep(platform){
if(platform==='yt'){ytClicked=true;document.getElementById('check-yt').style.opacity='1';}
if(platform==='insta'){instaClicked=true;document.getElementById('check-insta').style.opacity='1';}
validateUnlock();
}

function validateUnlock(){
const btn=document.getElementById('xml-btn');
const text=document.getElementById('xml-text');
if(ytClicked && instaClicked){btn.classList.add('unlocked');text.innerHTML='<i class="fa-solid fa-download"></i> GET XML';}
}

function accessXml(){
if(ytClicked && instaClicked){window.location.href=xmlLink;}
else{const btn=document.getElementById('xml-btn');btn.style.animation='none';btn.offsetHeight;btn.style.animation='shake 0.4s';}
}

// Create particles dynamically
const particleCount=100;
for(let i=0;i<particleCount;i++){
const p=document.createElement('div');
p.classList.add('particle');
p.style.top=Math.random()*100+'vh';
p.style.left=Math.random()*100+'vw';
p.style.animationDuration=(5+Math.random()*20)+'s';
document.body.appendChild(p);
}