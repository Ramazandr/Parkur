(() => {
const canvas=document.getElementById('game'),ctx=canvas.getContext('2d');
const $=id=>document.getElementById(id);
let W=0,H=0,playing=false,last=0,distance=0,coins=Number(localStorage.acCoins||0),best=Number(localStorage.acBest||0);
let lane=1,playerY=0,jumpV=0,lives=3,obstacles=[],gems=[],spawn=0,gemSpawn=0,speed=280;
$('coins').textContent=coins;$('best').textContent=best;
function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',resize);resize();
function road(){const horizon=H*.16,base=H*.96;ctx.fillStyle='#79d86c';ctx.fillRect(0,0,W,H);ctx.fillStyle='#6e72cf';ctx.beginPath();ctx.moveTo(W*.38,horizon);ctx.lineTo(W*.62,horizon);ctx.lineTo(W*.98,base);ctx.lineTo(W*.02,base);ctx.closePath();ctx.fill();
ctx.strokeStyle='#fff4a8';ctx.lineWidth=4;ctx.setLineDash([18,18]);for(let i=1;i<3;i++){ctx.beginPath();ctx.moveTo(W*(.38+i*.08),horizon);ctx.lineTo(W*(.02+i*.32),base);ctx.stroke()}ctx.setLineDash([]);
for(let i=0;i<14;i++){let y=((i*70+distance*1.8)%(H*.9))+H*.1;let t=(y-horizon)/(base-horizon);let x=W/2+(Math.floor(i%2?1:-1))*W*(.18+t*.38);ctx.fillStyle=i%2?'#ff9f1c':'#ff6b6b';ctx.beginPath();ctx.arc(x,y,4+t*8,0,Math.PI*2);ctx.fill()}}
function laneX(l,y){let t=(y-H*.16)/(H*.96-H*.16);return W/2+(l-1)*W*(.10+t*.20)}
function drawPlayer(){let x=laneX(lane,H*.78),y=H*.78-playerY;ctx.save();ctx.translate(x,y);ctx.fillStyle='#25306b';ctx.beginPath();ctx.ellipse(0,22,20,8,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#ffcf99';ctx.beginPath();ctx.arc(0,-15,13,0,Math.PI*2);ctx.fill();ctx.fillStyle='#ff5d8f';ctx.beginPath();ctx.roundRect(-13,-4,26,31,9);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-4,-17,2,0,Math.PI*2);ctx.arc(5,-17,2,0,Math.PI*2);ctx.fill();ctx.restore()}
function drawObstacle(o){let x=laneX(o.l,o.y),t=(o.y-H*.16)/(H*.96-H*.16),s=0.35+t*.9;ctx.save();ctx.translate(x,o.y);ctx.scale(s,s);ctx.fillStyle=o.type==='block'?'#ef476f':'#06d6a0';ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();if(o.type==='block')ctx.roundRect(-25,-22,50,44,9);else{ctx.moveTo(-30,20);ctx.lineTo(0,-25);ctx.lineTo(30,20);ctx.closePath()}ctx.fill();ctx.stroke();ctx.restore()}
function drawGem(g){let x=laneX(g.l,g.y),t=(g.y-H*.16)/(H*.96-H*.16),s=.5+t;ctx.save();ctx.translate(x,g.y);ctx.scale(s,s);ctx.fillStyle='#ffe66d';ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,13,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#a56b00';ctx.font='bold 14px Arial';ctx.textAlign='center';ctx.fillText('C',0,5);ctx.restore()}
function render(){ctx.clearRect(0,0,W,H);road();obstacles.forEach(drawObstacle);gems.forEach(drawGem);drawPlayer()}
function update(dt){if(!playing)return;distance+=dt*speed/12;$('distance').textContent=Math.floor(distance);speed=280+Math.min(distance,1500)*.055;spawn-=dt;gemSpawn-=dt;
if(spawn<=0){obstacles.push({l:Math.floor(Math.random()*3),y:H*.19,type:Math.random()>.5?'block':'spike'});spawn=Math.max(.48,1.05-distance/5000)}
if(gemSpawn<=0){gems.push({l:Math.floor(Math.random()*3),y:H*.18});gemSpawn=.75+Math.random()*.65}
obstacles.forEach(o=>o.y+=speed*dt);gems.forEach(g=>g.y+=speed*dt);
obstacles=obstacles.filter(o=>{if(o.y>H*.72&&o.y<H*.84&&o.l===lane&&playerY<28){lives--; $('lives').textContent=lives;return false}return o.y<H+50});
gems=gems.filter(g=>{if(g.y>H*.72&&g.y<H*.84&&g.l===lane){coins++;$('coins').textContent=coins;localStorage.acCoins=coins;return false}return g.y<H+30});
if(jumpV!==0||playerY>0){playerY+=jumpV*dt;jumpV-=1250*dt;if(playerY<=0){playerY=0;jumpV=0}}
if(lives<=0)finish()}
function loop(ts){let dt=Math.min((ts-last)/1000||0,.04);last=ts;update(dt);render();requestAnimationFrame(loop)}
function start(){distance=0;lane=1;playerY=0;jumpV=0;lives=3;obstacles=[];gems=[];spawn=.6;gemSpawn=.3;speed=280;$('distance').textContent='0';$('lives').textContent='3';$('startPanel').classList.add('hidden');$('endPanel').classList.add('hidden');playing=true}
function finish(){playing=false;best=Math.max(best,Math.floor(distance));localStorage.acBest=best;$('best').textContent=best;$('resultText').textContent=`Mesafe: ${Math.floor(distance)} · Toplanan coin: ${coins}`;$('endPanel').classList.remove('hidden')}
function move(d){if(playing)lane=Math.max(0,Math.min(2,lane+d))}
function jump(){if(playing&&playerY===0){jumpV=560}}
$('startBtn').onclick=start;$('againBtn').onclick=start;$('leftBtn').onpointerdown=()=>move(-1);$('rightBtn').onpointerdown=()=>move(1);$('jumpBtn').onpointerdown=jump;
addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='a')move(-1);if(e.key==='ArrowRight'||e.key==='d')move(1);if(e.key===' '||e.key==='ArrowUp')jump();if(e.key==='Enter'&&!playing)start()});
requestAnimationFrame(loop);
})();
