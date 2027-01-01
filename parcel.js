// A recipient link has a fresh random secret. Only its digest is used as a
// storage address. All text and audio belong to one signed, sealed snapshot.
const dispatchBase='https://winter-letters-delivery.anomi-7.chatgpt.site/deliver/';
const verificationJwk={"kty":"EC","crv":"P-256","x":"sx3R3ysz2MR7Q_9y7-aNjhwrkAcwSu5x1sP6RVqat4U","y":"4BEPtxd-5DPCV6wXQfG9HlJszIUvwiTt4NbKG0Sqhew"};
const ecConfig={name:'ECDSA',namedCurve:'P-256'};
const signatureConfig={name:'ECDSA',hash:'SHA-256'};
const proofCode=0x474c3239,voidCode=0x47523239,limit29=12000000;
const toToken=data=>btoa(String.fromCharCode(...data)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
function readToken(s){
 if(typeof s!=='string'||!/^[A-Za-z0-9_-]{43}$/.test(s))throw Error('format');
 const bytes=Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')+'='),c=>c.charCodeAt(0));
 if(bytes.length!==32||toToken(bytes)!==s)throw Error('format');
 return bytes
}
const digestKey=async bytes=>new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
const verifyHeader=async packet=>{
 if(packet.length<24000||packet.length>limit29)throw Error('format');
 if(new DataView(packet.buffer,packet.byteOffset,packet.length).getUint32(64)!==proofCode)throw Error('format');
 const publicKey=await crypto.subtle.importKey('jwk',verificationJwk,ecConfig,false,['verify']);
 if(!await crypto.subtle.verify(signatureConfig,publicKey,packet.subarray(0,64),packet.subarray(64)))throw Error('issuer')
};
async function deliver(path,packet,signal){
 if(!/^(?:time|issue|withdraw|[A-Za-z0-9_-]{43})$/.test(path))throw Error('format');
 const controller=new AbortController(),time=setTimeout(()=>controller.abort(),80000);
 const cancel=()=>controller.abort();
 signal?.addEventListener('abort',cancel,{once:true});
 try{
  if(signal?.aborted)throw Error('cancel');
  const opts={method:packet?'POST':'GET',credentials:'omit',mode:'cors',redirect:'error',referrerPolicy:'no-referrer',cache:'no-store',signal:controller.signal};
  if(packet){opts.headers={'Content-Type':'application/octet-stream'};opts.body=packet}
  const result=await fetch(dispatchBase+path,opts);
  if(result.status===404)throw Error('missing');
  if(result.status===410)throw Error('closed');
  if(!result.ok)throw Error('service');
  if(path.length===43){
   const bytes=new Uint8Array(await result.arrayBuffer());
   return bytes
  }
  return await result.json()
 }finally{clearTimeout(time);signal?.removeEventListener('abort',cancel)}
}
function checkWave(v){
 if(!v||v.length<24000||v.length>11800000||v.length%2)throw Error('recording');
 const data=new DataView(v.buffer,v.byteOffset,v.byteLength);
 if(data.getUint32(0)!==0x52494646||data.getUint32(8)!==0x57415645||
    data.getUint16(20,true)!==1||data.getUint16(22,true)!==1||
    data.getUint32(24,true)!==24000||data.getUint16(34,true)!==16||
    data.getUint32(36)!==0x64617461||data.getUint32(40,true)!==v.length-44)throw Error('recording');
}
async function openLetter(token,signal){
 const raw=readToken(token);
 const id=await digestKey(raw),source=await deliver(toToken(id),null,signal);
 await verifyHeader(source);
 if(!id.every((v,i)=>source[76+i]===v))throw Error('binding');
 const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);raw.fill(0);
 const clear=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:source.subarray(108,120),additionalData:source.subarray(64,108)},key,source.subarray(120)));
 try{
  const size=new DataView(clear.buffer).getUint32(0);
  if(size<20||size>24576||size>=clear.length-4)throw Error('format');
  const data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(clear.subarray(4,4+size)));
  const pcm=clear.subarray(4+size);
  checkWave(pcm);
  if(data?.version!==1||!Number.isInteger(data.group)||data.group<0||data.group>3||
    !Number.isInteger(data.design)||data.design<1||data.design>25||
    !['closing','reading'].includes(data.kind)||typeof data.link!=='string'||data.link.length>9000||
    typeof data.greeting!=='string'||data.greeting.length>470)throw Error('format');
  return {data,record:new Blob([pcm],{type:'audio/wav'}),seconds:(pcm.byteLength-44)/48000}
 }finally{clear.fill(0)}
}

