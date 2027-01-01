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
import {receipt,failure} from '../parcel.js?v=31';
const get=id=>document.getElementById(id);
window.addEventListener('hashchange',()=>location.reload());
async function present(){
 let letter;
 try{letter=await receipt(true)}
 catch(e){failure(get('loading'),e);return}
 const {team,i,person,signature,kind,record,greeting,link}=letter;
 const recipient=recipientLine(person,team),title=books[i].title,cover=shareCover(team,i);
 get('picture').src=cover;get('picture').alt=title+' · 카카오톡 미리보기';
 get('from').textContent=signature;get('person').textContent=recipient;
 const src=URL.createObjectURL(record),track=new Audio(src),listen=get('hear');
 track.setAttribute('playsinline','');track.preload='auto';
 const update=()=>{
  const running=!track.paused&&!track.ended;listen.setAttribute('aria-pressed',String(running));
  get('trackWord').textContent=running?'잠시 멈춤':kind==='reading'?'낭독 듣기':'인사 듣기'
 };
 track.onpause=track.onended=track.onplay=update;update();
 const note=text=>{get('confirm').hidden=false;get('confirm').textContent=text};
 listen.onclick=()=>{
  if(!track.paused){track.pause();return}
  if(track.ended)track.currentTime=0;
  track.play().catch(()=>note('재생을 다시 눌러 주세요.'))
 };
 const invite=greeting+'\n\n'+link+'\n\n'+signature;
 get('see').href=link;get('see').onclick=()=>track.pause();
 get('copyLink').onclick=async()=>{
  track.pause();get('manual').hidden=true;
  if(await cardShare.copy(link,document.body))note('음성이 담긴 편지 링크를 복사했습니다.');
  else{const a=get('manual');a.value=link;a.hidden=false;cardShare.selectAll(a);note('선택된 주소를 길게 눌러 복사해 주세요.')}
 };
 const share=get('device');
 get('loading').hidden=true;get('done').hidden=false;window.letterUsage?.start(3);
 cardShare.bindTalk(share);
 share.onclick=()=>{
  track.pause();
  cardShare.open({cover,recipient,signature,title,greeting,url:link,invite,text:greeting+'\n\n'+signature,image:'tile'+i+'.jpg?v=14'})
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden)track.pause()});
 window.addEventListener('pagehide',e=>{track.pause();if(!e.persisted)URL.revokeObjectURL(src)});
}
present();
