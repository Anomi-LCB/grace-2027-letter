import {receipt,failure} from '../parcel.js?v=29';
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
 get('loading').hidden=true;get('done').hidden=false;
 cardShare.bindTalk(share);
 share.onclick=()=>{
  track.pause();
  cardShare.open({cover,recipient,signature,title,greeting,url:link,invite,text:greeting+'\n\n'+signature,image:'tile'+i+'.jpg?v=14'})
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden)track.pause()});
 window.addEventListener('pagehide',e=>{track.pause();if(!e.persisted)URL.revokeObjectURL(src)});
}
present();
