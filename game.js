const canvas=document.getElementById('gameCanvas'),ctx=canvas.getContext('2d'),distEl=document.getElementById('distance'),msg=document.getElementById('gameMessage');
let lane=1,jump=0,vy=0,distance=0,ended=false,obstacles=[],last=0,speed=230;
const W=900,H=520;
function reset(){lane=1;jump=0;vy=0;distance=0;ended=false;obstacles=[];for(let i=0;i<8;i++)obstacles.push({z:180+i*210,lane:Math.floor(Math.random()*3),type:Math.random()<.5?'block':'bar'});msg.textContent='Engellerden kaç ve bitişe ulaş!';}
function move(d){if(!ended)lane=Math.max(0,Math.min(2,lane+d))}
document.getElementById('leftBtn').onclick=()=>move(-1);document.getElementById('rightBtn').onclick=()=>move(1);document.getElementById('jumpBtn').onclick=()=>{if(!ended&&jump===0)vy=470};
window.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='a')move(-1);if(e.key==='ArrowRight'||e.key==='d')move(1);if(e.key===' '&&jump===0)vy=470;if(ended&&e.key==='Enter')reset()});
function draw(){ctx.clearRect(0,0,W,H);let sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#72d9ed');sky.addColorStop(1,'#d7f6d8');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
ctx.fillStyle='#5cba76';ctx.fillRect(0,330,W,190);ctx.fillStyle='#d9b879';ctx.beginPath();ctx.moveTo(300,160);ctx.lineTo(600,160);ctx.lineTo(850,520);ctx.lineTo(50,520);ctx.closePath();ctx.fill();
ctx.strokeStyle='#fff4c7';ctx.lineWidth=5;for(let x=400;x<=500;x+=100){ctx.beginPath();ctx.moveTo(x,160);ctx.lineTo(450+(x-450)*2.7,520);ctx.stroke();}
obstacles.sort((a,b)=>b.z-a.z);for(const o of obstacles){let p=Math.max(0,Math.min(1,1-o.z/950)),y=160+p*350,x=450+(o.lane-1)*(35+p*205),s=10+p*42;ctx.fillStyle=o.type==='block'?'#ed6a59':'#7653c6';ctx.fillRect(x-s,y-s,s*2,s*1.4);ctx.fillStyle='rgba(0,0,0,.15)';ctx.fillRect(x-s,y+s*.5,s*2,7);}
let px=450+(lane-1)*190,py=405-jump;ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(px,438,32,9,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#ffcf4a';ctx.beginPath();ctx.arc(px,py-45,23,0,Math.PI*2);ctx.fill();ctx.fillStyle='#375a9e';ctx.fillRect(px-21,py-25,42,48);ctx.fillStyle='#18233e';ctx.fillRect(px-18,py+20,13,23);ctx.fillRect(px+5,py+20,13,23);
ctx.fillStyle='#1d2948';ctx.fillRect(20,20,180,42);ctx.fillStyle='#fff';ctx.font='bold 22px sans-serif';ctx.fillText(Math.floor(distance)+' m',35,49);
}
function frame(t){let dt=Math.min((t-last)/1000||0,.04);last=t;if(!ended){distance+=speed*dt/10;distEl.textContent=Math.floor(distance)+' m';for(const o of obstacles)o.z-=speed*dt;if(obstacles[0]&&obstacles[0].z< -30){obstacles.shift();obstacles.push({z:1500,lane:Math.floor(Math.random()*3),type:Math.random()<.5?'block':'bar'});}
if(vy){jump+=vy*dt;vy-=1100*dt;if(jump<0){jump=0;vy=0;}}
for(const o of obstacles){if(o.z<75&&o.z>20&&o.lane===lane&&jump<55){ended=true;msg.textContent='Engel! Tekrar başlamak için ekrana dokun veya Enter tuşuna bas.';}}
if(distance>=1000){ended=true;msg.textContent='BİTİŞ! Parkuru tamamladın. Tekrar oynamak için dokun.';}}
draw();requestAnimationFrame(frame)}
canvas.addEventListener('pointerdown',()=>{if(ended)reset()});reset();requestAnimationFrame(frame);
