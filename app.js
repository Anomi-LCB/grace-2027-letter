// Count visible pages and actions only. Never transmit addresses, text,
// recipient data, tokens, credentials, audio, or persistent visitor IDs.
;(()=>{
 'use strict';
 try{
  const site='https://anomi-lcb.github.io/grace-2027-letter/';
  const endpoint='https://winter-letters-delivery.anomi-7.chatgpt.site/usage/open';
  if(location.origin!=='https://anomi-lcb.github.io'||!location.pathname.startsWith('/grace-2027-letter/')||
    navigator.globalPrivacyControl||navigator.doNotTrack==='1'||typeof fetch!=='function'||window.letterUsage)return;
  const perf=window.performance;
  let kind=-1,design=0,team=0,active=false,flags=0,recorded=0,bytes=0,nav=false,firstMissing=false,scheduled=0,observer=null,seen=0;
  function incomplete(){if(!firstMissing){flags|=32;firstMissing=true}}
  function measure(entry){
   if(!entry.name.startsWith(site)||entry.initiatorType==='iframe')return;
   const size=entry.transferSize,encoded=entry.encodedBodySize;
   if(!Number.isFinite(size)||!Number.isFinite(encoded)){incomplete();return}
   if(size>300&&encoded>0)bytes+=Math.min(encoded,size-300);
   else if(size>300&&encoded===0)incomplete()
  }
  function read(){
   if(!perf?.getEntriesByType){incomplete();return}
   if(!nav){
    const entry=perf.getEntriesByType('navigation')[0];
    if(entry?.responseEnd>0){measure(entry);nav=true}
    else if(!entry)incomplete()
   }
   if(observer){for(const row of observer.takeRecords())measure(row)}
   else{
    const rows=perf.getEntriesByType('resource');
    if(rows.length<seen){seen=0;incomplete()}
    for(;seen<rows.length;seen++)measure(rows[seen])
   }
  }
  function flush(){
   clearTimeout(scheduled);scheduled=0;
   if(!active)return;
   try{read()}catch{incomplete()}
   if(!flags&&!bytes)return;
   if(bytes>80000000){bytes=80000000;incomplete()}
   const body=JSON.stringify([1,kind,flags&1?design:0,flags&1?team:0,flags,Math.max(0,Math.round(bytes))]);
   flags=bytes=0;
   try{
    fetch(endpoint,{method:'POST',body,mode:'cors',credentials:'omit',cache:'no-store',
     referrerPolicy:'no-referrer',redirect:'error',keepalive:true}).catch(()=>{})
   }catch{}
  }
  function later(){
   if(active&&!scheduled)scheduled=setTimeout(flush,4000)
  }
  function begin(){
   if(kind<0||active||document.prerendering||document.visibilityState!=='visible')return;
   active=true;flags|=1;
   try{
    perf.setResourceTimingBufferSize?.(1000);
    if(!window.PerformanceResourceTiming||!('transferSize' in window.PerformanceResourceTiming.prototype))incomplete();
    if(!window.PerformanceObserver?.supportedEntryTypes?.includes('resource'))throw Error();
    const po=new PerformanceObserver(list=>{
     try{for(const entry of list.getEntries())measure(entry);if(bytes||flags)later()}catch{incomplete()}
    });
    po.observe({type:'resource',buffered:true});observer=po
   }catch{}
   if(!observer){
    for(const e of ['load','loadeddata','suspend'])document.addEventListener(e,later,true)
   }
   window.addEventListener('load',later,{once:true});
   window.addEventListener('pagehide',flush);
   scheduled=setTimeout(flush,180)
  }
  function once(flag){
   if(kind!==0||!active||recorded&flag)return;
   recorded|=flag;flags|=flag;flush()
  }
  document.addEventListener('click',event=>{
   if(!event.isTrusted||!active||kind===2||kind===4)return;
   const button=event.target?.closest?.('button');
   if(!button||button.disabled)return;
   if(button.id==='device'&&button.classList.contains('talkShare')){flags|=8;flush()}
   else if(['copyInvite','copyLink','shareInvite','shareLink'].includes(button.id)){flags|=16;flush()}
  },true);
  document.addEventListener('prerenderingchange',begin,{once:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();else if(!active)begin();else later()});
  window.letterUsage={
   start(mode){
    if(kind>=0)return;
    kind=window.top!==window?2:mode;
    if(kind===0){design=Number(document.body.dataset.n);team=Number(document.body.dataset.g)}
    begin()
   },
   read(){once(2)},heard(){once(4)}
  }
 }catch{}
})();
const assetRoot=document.querySelector('base');if(assetRoot)assetRoot.href=document.baseURI;
const $=id=>document.getElementById(id),stage=$('stage'),view=$('view'),V=view.getContext('2d'),s=$('story'),dialog=$('panel'),music=$('music'),bell=$('bell');
const isPresent=/^#n=/.test(location.hash)||new URLSearchParams(location.search).has('gift');
let greetingPlayer=null,opening=null;
if(isPresent){
 stage.inert=true;stage.hidden=true;
 const css=document.createElement('link');css.href='voiced.css?v=31';css.rel='stylesheet';document.head.append(css);
 opening=document.createElement('div');opening.id='openingLetter';opening.setAttribute('role','status');opening.textContent='음성 편지를 열고 있습니다.';document.body.prepend(opening);
}
window.addEventListener('hashchange',()=>{
 if(isPresent||/^#n=/.test(location.hash))location.reload()
});
const params=isPresent?new URLSearchParams():currentLetterParams(),data=document.body.dataset,saveData=window.localData||{},asset=file=>saveData[file]||(/\.(jpg|webp|mp4)$/.test(file)?file+'?v=14':file);
// Keep the original inscription on old cards without prefilling a new sender.
let shareSign=tidyName(params.get('from'),32);
let recipient=tidyName(params.get('to'),18),g=address(groups[+data.g||0],recipient),n=+data.n||g.first,sign=params.has('from')||data.send==='1'?shareSign:defaultSignature,step=0,pos=0,drag=null,anim=null,ended=false,dpr=2,ready=false,notifyTimer,origin=performance.now(),last=0,now=0,panelMode='';
const quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
const show=(el,yes)=>{el.hidden=!yes};
function clean(v){return Array.from(v.replace(/[\u0000-\u001F\u007F\u202a-\u202e\u2066-\u2069]/g,'').trim()).slice(0,24).join('')}
let titleHint=params.get('tlen');
function urlFor(group,num,signature){return makeLink(group,num,signature,recipient,titleHint)}
function setSize(){dpr=clamp(devicePixelRatio||1,1.5,n>10?2:2.65);let {clientWidth:w,clientHeight:h}=stage;view.width=Math.round(dpr*w);view.height=Math.round(dpr*h);aspect=clamp(2*w/h,.87,1.07);V.setTransform(view.width/390,0,0,view.height/780,0,0);cinema.layout();fit9();redraw()}
const watch=$('watch'),replay=$('listen');
let watchActive=false,watchAudible=false,watchOpt=false,watchStart=0;
function stopWatch(){
 watchActive=false;watchAudible=false;watch.pause();$('action').disabled=false;replay.hidden=true;
}
function watchStartUI(sound){
 watchActive=true;watchAudible=sound;watchStart=performance.now();origin=watchStart;now=0;
 $('verse').textContent=changes.has(4)?books[4].verse[0][0]:'잠시 시간을\n멈춰 볼게요.';
 $('action').textContent=sound?'째깍, 째깍…':'초침 소리와 함께 보기';
 $('action').disabled=sound;replay.hidden=true;
 redraw();
 if(sound){
  watch.currentTime=0;watch.volume=.8;
  watch.play().catch(()=>{
   if(n!==4||step||!watchActive)return;
   $('action').disabled=false;watchAudible=false;$('action').textContent='초침 소리와 함께 보기';
  })
 }
}
function watchFinished(){
 watchActive=false;$('action').disabled=false;
 if(n!==4||step||ended)return;
 $('verse').textContent=books[4].verse[0][0];$('action').textContent=books[4].verse[0][1];fit9();
 replay.hidden=false;
}
function listenAgain(){
 if(!ready||n!==4||step||anim||ended||dialog.open)return;
 watchOpt=true;watchStartUI(true)
}
replay.onclick=listenAgain;
function watchFrame(tm){
 if(!watchActive||n!==4||step)return false;
 if(watchAudible&&!watch.paused&&!watch.ended&&tm-watchStart<2900)now=watch.currentTime;
 else now=Math.max(0,(tm-watchStart)/1000);
 if(now>=2){watchFinished();origin=tm-2000;now=2;}
 return true
}

// Native inline video, one silent shot per tap. No video timers advance a second scene.
// The hint lives in the footer. Keep a single real action button for touch and keyboard.
const tapCue=(()=>{
 const cue=document.createElement('div');
 cue.id='tapCue';cue.setAttribute('aria-hidden','true');
 cue.innerHTML='<span>여기를 살짝 눌러 주세요<svg viewBox="0 0 49 56" aria-hidden="true"><g><path d="M1 4.2c21-6.3 41.1 2.9 38.5 12.6C37 25.8 22 22 24 14.7c2.6-9 21.1.2 19.2 15.1-1.38 10.8-9.68 17.6-25.5 20.5"/><path d="M26 41.3c-2.7 3.9-6.8 7.5-11 9.6 4.2-.2 10.2.6 14 3.6"/></g><g><path d="M1 5c15-5.2 39-2 36 9-2.4 8.8-17.5 5.4-15 0 4.2-9.5 25.5-1.5 19 10-3.4 6-11 7.2-18.6 7.4M30.5 24.7c-2.9 3.5-6.1 5.4-10.4 6.8 3.9.4 8 1.4 11.5 3.8"/></g></svg></span><span>화면을 한 번 더 눌러 주세요</span>';
 $('action').before(cue);
 let timer;
 function hide(){clearTimeout(timer);cue.classList.remove('show')}
 function waiting(){return n>10&&ready&&!ended&&!anim&&!drag&&!s.hidden&&!document.hidden&&!dialog.open}
 function reveal(){if(waiting())cue.classList.add('show')}
 function reset(){
  hide();if(!waiting())return;
  if(step===0)reveal();
  else timer=setTimeout(reveal,6000)
 }
 document.addEventListener('visibilitychange',reset);
 new MutationObserver(reset).observe(dialog,{attributes:true,attributeFilter:['open']});
 return {reset,hide}
})();


const cinema=(()=>{
 const host=document.createElement('div');host.id='cinema';host.hidden=true;host.setAttribute('aria-hidden','true');s.before(host);
 let serial=0,k=0,still=null,active=null,pending=null,playing=false,scrubbing=false,held=false,task=0,maskTimer=0,visibleFrame=false,progressTimer=0;
 const file=(j,ext)=>asset('films/s'+String(k-10).padStart(2,'0')+'-'+j+'.'+ext);
 const supports=!!document.createElement('video').canPlayType('video/mp4; codecs="avc1.640028"');
 function discard(v){
  if(!v)return;v.onprogress=v.onended=v.onplaying=v.onwaiting=v.onerror=v.onloadeddata=v.onseeked=v.ontimeupdate=null;
  v.pause();v.remove();v.removeAttribute('src');v.load()
 }
 function stopProgress(){
  clearTimeout(progressTimer);delete stage.dataset.loading;delete stage.dataset.roll;delete stage.dataset.skip;
  $('action').style.removeProperty('--film-progress');$('action').removeAttribute('aria-busy')
 }
 function clear(){
  tapCue.hide();++serial;clearTimeout(task);clearTimeout(maskTimer);playing=scrubbing=held=visibleFrame=false;
  discard(active);discard(pending);active=pending=still=null;k=0;host.replaceChildren();host.hidden=true;
  stopProgress()
 }
 function layout(){
  if(k<=10)return;
  let a=clamp(2*stage.clientWidth/max(1,stage.clientHeight),.87,1.07),w=min(366,397/a);
  host.style.width=w/390*100+'%';stage.style.setProperty('--film-height',w*a/780*100+'%');
 }
 function poster(j){
  const image=new Image();image.alt='';image.decoding='async';image.draggable=false;image.src=file(j,'webp');return image
 }
 function next(j){
  if(!supports||quiet||j>=books[k].timing.length)return null;
  let v=document.createElement('video');v.muted=true;v.defaultMuted=true;
  v.setAttribute('muted','');v.setAttribute('webkit-playsinline','');v.playsInline=true;
  v.preload='auto';v.disablePictureInPicture=true;v.disableRemotePlayback=true;v.autoplay=false;
  v.dataset.cue=String(j);v.src=file(j,'mp4');v.load();return v
 }
 function select(i){
  clear();if(i<=10)return;
  k=i;layout();host.hidden=false;still=poster(0);host.append(still);pending=next(0);
  if(pending){pending.style.opacity='0';host.append(pending)}
 }
 function ready(v){return !!(v&&v===active&&k===n&&!ended)}
 function visible(v){
  if(!ready(v)||visibleFrame)return;
  v.style.opacity='1';visibleFrame=true
 }
 function pauseForPanel(){
  if(!playing||!ready(active))return;
  if(document.hidden||dialog.open){held=true;active.pause()}
  else if(held){held=false;active.play().catch(()=>{if(ready(active))complete()})}
 }
 function complete(){
  if(!playing||!anim||k!==n)return;
  const token=serial,was=active,dest=anim.to;
  playing=false;held=false;scrubbing=false;clearTimeout(task);clearTimeout(maskTimer);active=null;
  if(was)was.pause();
  let image=was?._poster||poster(dest);
  function update(){
   clearTimeout(maskTimer);image.onload=image.onerror=null;
   if(token!==serial||!anim||ended||n!==k)return;
   if(image.naturalWidth){host.append(image);if(still?.tagName==='VIDEO')discard(still);else still?.remove();still=image;discard(was)}
   else if(was&&was.readyState>=2){
    // Keep the final decoded frame during a slow poster fetch and release the
    // decoder once that exact still arrives, even on mobile data.
    was.style.opacity='1';if(still?.tagName==='VIDEO')discard(still);else still?.remove();still=was;
    image.onload=()=>{if(token!==serial||ended||n!==k||still!==was)return;was.replaceWith(image);still=image;discard(was)}
   }
   else if(!image.complete){
    image.onload=()=>{if(token!==serial||ended||n!==k||step!==dest)return;still?.replaceWith(image);still=image};
    discard(was)
   }
   else{discard(was)}
   visibleFrame=false;
   pos=step=dest;anim=null;stopProgress();renderStamp();
   if(pending?.error){discard(pending);pending=null}
   if(!pending)pending=next(step)
  }
  if(image.complete&&image.naturalWidth)update();
  else{
   let done=false;const once=()=>{if(done||token!==serial)return;done=true;update()};
   image.onload=image.onerror=once;maskTimer=setTimeout(once,1400)
  }
 }
 function scrub(value){
  if(quiet||k!==n||playing||value<=.025||!pending&&!scrubbing)return;
  let v=pending||active;if(!v||v.readyState<2||!isFinite(v.duration))return;
  if(!scrubbing){
   active=v;pending=null;scrubbing=true;visibleFrame=false;v.style.opacity='0';if(!v.isConnected)host.append(v);
   v.onseeked=()=>visible(v)
  }
  if(!v.seeking)v.currentTime=clamp(value,0,.88)*max(0,v.duration-.07)
 }
 function play(to){
   if(k!==n)return;
   if(to===step){
    if(scrubbing){discard(active);active=null;pending=next(step)}
    pos=step;scrubbing=visibleFrame=false;anim=null;return
   }
   let v=active||pending;
   anim={to,from:pos,film:true,span:books[k].timing[step],tm:performance.now()};playing=true;tapCue.hide();stage.dataset.roll='yes';
   $('action').setAttribute('aria-busy','true');
   if(v?.error&&!quiet&&v===pending){discard(v);pending=v=next(step)}
   if(!v||quiet||v.error){if(pending===v){discard(v);pending=null}complete();return}
   active=v;pending=null;
   const token=serial;
   if(!scrubbing){visibleFrame=false;v.style.opacity='0';if(!v.isConnected)host.append(v)}
   scrubbing=false;
   // Predecode the landing still while the shot is on screen.
   const endStill=poster(to);v._poster=endStill;
   let lastTime=-1,stalls=0,buffered=-1,idle=0;
   function bufferedTo(){try{return v.buffered.length?v.buffered.end(v.buffered.length-1):0}catch{return 0}}
   function primeNext(){
    if(!ready(v)||!isFinite(v.duration)||!visibleFrame||pending||navigator.connection?.saveData)return;
    let tail=bufferedTo();
    if(tail>=v.duration-.12||tail-v.currentTime>2.65&&v.currentTime>1.35)pending=next(to)
   }
   function watchdog(){
    if(!ready(v)||token!==serial||!playing)return;
    if(!held&&!document.hidden){
     if(v.error||v.ended){complete();return}
     stalls=abs(lastTime-v.currentTime)<.006?stalls+1:0;lastTime=v.currentTime;
     if(stalls===3&&v.paused)v.play().catch(()=>{if(ready(v))complete()});
     let until=bufferedTo();idle=stalls>0&&until<=buffered+.025?idle+1:0;buffered=until;
     if(stalls>=4&&!stage.dataset.skip){
      stage.dataset.loading='yes';stage.dataset.skip='yes';
      $('action').textContent='그림으로 이어 보기';$('action').removeAttribute('aria-busy')
     }
     if(idle>=22||stalls>=44){complete();return}
    }
    task=setTimeout(watchdog,700)
   }
   function hasFrame(){if(ready(v)){
    clearTimeout(progressTimer);delete stage.dataset.loading;
    if(stage.dataset.skip){delete stage.dataset.skip;$('action').textContent=books[k].verse[step][1];$('action').setAttribute('aria-busy','true')}
    stalls=0;idle=0;visible(v);primeNext()
   }}
   function waiting(){clearTimeout(progressTimer);progressTimer=setTimeout(()=>{if(ready(v)&&!held&&v.readyState<3)stage.dataset.loading='yes'},510)}
   v.onprogress=primeNext;v.onwaiting=waiting;waiting();
   v.ontimeupdate=()=>{primeNext();if(ready(v)&&isFinite(v.duration)&&v.duration>0)$('action').style.setProperty('--film-progress',String(clamp(v.currentTime/v.duration)))};
   v.onended=()=>{if(ready(v))complete()};v.onerror=v.onended;
   v.onplaying=()=>{if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(hasFrame);requestAnimationFrame(()=>{if(v.readyState>=2)hasFrame()})};
   task=setTimeout(watchdog,700);
   const begin=()=>{if(ready(v)&&!held&&!document.hidden&&!dialog.open)v.play().catch(()=>{if(ready(v)&&!held)complete()})};
   // A newly launched Chromium WebView creates its audio path on the first tap.
   // Give that path one short scheduling window. Keep other engines in the tap.
   if(!step&&v.currentTime<.01&&/Chrom(?:e|ium)\//.test(navigator.userAgent))setTimeout(begin,60);
   else begin();
   if(document.hidden||dialog.open)pauseForPanel()
 }
 $('action').addEventListener('click',e=>{
  if(!stage.dataset.skip||!playing||!anim)return;
  e.preventDefault();e.stopImmediatePropagation();complete()
 },true);
 document.addEventListener('visibilitychange',pauseForPanel);
 new MutationObserver(pauseForPanel).observe(dialog,{attributes:true,attributeFilter:['open']});
 return {select,layout,play,scrub,clear}
})();


function redraw(){if(n===10)document.body.style.setProperty('--sky',.27*sm(pos));paint(V,n,pos,now)}

function fit9(){
 if(ended||s.hidden||!stage.clientHeight)return;
 const txt=$('verse'),who=$('to'),go=$('action'),h=stage.clientHeight;
 for(const el of [txt,who,go])el.style.removeProperty('font-size');
 function fit(el,over){
  let size=parseFloat(getComputedStyle(el).fontSize);
  while(size>9&&over()){size-=.65;el.style.fontSize=size+'px'}
 }
 fit(who,()=>who.scrollWidth>stage.clientWidth*.96);
 if(n>10||changes.has(n))fit(txt,()=>txt.scrollHeight>h*(n>10?.105:.111)||txt.scrollWidth>stage.clientWidth*.99);
 if(n>10&&!anim){
  const cue=$('tapCue'),foot=go.parentElement,space=foot.clientHeight;
  foot.classList.toggle('compact',space<Math.max(95,h*.16));
  foot.classList.toggle('short',space<87);
  cue.style.removeProperty('font-size');
  if(!step){
   fit(cue,()=>cue.offsetWidth>stage.clientWidth*.65);
   cue.classList.toggle('wide',go.offsetWidth>cue.offsetWidth+1.17*parseFloat(getComputedStyle(cue).fontSize))
  }
 }
 fit(go,()=>go.scrollWidth>go.clientWidth+1||(n>10?go.scrollHeight>go.clientHeight+1:go.offsetHeight>h*.092));
}


function renderStamp(){
 stage.dataset.book=n;stage.dataset.press=n>10?'yes':'no';stage.dataset.person=g.name.length>14?'long':'';stage.dataset.step=step;delete stage.dataset.moving;replay.hidden=!(n===4&&step===0&&!watchActive);$('action').disabled=false;
 const b=books[n],q=b.verse[step];
 $('to').textContent=g.name;$('verse').textContent=q[0];
 $('action').textContent=q[1];$('action').classList.toggle('longCue',n>10&&q[1].length>17);$('action').classList.toggle('final',step===b.verse.length-1);
 $('dots').innerHTML=b.verse.map((_,i)=>'<b class="'+(step===i?'active':'')+'"></b>').join('');
 $('hint').textContent=n===2&&step===1?'2026. 12. 31.':n===7&&step===5?'2027년, 새해 복 많이 받으세요':'';
 $('date').innerHTML=step===b.verse.length-1?'2027 <i>✦</i> 01.01':'2026 <i>✦</i> 2027';
 for(let el of [$('verse'),$('action')]){el.classList.remove('bloom');void el.offsetWidth;el.classList.add('bloom')}
 show($('months'),n===8&&step===1);$('action').hidden=false;if(n===8&&step===1)monthUI();fit9();tapCue.reset();
}
function start(num){
 if(isPresent&&num!==+data.n)return;
 greetingPlayer?.reset();
 stopWatch();n=num;cinema.select(n);step=0;pos=0;sheet=0;anim=null;drag=null;ended=false;bursts=[];origin=performance.now();now=0;
 if(n===5)frostInit();if(ready&&!ready11(num)){const want=num;request11(num).then(()=>{if(n!==want)return;if(want===4&&!step&&!watchActive&&!ended)watchStartUI(watchOpt||!music.paused);else redraw()})}
 const book=books[n];document.title=book.title+' · '+g.name;
 document.documentElement.style.setProperty('--tone',book.color);
 document.documentElement.style.setProperty('--bg',book.image?'url("'+asset(book.image+'.webp')+'")':'none');document.querySelector('[name=theme-color]').content=book.color;
 stage.style.background=book.color;
 show(s,true);show($('finish'),false);$('card').removeAttribute('src');renderStamp();if(n===4&&ready&&images.vigil?.naturalWidth)watchStartUI(watchOpt||!music.paused);else redraw()
}
function tick(tm){requestAnimationFrame(tick);if(document.hidden||ended||dialog.open||!ready)return;
 if(n>10)return;
 if(watchFrame(tm)){redraw();return}
 if(!anim&&!drag&&((quiet&&!(n===7&&bursts.length&&now-bursts.at(-1).t<2))||(n===3&&tm-last<38)||tm-last<(n>10?41:32)))return;
 now=(tm-origin)/1000;last=tm;
 if(anim){
  if(n>10&&!quiet){
   const dt=tm-(anim.prev??anim.tm);
   if(dt>54)anim.tm+=dt-42;
   anim.prev=tm
  }
  let q=clamp((tm-anim.tm)/anim.span);pos=mix(anim.from,anim.to,n===1||n>=9?q:sm(q));if(q>=1){let dst=anim.to;anim=null;step=dst;renderStamp()}}
 redraw()
}
function easeTo(dst){
 if(n>10){cinema.play(dst);return}
 let span=[0,1450,1380,1120,510,700,1350,520,880,810,1330][n];
 if((n===4||n===5)&&step>0)span=470;
 if(n===3)span=step===0?2340:1160;
 if(n===4&&dst===3)span=1800;
 if(n>10)span=books[n].timing[step]||1550;if(n===7)span=step===4?2400:1080;
 if(n===9)span=[1350,1500,2200,7500][step]||900;
 if(n===10)span=[3150,2600,4950][step]||1000;
 if(n===4&&dst===3&&(watchOpt||!music.paused)){bell.currentTime=0;bell.volume=.46;bell.play().catch(()=>{})}
 if(!quiet&&dst>step&&((n===9&&step===3)||(n===10&&step===2))) {stage.dataset.moving='yes';$('action').textContent=n===9?'소망이 흘러갑니다':'새해 첫별이 밝아옵니다'}
 anim={from:pos,to:dst,tm:performance.now(),span:quiet?30:max(195,span*abs(dst-pos))}
}
function act(x=165,y=340){
 if(ended||anim||dialog.open||!ready)return;
 if(n===4&&watchActive){if(!watchAudible)listenAgain();return}
 if(n===4)replay.hidden=true;
 if(step===books[n].verse.length-1){finish();return}
 if(n===7){bursts.push({x:clamp(x,26,364),y:clamp(y,172,486),t:now,k:step});if(bursts.length>7)bursts.shift()}
 easeTo(step+1)
}
function point(e){const b=view.getBoundingClientRect();return {x:(e.clientX-b.left)*390/b.width,y:(e.clientY-b.top)*780/b.height}}
s.onpointerdown=e=>{
 if(e.target.closest('button,#months')||anim||drag||e.button>0)return;
 if(n>10)tapCue.hide();
 const xy=point(e);s.setPointerCapture(e.pointerId);drag={...xy,sx:xy.x,sy:xy.y,len:0,id:e.pointerId};
 if(n===5&&!step){rub(xy.x,xy.y);redraw()}
};
s.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId||anim)return;let {x,y}=point(e),dx=x-drag.sx,dy=y-drag.sy,ds=Math.hypot(x-drag.x,y-drag.y);drag.len+=ds;
 if(n===5&&!step)for(let i=0;i<=ds;i+=12)rub(mix(drag.x,x,i/max(1,ds)),mix(drag.y,y,i/max(1,ds)));
 drag.x=x;drag.y=y;
 let q=0;
 if(n===1&&step<2)q=clamp(-dy/260)*.84;
 if(n===2&&step<2)q=(step===0?dy:-dy)/151;
 if(n===3&&!step)q=clamp(dx/165)*.47;
 if(n===6&&step<2)q=(step===0?-dx:Math.hypot(dx,dy))/208;
 if(n===8&&!step)q=Math.hypot(dx,dy)/150;
 if(n===9&&step===3)q=clamp(-dy/175)*.10;
 if(n>10&&step<books[n].verse.length-1){q=clamp(drag.len/285)*.83;pos=step+q;cinema.scrub(q);return}
 if(n===10&&!step)q=clamp(drag.len/300)*.36;
 if(q>0||n===1&&step<2)pos=step+clamp(q,0,.985);redraw();
};
function release(e,stop){
 if(!drag||drag.id!==e.pointerId)return;
 let d=drag;drag=null;if(n>10)tapCue.reset();
 if(stop){if(pos!==step)easeTo(step);return}
 if(n===8&&step&&d.len>23){month(d.x>d.sx?-1:1);return}
 if(n===5&&step===0&&d.len>13&&d.len<92){redraw();return}
 if(n===8&&step){month(1);return}
 if(d.len<13||pos-step>.16||d.len>48||n===7||(n===9&&step===3)||(n===10&&step===2))act(d.x,d.y);
 else if(pos!==step)easeTo(step)
}
s.onpointerup=e=>release(e,false);s.onpointercancel=e=>release(e,true);
function monthUI(){
 const finalMonth=sheet===11;
 $('monthno').textContent=(sheet+1)+' / 12';
 $('prev').disabled=sheet===0;
 $('next').textContent=finalMonth?'새해 편지 읽기':'다음 달';
 $('next').setAttribute('aria-label',$('next').textContent);
 $('next').classList.toggle('openLetter',finalMonth);
 $('action').hidden=finalMonth;
 if(!finalMonth)$('action').textContent='편지 먼저 읽기';
}
function month(delta){
 if(ended||n!==8||step!==1||anim)return;
 if(sheet===11&&delta>0){finish();return}
 let after=clamp(sheet+delta,0,11);
 if(sheet===after)return;
 sheet=after;monthUI();redraw();
 if(!quiet)view.animate([{opacity:.73},{opacity:1}],{duration:330})
}
$('prev').onclick=()=>month(-1);$('next').onclick=()=>month(1);
$('action').onclick=()=>act([116,283,156,90,289][step],[308,402,259,421,295][step]);
function finish(listen=false){
 if(isPresent&&(!greetingPlayer||!ready||ended))return;
 if(!ready11(n)){const book=n;request11(n).then(()=>{if(book===n&&ready11(n))finish(listen);else if(book===n)note("그림을 불러오지 못했어요. 다시 열어 주세요.")});return}
 stopWatch();cinema.clear();ended=true;drag=null;anim=null;show(s,false);show($('finish'),true);$('date').innerHTML='2027 <i>✦</i> 01.01';
 let out=still(n,g,sign);const longCard9=out.height>2210;$('card').src=out.toDataURL('image/jpeg',.963);out.width=0;
 $('card').alt=letterWords(n,g,sign);$('finish').classList.toggle('scroll9',longCard9);$('finish').scrollTop=0;$('finish').classList.add('bloom');window.letterUsage?.read();
 if(greetingPlayer){greetingPlayer.go(listen===true);$('toggleGreeting')?.focus({preventScroll:true})}
 else if(document.activeElement===$('action'))$('save').focus({preventScroll:true})
}
$('again').onclick=()=>{ $('toast').classList.remove('show');start(n);if(isPresent)startMusic() };
$('save').onclick=()=>{let a=document.createElement('a');a.href=$('card').src;a.download='2027_'+books[n].title+'.jpg';document.body.appendChild(a);a.click();a.remove();note('저장이 안 되면 이미지를 길게 눌러 주세요.')};
function note(txt){let el=$('toast');el.textContent=txt;el.classList.add('show');clearTimeout(notifyTimer);notifyTimer=setTimeout(()=>el.classList.remove('show'),3600)}
const soundButton=$('audio');
let soundOn=true,playingRequest=0;
music.volume=.66;
function showSound(){
 soundButton.setAttribute('aria-pressed',String(soundOn));
 soundButton.setAttribute('aria-label',soundOn?'소리 끄기':'소리 켜기');
 soundButton.title=soundOn?(music.paused?'첫 터치에 음악이 시작됩니다 · 소리 끄기':'소리 끄기'):'소리 켜기';
}
function pauseSound(){
 greetingPlayer?.pause();
 playingRequest++;
 music.pause();watch.pause();bell.pause();watchOpt=false;watchAudible=false;
 if(watchActive){$('action').disabled=false;$('action').textContent='초침 소리와 함께 보기'}
 showSound()
}
function startMusic(manual=false){
 if(isPresent&&(!greetingPlayer||greetingPlayer.busy()))return;
 if(!soundOn||document.hidden||!music.paused)return;
 const key=++playingRequest;
 const pending=music.play();
 if(manual&&n===4&&!step&&!ended&&!dialog.open&&ready)listenAgain();
 if(pending)pending.catch(e=>{
  if(playingRequest!==key||!soundOn||document.hidden||e.name==='AbortError')return;
  if(e.name==='NotAllowedError'&&!manual){showSound();return}
  soundOn=false;pauseSound();
  note('음악을 재생할 수 없어요. 스피커 버튼을 다시 눌러 주세요.')
 })
}
music.onplay=music.onpause=showSound;
soundButton.onclick=()=>{
 soundOn=!soundOn;showSound();
 if(soundOn){if(!greetingPlayer?.resumeVoice())startMusic(true)}else pauseSound()
};
function unlockSound(e){
 if(isPresent&&e.target.closest?.('#toggleGreeting,#playGreeting'))return;
 if(!soundOn||!music.paused||e.target?.closest?.('#audio')||e.composedPath().includes(soundButton))return;
 if(e.type==='keydown'&&(e.repeat||e.altKey||e.ctrlKey||e.metaKey||!['Enter',' '].includes(e.key)))return;
 startMusic()
}
for(const event of ['pointerdown','pointerup','touchend','click','keydown']){
 document.addEventListener(event,unlockSound,{capture:true,passive:true})
}
document.addEventListener('visibilitychange',()=>document.hidden?pauseSound():startMusic());
window.addEventListener('pagehide',pauseSound);
window.addEventListener('pageshow',e=>{if(e.persisted)startMusic()});
showSound();startMusic();

