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
(async()=>{
'use strict';
function clearOldControls(root){
 if(!root)return;
 for(const el of root.querySelectorAll('[data-section="voiceEdit"],#voiceEdit,#endingRow,#hasEnding'))el.remove();
}
clearOldControls(document.getElementById('studioMarkup')?.content);
clearOldControls(document);
// A private window must never be able to hand a recording to this editor.
if(new URLSearchParams(location.search).has('voice')){
 try{
  window.opener=null;
  const clean=new URL(location.href);clean.searchParams.delete('voice');
  history.replaceState(history.state,'',clean.href)
 }catch{}
}

// Keep the creation form inert until the opening period has been checked.
// Recipient links have their own entry points and do not pass through this code.
async function mountStudio(){
 const source=document.getElementById('studioMarkup'),root=document.getElementById('studioRoot');
 if(!source||!root){
  // A cached older document can request this newer script.
  const u=new URL(location.href);
  if(u.searchParams.get('v')!=='24'){u.searchParams.set('v','24');location.replace(u.href)}
  return false
 }
 const status=document.getElementById('studioStatus');
 function closeStudio(){
  if(document.getElementById('endTitle'))return;
  document.title='연하장 만들기 마감 · 은혜의 편지 2027';
  for(const d of document.querySelectorAll('dialog[open]'))d.close();
  for(const f of root.querySelectorAll('iframe'))f.remove();
  root.inert=true;root.hidden=true;status.hidden=true;
  source.remove();
  document.body.prepend(document.getElementById('farewell').content);
  document.getElementById('endTitle').focus({preventScroll:true});
  window.scrollTo(0,0)
 }
 if(!await creationWindow.start()){closeStudio();window.letterUsage?.start(4);return false}
 window.addEventListener('creationended',closeStudio,{once:true});
 root.append(source.content);
 try{
  // Classic scripts rely on globals from earlier scripts. Fetch in parallel
  // and keep execution in order. No editor dependencies load after closing.
  await Promise.all(['codec.js?v=21','letters.js?v=23','silk.js','paint.js?v=17','sharing.js?v=24'].map(file=>new Promise((ok,fail)=>{
   const tag=document.createElement('script');tag.async=false;tag.src=file;
   tag.onload=ok;tag.onerror=fail;document.head.append(tag)
  })))
 }catch{
  if(!creationWindow.closed()){
   document.getElementById('statusLine').textContent='연하장 만들기를 불러오지 못했어요.';
   const reload=document.createElement('a');reload.href=location.href;reload.textContent='다시 열기';status.append(reload)
  }
  return false
 }
 if(creationWindow.closed())return false;
 root.hidden=false;status.hidden=true;window.letterUsage?.start(1);
 return true
}
if(!await mountStudio())return;

const $=x=>document.getElementById(x),q=currentLetterParams();
let idx=Number(q.get('card')),gi=groups.findIndex(a=>a.key===q.get('group'));if(gi<0)gi=0;
let selected=Number.isInteger(idx)&&idx>=1&&idx<=25?idx:11;
const studioOrder=[11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,1,2,3,4,5,6,7,8,9,10];
let filmShelf=q.get('collection')==='new'&&selected>10,theme=filmShelf?'신작':'전체',url='',label='',message='',sig='',timer,dlg=$('paper'),renderId=0;
function toast(msg){clearTimeout(timer);$('tip').textContent=msg;$('tip').classList.add('active');timer=setTimeout(()=>$('tip').classList.remove('active'),3800)}
function options(){
 $('filters').replaceChildren();
 for(const key of ['전체','신작','예배','감사','평안','동행','소망']){
  let el=document.createElement('button');el.textContent=key+(key==='전체'?' 25':key==='신작'?' 15':'');
  el.dataset.tag=key;el.setAttribute('aria-pressed',key===theme);el.onclick=()=>{theme=key;for(let e of $('filters').children)e.setAttribute('aria-pressed',e.dataset.tag===theme);catalog();$('shelf').scrollLeft=0};
  $('filters').append(el)
 }
}
function expand(on){
 document.querySelector('.catalog').classList.toggle('all',on);
 $('expand').innerHTML=on?'접기 <span>−</span>':'전체 보기 <span>＋</span>';
 $('expand').setAttribute('aria-expanded',String(on))
}
$('expand').onclick=()=>expand(!document.querySelector('.catalog').classList.contains('all'));
function catalog(){
 let shelf=$('shelf');shelf.replaceChildren();
 for(let i of studioOrder){
  const b=books[i];if(theme!=='전체'&&!(theme==='신작'?i>10:b.theme===theme))continue;
  const btn=document.createElement('button');btn.className='design';btn.dataset.index=i;
  btn.innerHTML='<span class="art"><img alt="" loading="lazy" width="580" height="580" src="tile'+i+'.jpg?v=14"></span><span class="title"></span>';
  if(theme==='신작')btn.querySelector('.art').dataset.folio=String(i-10).padStart(2,'0');
  btn.querySelector('.title').textContent=b.title;btn.setAttribute('aria-pressed',i===selected);
  btn.onclick=()=>{
   selected=i;for(let e of shelf.querySelectorAll('.design'))e.setAttribute('aria-pressed',e===btn);update();
   let was=document.querySelector('.catalog').classList.contains('all');expand(false);
   if(matchMedia('(max-width:860px)').matches){
    btn.scrollIntoView({behavior:'instant',block:'nearest',inline:'center'});
    if(was)$('composer').scrollIntoView({behavior:'instant',block:'start'})
   }

  };
  const piece=document.createElement('div'),anchor=document.createElement('div'),peek=document.createElement('button');
  piece.className='piece';anchor.className='previewAnchor';peek.className='peek';peek.dataset.peek=i;
  peek.innerHTML='<svg aria-hidden="true"><use href="#icon-eye"/></svg>미리보기';
  peek.setAttribute('aria-label',b.title+' 미리보기');peek.setAttribute('aria-haspopup','dialog');peek.setAttribute('aria-controls','paper');
  peek.onclick=()=>browse(i,filmShelf&&theme==='신작'?'motion':'letter');anchor.append(peek);piece.append(btn,anchor);shelf.append(piece)

 }
}
const writer=senderFields.editor($('senderFields'),update);
function update(){
 const who=groups[gi],raw=tidyName($('recipient').value,18),dear=recipientLine(raw,who),v=books[selected];
 const author=writer.read();sig=author.signature;url=makeLink(who,selected,sig,raw,author.length);message=messageFor(who,selected,raw,sig,url);
 const pic=shareCover(who,selected);if($('og').getAttribute('src')!==pic)$('og').src=pic;
 $('og').alt='카카오톡 링크 미리보기 · '+v.title+' · '+who.name;
 sync9();$('dear').textContent=dear;$('by').textContent=sig||'서명 없음';
 const u=new URL(url);$('preview').href=location.protocol.startsWith('http')?u.pathname+u.search+u.hash:url;
 $('preview').setAttribute('aria-label',v.title+' 연하장 열기');
}
function initial(){
 $('audience').value=gi;$('recipient').value=tidyName(q.get('to'),18);
 writer.reset(q.get('from'),q.get('tlen'));
 options();catalog();update();if(filmShelf)expand(true);
 if(matchMedia('(max-width:860px)').matches)$('shelf').querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'});
}
$('reset').onclick=()=>{
 for(const k of [...changes.keys()])rewrite9(k,[]);invites.clear();selected=11;gi=0;theme='전체';filmShelf=false;q.delete('from');q.delete('tlen');q.delete('to');expand(false);initial();
 $('shelf').scrollLeft=0;$('contents').open=false;
 if(location.search||location.hash)history.replaceState({},'',location.pathname);toast('처음 설정으로 돌아왔습니다.')
};
$('recipient').oninput=update;
$('audience').onchange=()=>{gi=Number($('audience').value);update()};
async function copy(v){
 if(await cardShare.copy(v,document.body))return true;
 $('contents').open=true;$('message').value=v;cardShare.selectAll($('message'));$('message').scrollIntoView({block:'nearest'});
 toast('선택된 내용을 길게 눌러 복사하세요.');return false
}
$('copyInvite').onclick=async()=>{if(await copy(message))toast('문구와 링크를 복사했어요. 카카오톡에 붙여 넣어 주세요.')};
$('copyLink').onclick=async()=>{if(await copy(url))toast('이 연하장의 링크를 복사했습니다.')};
cardShare.bindTalk($('device'));
$('device').onclick=()=>cardShare.open({
 creating:true,
 cover:shareCover(groups[gi],selected),greeting:invites.get(selected)||greeting9(),
 title:books[selected].title,text:(invites.get(selected)||greeting9())+(sig?'\n\n'+sig:''),url,invite:message,
 image:'tile'+selected+'.jpg?v=14',recipient:$('dear').textContent,signature:sig
});
$('message').onclick=e=>e.target.select();$('contents').ontoggle=()=>{if(!$('contents').open)$('message').value=message};
$('help').onclick=()=>$('guide').showModal();
for(let d of document.querySelectorAll('dialog')){
 d.querySelector('.exit').onclick=()=>d.close();
 d.addEventListener('click',e=>{let r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()})
}
const want=async nm=>{
 let v=images[nm];if(!v){v=new Image();images[nm]=v;v.src=nm+'.webp?v=14'}
 await v.decode();if(!v.naturalWidth)throw Error(nm)
};
const loaded=Promise.all(['500 20px Serif','600 22px Serif','400 26px Ink','500 60px Numeral','600 72px Numeral'].map(f=>document.fonts.load(f)));
let draft,mode='letter',sequence=[],origin=null;
const viewer=$('viewer'),tabs=[...dlg.querySelectorAll('[data-view]')];
function browse(k,view='letter'){
 sequence=[...$('shelf').querySelectorAll('.design')].map(b=>Number(b.dataset.index));
 if(!sequence.includes(k))sequence=studioOrder.slice();
 draft=k;mode=view;
 if(!dlg.open)dlg.showModal();showPreview()
}
function fitMotion(){
 const f=$('theater').querySelector('iframe');if(!f)return;
 const scale=Math.min(viewer.clientWidth/390,viewer.clientHeight/780);
 f.style.transform='scale('+scale+')'
}
new ResizeObserver(fitMotion).observe(viewer);
function detach(){
 const f=$('theater').querySelector('iframe');
 if(f){try{f.contentWindow.document.querySelectorAll('audio').forEach(a=>a.pause())}catch{}f.remove()}
}
function fresh(id){return dlg.open&&id===renderId}
function error8(id){
 if(!fresh(id))return;
 $('status8').replaceChildren('그림을 불러오지 못했어요. ');
 let btn=document.createElement('button');btn.textContent='다시 보기';btn.onclick=showPreview;$('status8').append(btn);
}
async function showPreview(){
 const k=draft,book=books[k],id=++renderId,who=address(groups[gi],$('recipient').value),from=sig,grp=groups[gi];
 detach();origin=null;viewer.classList.remove('tall9');viewer.scrollTop=0;
 $('counter').textContent=(sequence.indexOf(k)+1)+' / '+sequence.length;
 $('paperTitle').textContent=book.title;
 $('backDesign').disabled=$('nextDesign').disabled=sequence.length<2;
 tabs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===mode));
 $('status8').textContent='불러오는 중…';
 $('final').hidden=$('coverSheet').hidden=$('theater').hidden=true;
 $('download').hidden=mode!=='letter';$('download').removeAttribute('href');
 dlg.dataset.view=mode;
 if(mode==='motion'){
  const frame=document.createElement('iframe');frame.title=book.title+' 연하장 체험';frame.allow='autoplay';
  const url=new URL(makeLink(grp,k,from,who.fullName,writer.read().length));url.searchParams.set('v','24');frame.src=url.pathname+url.search+url.hash;
  frame.onload=()=>{
   if(!fresh(id))return;
   try{
    const doc=frame.contentDocument;if(!doc?.getElementById('stage'))throw Error();
    for(const el of doc.querySelectorAll('#album,#share,#more'))el.style.display='none';
    doc.querySelector('header').style.justifyContent='flex-end';
    doc.addEventListener('keydown',e=>{if(e.key==='Escape')dlg.close()});
    $('status8').textContent='';frame.style.visibility='visible'
   }catch{detach();error8(id)}
  };
  frame.style.visibility='hidden';$('theater').hidden=false;$('theater').append(frame);fitMotion();return
 }
 if(mode==='cover'){
  const img=$('coverImage');img.src=shareCover(grp,k);img.alt=grp.name+' · '+book.title;
  $('coverCaption').textContent='카카오톡에 링크를 보내면 보이는 대표 이미지입니다. 개인 이름은 편지 안에 표시됩니다.';
  try{await img.decode();if(fresh(id)){$('status8').textContent='';$('coverSheet').hidden=false}}catch{error8(id)}
  return
 }
 try{
  await Promise.all([loaded,...art11(k).map(want),want('floral')]);if(!fresh(id))return;
  const out=still(k,who,from),url=out.toDataURL('image/jpeg',.963);out.width=0;
  const img=$('final');img.alt=letterWords(k,who,from);
  img.src=url;await img.decode();if(!fresh(id))return;
  $('status8').textContent='';img.hidden=false;viewer.classList.toggle('tall9',img.naturalHeight>2210);
  $('download').href=url;$('download').download='2027_'+book.title+'.jpg';
 }catch{error8(id)}
}
function shift(delta){
 if(sequence.length<2)return;
 draft=sequence[(sequence.indexOf(draft)+delta+sequence.length)%sequence.length];showPreview()
}
$('backDesign').onclick=()=>shift(-1);$('nextDesign').onclick=()=>shift(1);
tabs.forEach(el=>el.onclick=()=>{if(mode!==el.dataset.view){mode=el.dataset.view;showPreview()}});
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();shift(e.key==='ArrowLeft'?-1:1)}});
viewer.addEventListener('touchstart',e=>{origin=e.touches.length===1?e.touches[0]:null},{passive:true});
viewer.addEventListener('touchend',e=>{
 if(!origin||e.touches.length||mode==='motion')return;
 const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;origin=null;
 if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6)shift(dx<0?1:-1)
},{passive:true});
dlg.addEventListener('close',()=>{if(!dlg.open){++renderId;detach();$('final').removeAttribute('src');$('download').removeAttribute('href')}});
$('useDesign').onclick=()=>{
 dlg.close();
 if(!$('shelf').querySelector('[data-index="'+draft+'"]')){$('filters').firstElementChild.click()}
 const current=$('shelf').querySelector('[data-index="'+draft+'"]');current.click();
 if(matchMedia('(max-width:860px)').matches){$('composer').scrollIntoView({block:'start'})}
 else{current.scrollIntoView({block:'nearest',inline:'nearest'});$('composer').scrollTop=0}
 $('audience').focus({preventScroll:true})
};
$('look').onclick=()=>browse(selected);
const editor=$('editor'),parts=[...editor.querySelectorAll('[data-section]')],invites=new Map();
function greeting9(){
 const group=groups[gi],text=messageFor(group,selected,$('recipient').value,'','');
 return text.trim()
}
function sync9(){
 $('editText').querySelector('span').textContent=(changes.has(selected)||invites.has(selected))?'문구와 편지 수정 · 편집됨':'문구와 편지 수정';
 if(invites.has(selected))message=invites.get(selected)+'\n\n'+url+(sig?'\n\n'+sig:'');
 $('message').value=message
}
function part9(tag){
 for(let e of parts){let on=e.dataset.section===tag;e.setAttribute('aria-pressed',String(on));$(e.dataset.section).hidden=!on}
 editor.querySelector('.editScroll').scrollTop=0
}
for(let btn of parts)btn.onclick=()=>part9(btn.dataset.section);
$('body9').oninput=()=>{$('count9').textContent=$('body9').value.length+' / 320'};
function fields9(reset){
 const b=reset?manuscripts[selected]:books[selected];
 $('editingName').textContent=books[selected].title;$('error9').textContent='';
 $('lead9').value=b.intro||note9(selected,address(groups[gi],$('recipient').value));
 $('body9').value=b.letter;$('body9').oninput();$('closing9').value=b.closing||closing9;
 $('invite9').value=reset?greeting9():invites.get(selected)||greeting9();
 $('verseFields').replaceChildren();
 b.verse.forEach(([line,cta],i)=>{
  const item=document.createElement('fieldset');
  item.innerHTML='<legend>장면 '+(i+1)+'</legend><label>화면 문구 <small>두 줄까지</small><textarea id="line9-'+i+'" maxlength="38" rows="2"></textarea></label><label>버튼 문구<input id="cue9-'+i+'" maxlength="24"></label>';
  item.querySelector('textarea').value=line;item.querySelector('input').value=cta;
  if(selected===8&&i===1)item.querySelector('input').closest('label').hidden=true;
  $('verseFields').append(item)
 })
}
$('editText').onclick=()=>{fields9(false);part9('letterEdit');editor.showModal()};
$('original9').onclick=()=>{fields9(true);$('error9').textContent='원문을 불러왔습니다. 적용 전에는 닫아서 취소할 수 있어요.'};
function commit9(forReader=false){
 let failed=false;
 function read(id,area,lines=1){
  let el=$(id),v=el.value.trim();
  if(!failed&&(!v||v.split('\n').length>lines||v.length>el.maxLength)){
   part9(area);el.focus();failed=true;
   $('error9').textContent=!v?'비어 있는 문구를 채워 주세요.':v.length>el.maxLength?'문구를 '+el.maxLength+'자 이내로 줄여 주세요.':'이 문구는 '+lines+'줄까지 쓸 수 있어요.'
  }
  return v
 }
 let data=[read('lead9','letterEdit',2),read('body9','letterEdit',18),read('closing9','letterEdit')];
 books[selected].verse.forEach((pair,i)=>data.push(read('line9-'+i,'stepEdit',2),read('cue9-'+i,'stepEdit')));
 const invite=read('invite9','kakaoEdit',22);if(failed)return;
 if(data[0]===note9(selected,address(groups[gi],$('recipient').value)))data[0]=null;
 rewrite9(selected,data);
 if(invite!==greeting9())invites.set(selected,invite);else invites.delete(selected);
 editor.close();update();
 if(forReader){openReader31();return}
 browse(selected)
}
$('apply9').onclick=()=>commit9();
// This page can pass unsigned text to the private editor. It never receives
// recordings, creator credentials, or a way to request speech on its own.
const reader31=new URLSearchParams(location.search).get('reader')==='1';
function openReader31(){
 if(!reader31||creationWindow.closed())return;
 const draft=(invites.has(selected)?invites.get(selected)+'\n\n':'')+url;
 if(draft.length>9000){toast('내용이 깁니다. 카톡 문구를 조금 줄여 주세요.');return}
 location.assign('https://winter-letters-studio.anomi-7.chatgpt.site/?v=31#draft='+encodeURIComponent(draft))
}
if(reader31){
 function addLink(after,id,label,go){
  const btn=document.createElement('button');btn.className='private31';btn.type='button';btn.id=id;
  btn.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="4.5" y="10" width="15" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></svg><span></span>';
  btn.lastElementChild.textContent=label;btn.onclick=go;after.after(btn);return btn
 }
 addLink($('editText'),'reader31','내 목소리로 편지 전체 읽기',openReader31);
 const edit=addLink($('closing9').closest('label'),'readEditor31','수정한 편지에 전체 낭독 추가',()=>commit9(true));
 const note=document.createElement('p');note.className='privateNote31';
 note.textContent='전용 녹음실에서 본인 계정과 개인 코드로 열어 주세요. 서명은 이창범 목사 올림으로 고정됩니다. 일반 공유에는 목소리가 들어가지 않습니다.';
 edit.after(note)
}
initial();
// Restore a copied invitation locally. Never navigate to or fetch pasted URLs.
const recovery=$('recover'),field=$('recoverValue'),status=$('recoverStatus'),apply=$('recoverApply');
function readInvitation(){
 const raw=field.value.replace(/\r/g,'').trim();
 const hits=Array.from(raw.matchAll(/https:\/\/(?:anomi-lcb\.github\.io\/grace-2027-letter\/|grace-2027-letter\.anomi-7\.chatgpt\.site\/)[^\s]*/gi));
 const match=hits.at(-1);
 if(!match)throw Error('missing');
 if(match[0].includes('gift=')||match[0].includes('#n='))throw Error('received letter');
 const u=new URL(match[0]),site=u.origin==='https://grace-2027-letter.anomi-7.chatgpt.site'?u.origin+'/':BASE;
 if(!u.href.startsWith(site)||(u.hash&&!/^#[ez]=/.test(u.hash)))throw Error('unknown');
 const path=u.pathname.slice(new URL(site).pathname.length).replace(/index\.html$/,'');
 for(let j=0;j<groups.length;j++)for(let k=1;k<books.length;k++){
  if(routeCard(groups[j],k)!==path)continue;
  const {diff,params}=parseLetterLink(u,k);
  // Old invitations sometimes omitted the original printed signature.
  if(!params.has('from'))params.set('from',defaultSignature);
  const greeting=raw.slice(0,match.index).trim();
  if(greeting.length>450||greeting.split('\n').length>22||hits.length>1)throw Error('ambiguous');
  return {k,j,diff,params,greeting}
 }
 throw Error('unknown design')
}
function inspectInvitation(){
 apply.disabled=true;status.classList.remove('bad');
 if(!field.value.trim()){status.textContent='붙여 넣은 내용은 이 기기에서만 읽어요.';return}
 try{
  const {j,k,params,diff}=readInvitation();
  const label=recipientLine(params.get('to'),groups[j]);
  const edited=diff.length?'수정본':'기본 문구';
  status.textContent=books[k].title+' · '+label+' · '+edited+(changes.has(k)||invites.has(k)?'\n불러오면 이 편지지에 작성 중인 문구가 바뀝니다.':'');
  apply.disabled=false
 }catch{status.classList.add('bad');status.textContent='온전한 연하장 링크 한 개를 붙여 넣어 주세요.'}
}
function startRecovery(){
 field.value='';inspectInvitation();recovery.showModal();field.focus({preventScroll:true})
}
$('openRecover').onclick=startRecovery;field.oninput=inspectInvitation;
recovery.addEventListener('close',()=>{field.value='';status.textContent=''});
apply.onclick=()=>{
 let restored;try{restored=readInvitation()}catch{inspectInvitation();return}
 const {k,j,diff,params,greeting}=restored;
 gi=j;selected=k;theme='전체';filmShelf=false;
 for(const name of ['from','to','tlen']){if(params.has(name))q.set(name,params.get(name));else q.delete(name)}
 rewrite9(k,diff);invites.delete(k);expand(false);initial();
 if(greeting&&greeting!==greeting9())invites.set(k,greeting);
 update();recovery.close();$('contents').open=false;
 const chosen=$('shelf').querySelector('[aria-pressed=true]');
 chosen?.scrollIntoView({block:'nearest',inline:'center'});
 $('composer').scrollIntoView({block:'start'});$('composer').scrollTop=0;
 if(location.protocol.startsWith('http'))history.replaceState({},'',studioLink(url,groups[j],selected));
 toast('편지를 불러왔어요. 내용을 확인하고 카카오톡으로 공유하세요.')
};
if(q.get('recover')==='1')startRecovery();
})();
