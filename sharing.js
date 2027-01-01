// The system share menu needs a user gesture. Keep a local alternative for in-app browsers.
const cardShare=(()=>{
 let loadingQR;
 function encoder(){
  if(typeof window.qrcode==='function')return Promise.resolve(window.qrcode);
  if(!loadingQR)loadingQR=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=new URL('qr.js?v=18',document.baseURI).href;
   script.onload=()=>resolve(window.qrcode);
   script.onerror=()=>{loadingQR=null;script.remove();reject(new Error('QR unavailable'))};
   document.head.append(script)
  });
  return loadingQR
 }
 async function drawCode(canvas,url){
  const make=await encoder(),code=make(0,url.length>1250?'L':'M');
  code.addData(url,'Byte');code.make();
  const n=code.getModuleCount(),scale=Math.max(4,Math.floor(900/(n+8)));
  canvas.width=canvas.height=(n+8)*scale;
  const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='#112c27';
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   if(code.isDark(y,x))ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale)
  }
 }
 function selectAll(el){
  el.focus({preventScroll:true});el.select();el.setSelectionRange(0,el.value.length)
 }
 async function copy(text,host){
  try{await navigator.clipboard.writeText(text);return true}catch{}
  // When another dialog is open the rest of the document is inert.
  const field=document.createElement('textarea'),prev=document.activeElement;
  field.readOnly=true;field.value=text;field.tabIndex=-1;
  Object.assign(field.style,{position:'fixed',inset:'0 auto auto 0',width:'1px',height:'1px',opacity:'0',pointerEvents:'none'});
  host.append(field);
  try{selectAll(field);return !!document.execCommand('copy')}catch{return false}
  finally{field.remove();if(prev&&prev.isConnected)prev.focus({preventScroll:true})}
 }
 function alternatives({title,url,invite,image,recipient,signature,creating}){
  if(creating&&creationWindow.closed())return;
  const d=document.createElement('dialog');
  d.id='shareChoices';d.setAttribute('aria-labelledby','shareHeading');
  d.innerHTML='<div class="shareTop"><h2 id="shareHeading">연하장 공유</h2><button type="button" aria-label="공유 창 닫기" id="shareExit">×</button></div>'+
   '<div class="shareCard"><img alt=""><div><small></small><strong></strong><span></span></div></div>'+
   '<p class="shareHelp">이 화면에서는 휴대폰 공유 메뉴가 열리지 않아요. 문구와 링크를 복사해 카카오톡 대화창에 붙여 넣어 주세요.</p>'+
   '<button type="button" id="shareInvite">카톡 문구와 링크 복사</button>'+
   '<div class="shareOptions"><button type="button" id="shareLink">링크만 복사</button><button type="button" id="shareQR" aria-controls="shareCode" aria-expanded="false">QR 코드 보기</button></div>'+
   '<div id="shareResult" role="status" aria-live="polite"></div>'+
   '<textarea aria-label="직접 복사할 내용" id="shareManual" rows="5" readonly hidden></textarea>'+
   '<div id="shareCode" hidden><canvas role="img" aria-label="이 연하장을 여는 QR 코드"></canvas><p>다른 휴대폰의 카메라로 비추면<br>이 편지를 바로 열 수 있어요.</p></div>';
  const find=sel=>d.querySelector(sel),btn=find('#shareQR'),result=find('#shareResult'),manual=find('#shareManual'),code=find('#shareCode');
  find('img').src=image;find('small').textContent=recipient;find('strong').textContent=title;find('span').textContent=signature;
  let job=0;
  function reset(){
   job++;result.textContent='';manual.hidden=true;manual.value='';code.hidden=true;
   btn.setAttribute('aria-expanded','false');btn.textContent='QR 코드 보기'
  }
  async function write(value,what){
   reset();const id=job,ok=await copy(value,d);
   if(id!==job||!d.open)return;
   if(ok)result.textContent=what+' 복사했어요. 카카오톡에 붙여 넣어 주세요.';
   else{
    result.textContent='아래 글을 길게 눌러 복사해 주세요.';
    manual.value=value;manual.hidden=false;selectAll(manual);manual.scrollIntoView({block:'nearest'})
   }
  }
  manual.onclick=()=>selectAll(manual);
  find('#shareInvite').onclick=()=>write(invite,'문구와 링크를');
  find('#shareLink').onclick=()=>write(url,'링크를');
  btn.hidden=url.length>2300;
  btn.onclick=async()=>{
   const wasOpen=!code.hidden;reset();if(wasOpen)return;
   const id=job;result.textContent='QR 코드를 준비하고 있어요.';
   try{
    await drawCode(find('canvas'),url);if(id!==job||!d.open)return;
    result.textContent='';code.hidden=false;btn.setAttribute('aria-expanded','true');btn.textContent='QR 코드 닫기';
    code.scrollIntoView({block:'nearest'})
   }catch{if(id===job)result.textContent='QR 코드를 만들 수 없어요. 링크를 복사해 주세요.'}
  };
  find('#shareExit').onclick=()=>d.close();
  d.onclick=e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()};
  d.onclose=()=>{job++;d.remove()};
  document.body.append(d);d.showModal()
 }
 // Only the web platform's PUBLIC JavaScript key belongs here.
 // The registered site and the allowed product links must both use the Pages origin.
 const javascriptKey='9c4b40b2d44ab8208dd6484d3e48ecc9';
 const kakaoEnabled=!!javascriptKey&&location.origin===new URL(BASE).origin&&location.pathname.startsWith(new URL(BASE).pathname);
 let sdkStatus='idle',pending;
 function loadTalk(){
  if(!kakaoEnabled||sdkStatus==='ready'||sdkStatus==='loading')return;
  sdkStatus='loading';
  const script=document.createElement('script');
  script.src='https://t1.kakaocdn.net/kakao_js_sdk/2.8.5/kakao.min.js';
  script.integrity='sha384-v6JKY3z4FUkWq21oZDHZe74YvuPk/WUrVLrDHTBojHXClOSa3iXy7sCXPY1jkFbj';
  script.crossOrigin='anonymous';script.referrerPolicy='strict-origin-when-cross-origin';script.async=true;
  const fail=()=>{sdkStatus='unavailable';script.remove();updateButtons()};
  script.onerror=fail;
  script.onload=()=>{
   try{
    const api=window.Kakao;
    if(!api.isInitialized())api.init(javascriptKey);
    if(!api.isInitialized()||typeof api.Share?.sendCustom!=='function')throw Error('Sharing unavailable');
    sdkStatus='ready';updateButtons()
   }catch{fail()}
  };
  document.head.append(script)
 }
 function updateButtons(){
  clearTimeout(pending);
  const button=document.getElementById('device');
  if(!button||!button.classList.contains('talkShare'))return;
  const busy=sdkStatus==='loading';
  button.disabled=busy;button.setAttribute('aria-busy',String(busy));
  button.textContent=busy?'카카오톡 연결 중…':'카카오톡 공유하기';
  if(busy)pending=setTimeout(()=>{
   if(button.isConnected&&sdkStatus==='loading'){
    button.disabled=false;button.setAttribute('aria-busy','false');button.textContent='카카오톡 공유하기'
   }
  },4000)
 }
 function bindTalk(button){
  if(!kakaoEnabled)return;
  button.classList.add('talkShare');
  const container=button.closest('#buttons'),copyButton=document.getElementById('copyInvite');
  if(container){
   const row=button.parentElement;
   container.classList.add('hasTalk');
   button.classList.add('mainbtn');container.prepend(button);
   copyButton.classList.remove('mainbtn');copyButton.textContent='문구와 링크 복사';row.prepend(copyButton);
   const help=document.querySelector('#guide li:last-child');
   if(help)help.textContent='‘카카오톡 공유하기’를 누른 뒤 카카오톡에서 친구나 채팅방을 선택해 전송하세요. 직접 붙여 넣으려면 ‘문구와 링크 복사’를 이용하세요.'
  }else if(copyButton){
   copyButton.before(button);copyButton.classList.replace('primary','second')
  }
  loadTalk();updateButtons()
 }
 // The stock feed expands a target URL up to 15 times in the mobile SDK.
 // In template 140643, the image, text and button inherit one common link.
 // Keep its path relative to the registered Pages project, on both platforms.
 function sendToTalk(data){
  const {url,recipient,signature,cover,greeting,title}=data;
  const image=new URL(cover,BASE).href;
  if(!url.startsWith(BASE)||!image.startsWith(BASE+'og/'))throw Error('Invalid letter');
  const line=greeting.startsWith(recipient+'\n')?greeting.slice(recipient.length+1):greeting;
  const args={path:url.slice(BASE.length),cover:image,title:recipient+(signature?' · '+signature:''),note:line.trim()||title};
  // The mobile SDK navigates away on an oversize response. Keep a margin
  // for its metadata, and leave the entire draft available on this page.
  const estimate=4*url.length+2*JSON.stringify([args.title,args.note]).length+2200;
  if(estimate>9650||encodeURIComponent(JSON.stringify(args)).length>7140){
   alternatives(data);
   const hint=document.querySelector('#shareChoices .shareHelp');
   if(hint)hint.textContent='글이 길어 카카오톡 공유 한도를 넘을 수 있어요. 아래에서 문구와 링크를 복사해 대화창에 붙여 넣으면 수정한 편지를 그대로 보낼 수 있어요.';
   return
  }
  // Keep this synchronous so the user's tap can still open the app or a popup.
  return window.Kakao.Share.sendCustom({templateId:140643,templateArgs:args})
 }
 function talkProblem(data){
  if(document.querySelector('#shareChoices[open]'))return;
  alternatives(data);
  const hint=document.querySelector('#shareChoices .shareHelp');
  if(hint)hint.textContent='카카오톡을 열 수 없어요. 연결을 확인한 뒤 다시 시도하거나, 문구와 링크를 복사해 카카오톡에 붙여 넣어 주세요.'
 }
 if(kakaoEnabled&&document.getElementById('composer'))loadTalk();

 async function open(data){
  if(data.creating&&creationWindow.closed())return;
  if(kakaoEnabled){
   if(sdkStatus!=='ready'){loadTalk();updateButtons();talkProblem(data);return}
   try{await sendToTalk(data)}catch(error){
    if(error?.name!=='AbortError')talkProblem(data)
   }
   return
  }
  const {title,text,url}=data,packet={title,text,url};
  try{
   if(typeof navigator.share==='function'&&(typeof navigator.canShare!=='function'||navigator.canShare(packet))){
    await navigator.share(packet);return
   }
  }catch(err){if(err?.name==='AbortError')return}
  if(!document.querySelector('#shareChoices[open]'))alternatives(data)
 }
 return {open,copy,selectAll,bindTalk}
})();