function panel(title,html,key){
 panelMode=key;$('modalTitle').textContent=title;dialog.dataset.mode=key;if(watchActive)watch.pause();$('inner').innerHTML=html+'<div aria-live="polite" id="feedback"></div>';
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
function close(){if(panelMode==='sender'&&data.send==='1'){data.send='0';start(n)}dialog.close()}
$('close').onclick=close;dialog.onclick=e=>{if(e.target===dialog&&!(e.clientX>=dialog.getBoundingClientRect().left&&e.clientX<=dialog.getBoundingClientRect().right&&e.clientY>=dialog.getBoundingClientRect().top&&e.clientY<=dialog.getBoundingClientRect().bottom))close()};
function choose(){
 if(isPresent)return;
 panel('스물다섯 편의 새해 인사','<button id="direct" class="second">지금 연하장의 편지만 읽기</button><div class="tiles">'+books.slice(1).map((v,i)=>'<button data-idx="'+(i+1)+'"><img alt="" src="'+asset('tile'+(i+1)+'.jpg')+'">'+v.title+'</button>').join('')+'</div>','gallery');
 document.querySelectorAll('[data-idx]').forEach(el=>el.onclick=()=>{
 let num=+el.dataset.idx;close();start(num);
 if(location.protocol.startsWith('http')){const u=new URL(urlFor(g,num,sign));history.replaceState({},'',u.pathname+u.search+u.hash)}
 });
 $('direct').onclick=()=>{close();finish()}
}
$('album').onclick=$('more').onclick=choose;
async function copyText(txt){
 const host=$('inner'),feedback=$('feedback');host.querySelector('#manualCopy')?.remove();
 const ok=await cardShare.copy(txt,host);if(!feedback.isConnected)return;
 feedback.textContent=ok?'복사했습니다. 카카오톡 대화창에 붙여 넣어 주세요.':'선택한 내용을 길게 눌러 복사해 주세요.';
 if(!ok){const field=document.createElement('textarea');field.id='manualCopy';field.readOnly=true;field.rows=4;field.setAttribute('aria-label','직접 복사할 내용');field.value=txt;
  field.onclick=()=>cardShare.selectAll(field);feedback.before(field);cardShare.selectAll(field);field.scrollIntoView({block:'nearest'})}
}
function sharing(full=false){
 if(isPresent)return;
 const list=(l,ix,get)=>l.map((v,k)=>'<option value="'+k+'" '+(k===ix?'selected':'')+'>'+get(v,k)+'</option>').join('');
 const grp=groups.findIndex(a=>a.key===g.key);
 let html='<div class="fields">'+(full?'<label>받는 공동체<select id="audience">'+list(groups,grp,a=>a.name)+'</select></label><label>연하장<select id="choice">'+list(books.slice(1),n-1,b=>b.title)+'</select></label>':'')+
 '<label>받는 분 이름 <small>· 선택</small><input id="recipient" maxlength="18" placeholder="비워 두면 전체 인사로 보내요" autocomplete="off"></label>'+
 '<div id="senderFields" class="senderFields"></div></div>'+
 '<div id="thumb"><img alt="" id="cover"><span id="summary"></span></div>'+
 '<p class="info">이름과 직함은 링크에 포함됩니다. 보내는 분 이름을 비우면 서명이 생략됩니다.</p>'+
 '<textarea id="link" readonly rows="2" aria-label="공유 링크"></textarea>'+
 '<button class="primary" id="copyInvite">카톡 문구와 링크 함께 복사</button>'+
 '<button type="button" class="second" id="device">공유하기</button>'+
 '<button class="second" id="copyLink">링크만 복사</button>'+
 '<button class="second" id="apply">이 이름으로 미리보기</button>'+
 (location.protocol.startsWith('http')?'<a id="studioOpen" class="second" target="_blank" rel="noopener">연하장 만들기에서 열기 ↗</a>':'');
 panel(full?'연하장 보내기':'이 연하장 공유하기',html,full?'sender':'share');
 let who=groups[grp],num=n,from=shareSign,link='',r=recipient;
 const writer=senderFields.editor($('senderFields'),update);writer.reset(shareSign,titleHint);$('recipient').value=r;
 function update(){
 $('manualCopy')?.remove();
 const author=writer.read();from=author.signature;r=tidyName($('recipient').value,18);link=makeLink(who,num,from,r,author.length);$('link').value=link;
 let greeting=recipientLine(r,who);
 $('summary').textContent=greeting+'\n'+books[num].title+(from?'\n'+from:'');$('cover').src=asset('tile'+num+'.jpg');$('feedback').textContent='';
 if($('studioOpen'))$('studioOpen').href=studioLink(link,who,num)
 }
 if(full){
 $('audience').onchange=()=>{who=groups[+$('audience').value];num=who.first;$('choice').value=num-1;update()};
 $('choice').onchange=()=>{num=+$('choice').value+1;update()};
 }
 $('copyInvite').onclick=()=>copyText(messageFor(who,num,r,from,link));
 $('recipient').oninput=update;$('link').onclick=e=>e.target.select();$('copyLink').onclick=()=>copyText(link);
 cardShare.bindTalk($('device'));
 $('device').onclick=()=>cardShare.open({
  creating:true,
  cover:shareCover(who,num),greeting:messageFor(who,num,r,'','').trim(),
  title:books[num].title,text:recipientLine(r,who)+' 새해 복 많이 받으세요.'+(from?'\n'+from:''),url:link,
  invite:messageFor(who,num,r,from,link),image:$('cover').src,recipient:recipientLine(r,who),signature:from
 });
 $('apply').onclick=()=>{
 let end=ended;titleHint=writer.read().length;close();recipient=r;g=address(who,r);sign=shareSign=from;start(num);if(end)finish();
 if(location.protocol.startsWith('http'))history.replaceState({},'',new URL(link).pathname+new URL(link).search+new URL(link).hash)
 };update()
}


// After closing, only forward the unchanged card. Never gate the viewer itself.
function forwardCard(){
 if(isPresent)return;
 const link=location.href;
 const html='<div id="thumb"><img alt="" id="cover"><span id="summary"></span></div>'+
 '<p class="info">연하장 만들기가 마감되었습니다. 이 편지의 이름과 내용을 그대로 전달할 수 있어요.</p>'+
 '<textarea id="link" readonly rows="2" aria-label="공유 링크"></textarea>'+
 '<button class="primary" id="copyInvite">카톡 문구와 링크 함께 복사</button>'+
 '<button type="button" class="second" id="device">공유하기</button>'+
 '<button class="second" id="copyLink">링크만 복사</button>';
 panel('이 연하장 공유하기',html,'forward');
 $('cover').src=asset('tile'+n+'.jpg');$('summary').textContent=g.name+'\n'+books[n].title+(sign?'\n'+sign:'');
 $('link').value=link;$('link').onclick=e=>e.target.select();
 const invite=messageFor(g,n,recipient,sign,link);
 $('copyInvite').onclick=()=>copyText(invite);
 $('copyLink').onclick=()=>copyText(link);
 cardShare.bindTalk($('device'));
 $('device').onclick=()=>cardShare.open({
  cover:shareCover(g,n),greeting:messageFor(g,n,recipient,'','').trim(),
  title:books[n].title,text:g.name+' 새해 복 많이 받으세요.'+(sign?'\n'+sign:''),url:link,
  invite,image:$('cover').src,recipient:g.name,signature:sign
 })
}
window.addEventListener('creationended',()=>{
 if(dialog.open&&panelMode==='share'){
  $('shareChoices')?.close();forwardCard()
 }
});
$('share').onclick=async()=>{
 if(isPresent)return;
 if(location.protocol==='file:'){sharing(false);return}
 if(typeof creationWindow==='undefined'){forwardCard();return}
 if(dialog.open)return;
 const allowed=await creationWindow.start();
 if(!dialog.open){if(allowed)sharing(false);else forwardCard()}
};
document.addEventListener('keydown',e=>{if(dialog.open||e.target.closest('button,input,textarea,select'))return;if((e.key==='Enter'||e.key===' ')&&!ended){e.preventDefault();if(n===8&&step===1)month(1);else act()}if(n===8&&step&&!ended&&['ArrowLeft','ArrowRight'].includes(e.key))month(e.key==='ArrowLeft'?-1:1)});
const loading={}; function getArt(name){if(loading[name])return loading[name];let img=new Image();images[name]=img;img.src=asset(name+'.webp');return loading[name]=img.decode().catch(()=>{delete loading[name]})}
function request11(k){return Promise.all(art11(k).map(getArt))}
window.loadAllArt=()=>Promise.all(books.slice(1).map((b,j)=>request11(j+1)));
function fonts(){return Promise.all(['500 20px Serif','600 22px Serif','400 26px Ink','500 60px Numeral','600 72px Numeral'].map(f=>document.fonts.load(f).catch(()=>{})))}
async function setup(){
 if(isPresent){
  let post;
  try{
   post=await import(new URL('parcel.js?v=31',document.baseURI).href);
   const item=await post.receipt();
   recipient=item.person;g=address(item.team,recipient);sign=shareSign=item.signature;titleHint=item.params.get('tlen');
   greetingPlayer=post.attach(item,{
    direct:()=>{if(ready&&!dialog.open&&!ended)finish(true)},
    unmute:()=>{soundOn=true;showSound()},audible:()=>soundOn,notice:note,
    duck:()=>{++playingRequest;music.pause();bell.pause();watch.pause()},
    resume:()=>{if(soundOn&&!document.hidden)startMusic()}
   });
   stage.hidden=false
  }catch(err){
   if(post)post.failure(opening,err);
   else{
    opening.textContent='인사를 불러오지 못했습니다. 연결을 확인해 주세요.';
    const retry=document.createElement('button');retry.textContent='다시 열기';retry.onclick=()=>location.reload();opening.append(retry)
   }
   return
  }
 }

 if(data.send==='1'){g=address(groups[0],'');n=11}
 const main=books[n].image;
 const art=main?request11(n):Promise.resolve();start(n);setSize();new ResizeObserver(setSize).observe(stage);requestAnimationFrame(tick);
 await Promise.all([fonts(),art,getArt('floral')]);cache.fw=cache.vigilPlate=cache.fortunePlate=null;fit9();redraw();ready=true;tapCue.reset();window.cardReady=true;window.letterUsage?.start(0);if(isPresent){stage.inert=false;opening?.remove()}if(n===4)watchStartUI(soundOn&&!music.paused);
 if(data.send==='1')sharing(true);

}
setup();
