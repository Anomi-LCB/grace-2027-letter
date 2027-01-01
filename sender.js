// A shared sender editor for the gallery, the card's share panel and the offline edition.
// Recipient links retain the complete, printable signature in the existing "from" parameter.
const senderFields=(()=>{
 const roles=['목사','전도사','장로','권사','집사','안수집사','교사','선교사','사모','성도','간사','강도사','담임목사','부목사'];
 const endings=/\s+(올림|드림|보냄|씀)$/u;
 const space=(a,b)=>b?a+' '+b:a;
 const cleanTitle=value=>tidyName(value,10).replace(/(?:^|\s+)(올림|드림|보냄|씀)$/u,'');
 function splitName(value,length){
  const raw=tidyName(value,32);
  const end=raw.match(endings)?.[1]||'';
  const body=raw.replace(endings,'').trim();
  let title='',name=body;
  if(length!=null&&/^(?:[0-9]|10)$/.test(String(length))){
   const size=Number(length),chars=Array.from(body);
   if(size>0&&chars.length>size+1&&chars.at(-size-1)===' '){
    name=chars.slice(0,-size-1).join('');title=chars.slice(-size).join('')
   }
  }else{
   const matched=roles.find(r=>body.endsWith(' '+r));
   if(matched){title=matched;name=body.slice(0,-1-matched.length)}
  }
  return {raw,name,title,end}
 }
 function editor(target,onChange){
  target.innerHTML='<label>보내는 분 이름<input type="text" id="senderName" maxlength="18" autocomplete="off"></label>'+
   '<label>직함<select id="senderTitle" aria-label="보내는 분 직함" autocomplete="off"><option value="" hidden></option><option value="none">직함 없음</option>'+
   roles.map(r=>'<option>'+r+'</option>').join('')+'<option value="custom">직접 입력</option></select></label>'+
   '<label class="customTitleField" hidden>직함 직접 입력<input id="customTitle" maxlength="10" placeholder="예) 찬양대 지휘자" autocomplete="off"></label>';
  const name=target.querySelector('#senderName'),choice=target.querySelector('#senderTitle'),custom=target.querySelector('#customTitle');
  let inherited=null;
  function reveal(){custom.parentElement.hidden=choice.value!=='custom';custom.disabled=custom.parentElement.hidden}
  function setTitle(s){
   choice.value=!s||roles.includes(s)?s:'custom';
   custom.value=choice.value==='custom'?s:'';
   reveal()
  }
  function reset(value,length){
   const a=splitName(value,length);
   name.value=a.name;setTitle(a.title);
   inherited={signature:a.raw,length:/^(?:[0-9]|10)$/.test(String(length))?Number(length):null}
  }
  function read(){
   if(inherited)return inherited;
   const entered=tidyName(name.value,18);
   if(!entered)return {signature:'',length:null};
   const role=choice.value==='custom'?cleanTitle(custom.value):choice.value==='none'?'':choice.value;
   const parts=splitName(entered);
   const bare=role&&parts.name.endsWith(' '+role)?parts.name.slice(0,-1-role.length):parts.name;
   const signature=space(space(bare,role),parts.end||'올림');
   // A length hint disambiguates multi-word custom titles and names ending in a title.
   const length=role&&!roles.includes(role)?Array.from(role).length:!role&&splitName(signature).title?0:null;
   return {signature:tidyName(signature,32),length}
  }
  function change(){inherited=null;onChange()}
  name.addEventListener('input',e=>{
   if(e.isComposing)return;
   const typed=splitName(name.value);
   if(typed.title)setTitle(typed.title);
   else if(typed.end)setTitle('');
   change()
  });
  name.addEventListener('compositionend',()=>name.dispatchEvent(new Event('input')));
  name.addEventListener('blur',()=>{
   if(inherited)return;
   const typed=splitName(name.value);
   if(typed.title&&!typed.end&&typed.title===choice.value)name.value=typed.name
  });
  choice.addEventListener('change',()=>{reveal();change();if(!custom.disabled)custom.focus()});
  custom.addEventListener('input',change);
  return {reset,read}
 }
 return {editor}
})();

// This clock gates only online composition. Viewing, downloading and replaying a
// card never depend on a clock request or the availability of the editor.
const creationWindow=(()=>{
 const end=Date.parse('2027-01-02T00:00:00+09:00');
 const online=location.protocol==='https:'||location.protocol==='http:';
 let pending,locked=false,timer=0,wall=0,steady=0,anchor=0;
 function now(){
  // Ignore a correction of a previously slow device clock. A suspended phone
  // can advance its wall clock while performance.now() stands still.
  const local=Date.now(),elapsed=performance.now()-steady;
  return Math.max(anchor+elapsed,Math.min(local,anchor+(local-wall)))
 }
 function closed(){
  if(!online)return false;
  if(!locked&&anchor&&now()>=end){
   locked=true;clearTimeout(timer);
   window.dispatchEvent(new Event('creationended'))
  }
  return locked
 }
 function arm(){
  clearTimeout(timer);
  if(!closed())timer=setTimeout(arm,Math.max(1,Math.min(end-now(),2147483647)))
 }
 async function calibrate(){
  // The same-origin edge sets Date at delivery. Do not add Age or send the
  // recipient URL to any time service. Fall back to the device if offline.
  let server=NaN;
  const controller=new AbortController(),cancel=setTimeout(()=>controller.abort(),2400);
  const started=performance.now();
  try{
   const response=await fetch(new URL('seal.svg',document.baseURI),{
    method:'HEAD',cache:'no-store',referrerPolicy:'no-referrer',credentials:'omit',signal:controller.signal
   });
   if(response.ok)server=Date.parse(response.headers.get('date')||'')
  }catch{}finally{clearTimeout(cancel)}
  if(locked||anchor&&!Number.isFinite(server))return;
  steady=performance.now();wall=Date.now();
  const remote=server+Math.min(1000,(steady-started)/2)+500;
  anchor=Number.isFinite(server)&&(server>=end||Math.abs(remote-wall)>1500)?remote:wall;
 }
 async function init(){
  await calibrate();
  let syncing=false;
  function wake(){
   arm();
   if(locked||syncing||document.hidden)return;
   const drift=(Date.now()-wall)-(performance.now()-steady);
   if(Math.abs(drift)<1500)return;
   syncing=true;
   calibrate().then(arm).finally(()=>{syncing=false})
  }
  for(const event of ['pageshow','focus'])window.addEventListener(event,wake);
  for(const event of ['visibilitychange','resume'])document.addEventListener(event,wake);
  // A browser can suspend timers in a background tab. Catch the very first
  // action after the deadline even if the timeout has not run yet.
  function check(e){
   if(!locked&&e.target.closest?.('#studioRoot,#panel[data-mode="share"],#shareChoices')&&closed()){
    e.preventDefault();e.stopImmediatePropagation()
   }
  }
  for(const event of ['pointerdown','keydown','beforeinput','click','submit','contextmenu']){
   document.addEventListener(event,check,true)
  }
  arm()
 }
 async function start(){
  if(!online)return true;
  if(!pending)pending=init();
  await pending;return !closed()
 }
 return {start,closed}
})();
