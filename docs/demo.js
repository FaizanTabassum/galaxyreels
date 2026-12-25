'use strict';
const $ = selector => document.querySelector(selector);
const dial = $('.dial'), bezel = $('#bezel'), statusLine = $('#status');
const slides = $('#slides'), effect = $('#effect'), liked = new Set();
const creators = ['summit.days','tide.lines','after.rain'];
let index = 0, paused = false, audioMode = false, level = 6, muted = false;
let turns = 0, resetTimer, audioTimer, holdTimer, pointer = null, lastAngle = 0, distance = 0;
let daily = 24, session = 7, showRun = false;
function counters() {
  const count = showRun ? session : daily;
  $('.dial-title').textContent = audioMode ? 'Volume' : count+(count===1?' Reel':' Reels');
  $('.scope').textContent = audioMode ? 'Sound' : showRun ? 'Session' : 'Today';
  $('.scope').style.color = audioMode ? 'var(--sky)' : showRun ? '#ffc46d' : 'var(--lime)';
  $('#total').textContent = daily;
  $('#allowance').textContent = daily+' / 50';
  $('#today-bar').style.height = Math.min(100,daily*1.6)+'%';
  for (const [selector,span] of [['#reel-ring',304],['#report-reels',100]]) {
    $(selector).setAttribute('stroke-dasharray', Math.min(1,daily/50)*span+' 360');
    $(selector).setAttribute('stroke',daily>=50?'var(--pink)':'var(--lime)');
  }
}
$('.dial-title').onclick = ()=>{
  if(audioMode) return;
  showRun=!showRun;
  counters();
  normal();
};
function drawKey(id, icon, label) {
  $(id+' use').setAttribute('href','#'+icon);
  $(id).setAttribute('aria-label',label);
}
function normal() {
  statusLine.textContent = audioMode ? 'Turn for volume' : showRun ? '3 min this run' : '10 min today';
  effect.className = '';
  effect.textContent = paused ? 'Paused' : '';
}
function flash(msg, overlay='', heart=false) {
  statusLine.textContent = msg;
  effect.className = heart ? 'like' : '';
  effect.textContent = overlay;
  if (heart) effect.append($('#like svg').cloneNode(true));
  clearTimeout(resetTimer);
  resetTimer = setTimeout(normal, 1200);
}
function volumeMode(on) {
  clearTimeout(audioTimer);
  clearTimeout(resetTimer);
  audioMode = on;
  dial.classList.toggle('audio',on);
  counters();
  drawKey('#prev',on?'minus':'up',on?'Volume down':'Previous Reel');
  drawKey('#next',on?'plus':'down',on?'Volume up':'Next Reel');
  drawKey('#center',on?'mute':'play',on?'Mute or unmute':'Pause or play');
  drawKey('#sound',on?'check':'speaker',on?'Done':'Volume');
  if (on) audioTimer = setTimeout(()=>volumeMode(false),15000);
  normal();
}
function showVolume() {
  volumeMode(true);
  flash(muted ? 'Muted' : 'Volume '+level,muted?'Muted':level+' / 10');
}
function turn(step) {
  if (audioMode) {
    turns+=step;
    $('.scale').style.transform = 'rotate('+turns*30+'deg)';
    level = Math.max(0, Math.min(10,level+step));
    muted = (level===0);
    showVolume();
    return;
  }
  turns += step;
  index = (index + step + creators.length) % creators.length;
  slides.style.transform = 'translateY(-'+index*100+'%)';
  $('.scale').style.transform = 'rotate('+turns*30+'deg)';
  if(step>0){daily++;session++;}
  counters();
  bezel.setAttribute('aria-valuenow',index+1);
  bezel.setAttribute('aria-valuetext',creators[index]);
  $('#creator').textContent = creators[index];
  $('#liked').classList.toggle('on',liked.has(index));
  $('.screen').classList.remove('paused');
  paused = false;
  $('.progress i').getAnimations().forEach(a=>{a.currentTime=0;});
  flash(step>0 ? (daily===50 ? '50 Reels today' : session%10===0 ? session+' in a row' : 'Next') : 'Previous');
}
$('#prev').onclick = ()=>turn(-1);
$('#next').onclick = ()=>turn(1);
$('#sound').onclick = ()=>volumeMode(!audioMode);
$('#center').onclick = ()=>{
  if (audioMode) {
    muted = !muted;
    if (!muted && !level) level=1;
    showVolume();
  } else {
    paused=!paused;
    $('.screen').classList.toggle('paused',paused);
    flash(paused?'Paused':'Playing',paused?'Paused':'Playing');
  }
};
function sendLike() {
  liked.add(index);
  $('#liked').classList.add('on');
  flash('Like sent','',true);
}
$('#like').onpointerdown = e=>{
  if (e.button!==0) return;
  e.currentTarget.setPointerCapture(e.pointerId);
  holdTimer=setTimeout(()=>{holdTimer=null;sendLike();},520);
};
$('#like').onpointerup = ()=>{
  if (holdTimer) {clearTimeout(holdTimer);holdTimer=null;flash('Hold to like');}
};
$('#like').onpointercancel = ()=>{clearTimeout(holdTimer);holdTimer=null;};
$('#like').oncontextmenu = e=>e.preventDefault();
$('#like').onclick = e=>{if (e.detail===0) sendLike();};
function angle(e) {
  const r = bezel.getBoundingClientRect();
  return Math.atan2(e.clientY-r.y-r.height/2, e.clientX-r.x-r.width/2);
}
bezel.onpointerdown = e=>{
  if (e.button!==0) return;
  pointer=e.pointerId;
  bezel.setPointerCapture(pointer);
  lastAngle=angle(e);
  distance=0;
};
bezel.onpointermove = e=>{
  if (e.pointerId!==pointer) return;
  const next=angle(e), delta=next-lastAngle;
  distance+=Math.atan2(Math.sin(delta),Math.cos(delta));
  lastAngle=next;
  if (Math.abs(distance)>.50) {turn(Math.sign(distance));distance=0;}
};
bezel.onlostpointercapture = ()=>{pointer=null;};
bezel.onkeydown = e=>{
  if (['ArrowDown','ArrowRight','ArrowUp','ArrowLeft'].includes(e.key)) {
    e.preventDefault();
    turn(['ArrowDown','ArrowRight'].includes(e.key)?1:-1);
  }
};