// The audio never becomes part of editable changes, recovery or public URLs.
export async function receipt(sender=false){
 const query=new URLSearchParams(location.search);
 if(!sender && (query.get('gift')!=='1'||query.getAll('gift').length!==1))throw Error('binding');
 for(const key of ['card','group','to','from','tlen','voice','recipient','text','body','title','e','z'])if(query.has(key))throw Error('binding');
 const match=/^#n=([A-Za-z0-9_-]{43})$/.exec(location.hash);
 if(!match)throw Error('format');
 const token=match[1],old=location.href;
 const {data,record,seconds}=await openLetter(token);
 if(old!==location.href)throw Error('binding');
 const i=data.design,j=data.group,team=groups[j];
 const basePath=new URL(BASE+routeCard(team,i));
 if(!sender&&(Number(document.body.dataset.g)!==j||Number(document.body.dataset.n)!==i||
    ![basePath.pathname,basePath.pathname+'index.html'].includes(location.pathname)))throw Error('binding');
 const u=new URL(data.link);
 if(u.origin!==basePath.origin||u.pathname!==basePath.pathname||u.username||u.password)throw Error('format');
 const {params,diff}=parseLetterLink(u,i);
 const person=tidyName(params.get('to'),18),signature=tidyName(params.get('from'),32);
 if(!signature||!params.has('from'))throw Error('binding');
 rewrite9(i,diff);
 if(makeLink(team,i,signature,person)!==data.link)throw Error('binding');
 return {params,team,i,j,person,signature,kind:data.kind,personal:data.narration===31,record,seconds,greeting:data.greeting,
         link:basePath.href+'?gift=1#n='+token}
}
export function failure(el,e){
 const absent=['missing','format','binding','issuer','recording'].includes(e?.message);
 el.replaceChildren();el.setAttribute('role','alert');
 const title=document.createElement('strong'),note=document.createElement('p'),again=document.createElement('button');
 title.textContent=absent?'편지를 열 수 없습니다':'연결을 확인해 주세요';
 note.textContent=absent?'카카오톡에서 원래 링크를 다시 눌러 주세요. 보낸 분이 편지를 닫은 경우에는 다시 열 수 없습니다.':'음성 인사를 아직 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.';
 again.textContent='다시 열기';again.onclick=()=>location.reload();el.append(title,note,again)
}
const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
export function attach(letter,callbacks){
 const by=id=>document.getElementById(id);
 const stage=by('stage'),finish=by('finish'),bar=finish.querySelector('.endbar'),album=by('album');
 const audio=new Audio(),track=URL.createObjectURL(letter.record);
 audio.preload='auto';audio.setAttribute('playsinline','');audio.disableRemotePlayback=true;audio.src=track;
 const icon='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 10v4m4-9v14m5-17v20m5-16v12m4-8v4" stroke-width="2.2"/></svg>';
 stage.classList.add('withNote');
 by('share').hidden=true;by('share').onclick=null;by('more').hidden=true;by('more').onclick=null;
 const topButton=document.createElement('button');topButton.id='playGreeting';topButton.type='button';
 topButton.innerHTML=icon+'<span>목소리 듣기</span>';topButton.setAttribute('aria-label','편지 열고 목소리 듣기');
 if(letter.personal){topButton.querySelector('span').textContent='편지 듣기';topButton.setAttribute('aria-label','편지를 열고 전체 낭독 듣기')}
 album.replaceWith(topButton);
 const el=document.createElement('div');el.id='spoken';el.innerHTML='<button type="button" id="toggleGreeting"><span class="roundPlay" aria-hidden="true"></span><span class="spokenLabel"></span><span class="voiceWave" aria-hidden="true"></span><span class="spokenTime"></span></button><div class="endActions"></div>';
 bar.before(el);el.querySelector('.endActions').append(bar);
 if(letter.personal){
  const note=document.createElement('small');note.className='synthesisNote';
  note.textContent='이창범 목사의 목소리로 만든 합성 낭독입니다.';
  el.querySelector('.endActions').before(note)
 }
 const paper=by('card'),view=document.createElement('div'),resize=document.createElement('button');
 view.id='noteSheet';paper.before(view);view.append(paper);
 resize.id='zoomNote';resize.type='button';resize.setAttribute('aria-controls','noteSheet');bar.insertBefore(resize,by('save'));
 function zoom(wide){
  view.classList.toggle('expanded',wide);resize.setAttribute('aria-pressed',String(wide));
  resize.textContent=wide?'전체 보기':'크게 보기';view.scrollTop=0;
  if(wide){view.tabIndex=0;view.setAttribute('aria-label','편지 확대 보기. 위아래로 밀어 읽으세요.')}
  else{view.removeAttribute('tabindex');view.removeAttribute('aria-label')}
 }
 resize.onclick=paper.onclick=()=>zoom(!view.classList.contains('expanded'));
 const btn=by('toggleGreeting'),label=btn.querySelector('.spokenLabel'),clock=btn.querySelector('.spokenTime');
 const wave=btn.querySelector('.voiceWave');
 for(let i=0;i<21;i++){const item=document.createElement('i');item.style.height=(4+Math.abs(Math.sin(i*3.79)+.78*Math.cos(i*1.43))*10)+'px';wave.append(item)}
 const duration=Math.max(letter.seconds,1);
 let engaged=false,visible=false,serial=0,waiting=false;
 const durationText=stamp(duration),startLabel=letter.kind==='reading'?'편지 낭독 듣기':'목소리 듣기';
 function sync(){
  const running=!audio.paused&&!audio.ended;
  btn.setAttribute('aria-pressed',String(running));
  const txt=running?'잠시 멈추기':waiting?'다시 눌러 듣기':audio.ended?'다시 듣기':audio.currentTime>.02?'이어서 듣기':startLabel;
  label.textContent=txt;btn.setAttribute('aria-label',txt);clock.textContent=running?stamp(Math.max(0,duration-audio.currentTime)):durationText;
  const fraction=audio.currentTime/duration;
  Array.from(wave.children).forEach((b,i)=>b.classList.toggle('heard',i/21<=fraction))
 }
 function pause(){++serial;audio.pause();sync()}
 function reset(){
  pause();visible=engaged=waiting=false;audio.currentTime=0;
  topButton.hidden=false;stage.classList.remove('readingNote');sync()
 }
 function play(explicit){
  if(!visible||document.hidden)return;
  if(explicit)callbacks.unmute();
  if(!callbacks.audible())return;
  const id=++serial;
  engaged=true;waiting=false;callbacks.duck();
  if(audio.ended)audio.currentTime=0;
  const result=audio.play();sync();
  result?.catch(()=>{if(id!==serial||!visible)return;engaged=false;waiting=true;sync();callbacks.notice('‘다시 눌러 듣기’를 누르면 인사가 재생됩니다.')})
 }
 const go=explicit=>{
  if(visible)return;
  visible=true;topButton.hidden=true;stage.classList.add('readingNote');
  finish.classList.remove('scroll9');zoom(paper.getAttribute('alt').length>285);
  if(explicit)callbacks.unmute();
  sync();play(false)
 };
 topButton.onclick=()=>callbacks.direct();
 btn.onclick=()=>audio.paused||audio.ended?play(true):pause();
 audio.onplay=audio.onpause=audio.ontimeupdate=sync;
 audio.onplaying=()=>window.letterUsage?.heard();
 audio.onended=()=>{sync();engaged=false;callbacks.resume()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 window.addEventListener('pagehide',e=>{pause();if(!e.persisted)URL.revokeObjectURL(track)});
 sync();
 return {go,reset,pause,busy:()=>engaged,resumeVoice(){if(!visible||audio.ended)return false;play(false);return true},get visible(){return visible}};
}
