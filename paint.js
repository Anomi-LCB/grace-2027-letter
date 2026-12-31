'use strict';
const PI=Math.PI,TAU=PI*2,{sin,cos,max,min,abs,pow,sqrt}=Math,clamp=(n,a=0,b=1)=>min(b,max(a,n)),mix=(a,b,q)=>a+(b-a)*q,sm=x=>(x=clamp(x),x*x*(3-2*x)),seed=n=>()=>((n=n*16807%2147483647)/2147483647);
const canv=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const images={},ice=canv(780,1560),tear=canv(585,630),texture=canv(384,384);
let c,p,t,id,mode='',aspect=1,sheet=0,bursts=[],cache={};
const save=(x=0,y=0,r=0,z=1,zy=z)=>{c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(z,zy)},restore=()=>c.restore();
function rnd(a,b){return a+Math.random()*(b-a)}
function grad(g,colors){colors.forEach((v,i)=>Array.isArray(v)?g.addColorStop(...v):g.addColorStop(i/(colors.length-1),v));return g}
const lin=(x,y,u,v,...a)=>grad(c.createLinearGradient(x,y,u,v),a),rad=(x,y,r,...a)=>grad(c.createRadialGradient(x,y,0,x,y,r),a);
function fill(f,x=0,y=0,w=390,h=780){c.fillStyle=f;c.fillRect(x,y,w,h)}
function dot(x,y,r,f){if(r<=0)return;c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=f;c.fill()}
function ellipse(x,y,w,h,f,r=0){c.beginPath();c.ellipse(x,y,w,h,r,0,TAU);c.fillStyle=f;c.fill()}
function outline(d,col,w=1,f=null){let v=typeof d==='string'?new Path2D(d):d;if(f){c.fillStyle=f;c.fill(v)}if(col){c.strokeStyle=col;c.lineWidth=w;c.stroke(v)}return v}
function ring(x,y,r,col,w=1){let a=new Path2D();a.arc(x,y,r,0,TAU);outline(a,col,w)}
function seg(x,y,X,Y,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function type(str,x,y,size,col='#fff7e3',font='Serif',weight=500,width=380,align='center'){c.font=weight+' '+size+'px '+font+',serif';c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(str,x,y,width)}
function spark(x,y,r,col='#fff4cf',glow=false){save(x,y);if(glow)dot(0,0,r*3,rad(0,0,r*3,'#ffce7290','#f6b64d00'));save(0,0,0,r,r);outline('M0 -1Q.045 -.06 .68 0Q.045 .06 0 1Q-.045 .06 -.68 0Q-.045 -.06 0 -1',null,0,col);restore();restore()}
function shadow(color,blur,y=0){let a=c.getTransform(),d=Math.hypot(a.a,a.b);c.shadowColor=color;c.shadowBlur=blur*d;c.shadowOffsetY=y*d}
function grain(){const ctx=texture.getContext('2d'),pix=ctx.createImageData(384,384),r=seed(425);for(let i=0;i<pix.data.length;i+=4){let k=r()*255;pix.data.set([k,k,k,255],i)}ctx.putImageData(pix,0,0)}
grain();
function paper(alpha=.12){save();c.globalAlpha*=alpha;c.globalCompositeOperation='soft-light';c.scale(.52,.52);fill(c.createPattern(texture,'repeat'),-800,-800,2400,2600);restore()}
function house(bg){let a=images[bg];if(a&&a.naturalWidth)c.drawImage(a,0,0,390,780)}
function glow(x,y,r,col){dot(x,y,r,rad(x,y,r,col,col.slice(0,7)+'00'))}
function mist(n=48,k='#ffd98a',m=111){save();let r=seed(m);for(let i=0;i<n;i++){let x=r()*410-10,y=(r()*800+800-t*(r()*7+3)%800)%800;c.globalAlpha=.15+.42*(.5+.5*sin(i+1.6*t));if(i%8)spark(x,y,1+r()*2,k);else spark(x,y,5,k,true)}restore()}
function bodyCenter(s=1){save(195,400,0,s,s*(mode?1:aspect))}
const numbers='Numeral';

function flake(x,y,z,rot,co){save(x,y,rot,z);c.strokeStyle=co;c.lineWidth=.043;c.beginPath();for(let j=0;j<6;j++){c.moveTo(0,0);c.lineTo(0,-1);for(let w of [.47,.74]){c.moveTo(-.21,-w-.18);c.lineTo(0,-w);c.lineTo(.21,-w-.18)}c.rotate(PI/3)}c.stroke();restore()}
function rub(x,y,r=59){let a=ice.getContext('2d');a.save();a.globalCompositeOperation='destination-out';let g=a.createRadialGradient(x,y,r*.56,x,y,r);g.addColorStop(0,'#000');g.addColorStop(1,'transparent');a.fillStyle=g;a.fillRect(x-r,y-r,r*2,r*2);a.restore()}

function burst(x,y,f,z,k=0){
 let r=seed(5927+k*457),cols=['#ffe189','#ff947c','#bbdbff','#f8bbca','#afffea'],co=cols[k%5];
 save(x,y);c.globalCompositeOperation='screen';let l=1-(1-f)**3;
 glow(0,0,z*(1.45-f),co+'3a');for(let i=0;i<115;i++){
 let a=TAU*i/115+.045*r(),v=z*(.46+r()*.62),dx=v*cos(a),dy=v*sin(a),s=.5+1.1*r(),h=z*.54*f*f;
 c.globalAlpha=(1-sm((f-.38)/.62))*(r()*.56+.44);
 if(i%4===0)c.globalAlpha*=.55+.45*cos(f*22+i);
 for(let j=0;j<5;j++){let v=l*(1-.046*j),xp=dx*v,yp=dy*v+h*(1-j*.08);
 seg(xp,yp,xp-dx*.046*l,yp-dy*.046*l-h*.08,co,s*.72);if(!j)dot(xp,yp,s,i%2?co:'#fff5d8');c.globalAlpha*=.65}
 }restore()
}

function deluxeThread(){
 const S=3.5;
 function make(){
  const r=seed(1906227);
  const palette=[[57,23,7],[107,53,17],[157,92,33],[196,133,54],[224,166,72],[243,200,117],[255,227,156],[255,245,192],[255,254,232]];
  function tone(v){
    v=clamp(v,0,7.999);let i=v|0;
    return 'rgb('+palette[i].map((x,k)=>Math.round(mix(x,palette[i+1][k],v-i)))+')';
  }
  // A satin-stitch band follows two independent curved edges.
  function band(start,curves){
   let pts=[],a=start;
   for(let b of curves){
    let old=a,carry=0;
    for(let i=0;i<=100;i++){
     let z=i/100,o=1-z,v=a.map((x,j)=>x*o*o*o+3*b[j]*o*o*z+3*b[j+4]*o*z*z+b[j+8]*z*z*z);
     carry+=max(Math.hypot(v[0]-old[0],v[1]-old[1]),Math.hypot(v[2]-old[2],v[3]-old[3]));
     if(!pts.length||carry>=.86||i===100){pts.push(v);carry=0}
     old=v;
    }
    a=b.slice(8);
   }
   return pts;
  }
  const two=[band([21,26,21,26],[
   [21,31,21,22, 16,35,17,19, 11,34,13,20],
   [2,32,11,20, 1,21,9,22, 9,11,14,15],
   [17,2,19,8, 25,-1,29,5, 35,-1,35,5],
   [55,-1,45,5, 68,9,50,14, 68,26,50,26],
   [68,45,50,43, 54,55,37,56, 37,68,24,70],
   [23,79,17,78, 11,91,8,90, 8,105,3,101],
   [7,107,3,102, 4,109,3,104, 3,111,3,105]
  ]),band([3,111,3,104],[
   [12,104,10,95, 20,104,20,90, 32,109,32,92],
   [53,117,48,95, 62,113,57,103, 70,82,66,81]
  ])];
  const zero=[band([36,-1,36,4],[
   [59,-1,49,4, 71,20,53,22, 71,56,53,55],
   [71,88,53,90, 59,114,49,109, 36,114,36,109],
   [13,114,23,109, 1,93,19,91, 1,56,19,57],
   [1,21,19,23, 14,-1,23,4, 36,-1,36,4]
  ])];
  const six=[band([66,-2,66,2],[
   [28,2,40,9, 2,28,20,29, 2,68,20,65],
   [2,98,20,92, 12,114,23,109, 36,114,36,109],
   [56,114,47,109, 73,99,55,98, 73,76,55,77],
   [73,56,55,58, 62,42,49,48, 44,42,41,48],
   [32,42,30,48, 25,49,23,55, 18,60,18,69]
  ])];
  const seven=[band([2,31,6,32],[
   [4,18,10,19, 5,7,16,15, 6,-2,29,16],
   [23,1,44,17, 47,1,55,17, 69,-1,65,14]
  ]),band([69,-1,60,11],[
   [67,17,56,24, 53,36,37,44, 46,58,28,63],
   [37,86,17,84, 41,105,19,108, 34,112,23,113],
   [31,115,24,114, 27,115,26,114, 25,114,25,114]
  ])];
  function shape(pts,n=pts.length,pad=0){
   let a=new Path2D();
   for(let j=0;j<2;j++)for(let l=0;l<n;l++){
    let v=pts[j?n-1-l:l],i=2*j,X=v[i],Y=v[i+1],dx=X-v[2-i],dy=Y-v[3-i],u=pad/max(1,Math.hypot(dx,dy));
    a.lineTo(X+u*dx,Y+u*dy);
   }
   a.closePath();return a
  }
  function bake(bands){
   let out=canv(96*S,140*S),cx=out.getContext('2d'),old=c;c=cx;c.scale(S,S);c.translate(10,10);c.lineCap='round';c.lineJoin='round';
   let all=new Path2D();
   for(let pts of bands)all.addPath(shape(pts));
   shadow('#000e',4,4);outline(all,'#2b1305',2.2,'#6e3e12');shadow('transparent',0);
   save(0,1.15);outline(all,'#65320d',1.7,'#512707');restore();
   for(let pts of bands){
    const path=shape(pts);
    outline(path,'#91551e',1.5,'#a66128');
    save();c.clip(path);
    for(let i=0;i<pts.length;i++){
     let [x,y,X,Y]=pts[i],d=Math.hypot(x-X,y-Y),j=min(pts.length-1,i+Math.round(d*.22)),k=max(0,i-Math.round(d*.10));
     [x,y]=pts[k];X=pts[j][2];Y=pts[j][3];
     if(Math.hypot(X-x,Y-y)<.2)continue;
     let a=Math.atan2(Y-y,X-x),hot=.5+.19*cos(a-.7)+.095*sin(i*.035),b=(r()-.5)*1.65+.6*cos(i*.09)+.38*sin(i*.042)+.65*cos(2*a+1.1);
     function silk(light){
      let g=c.createLinearGradient(x,y,X,Y);
      for(let [z,v] of [[0,1.3],[hot*.33,3.3],[hot*.73,5.1],[hot,7.6],[hot+.18*(1-hot),6.35],[hot+.65*(1-hot),3.4],[.93,4.8],[1,1.4]])g.addColorStop(z,tone(v+b+light));return g
     }
     let q=pts[min(pts.length-1,k+1)],w=pts[min(pts.length-1,j+1)];
     seg(x,y,X,Y,silk(-1.4),1.52);
     seg(x+.21*(q[0]-x),y+.21*(q[1]-y),X+.21*(w[2]-X),Y+.21*(w[3]-Y),silk(.32),.71+r()*.21);
     if(r()<.55)seg(mix(x,X,hot*.62),mix(y,Y,hot*.62),mix(x,X,.35+hot*.65),mix(y,Y,.35+hot*.65),'#fffae79a',.24)
    }
    restore();
    // A narrow twisted cord outlines both edges.
    for(let j=0;j<4;j+=2){
     for(let i=0;i<pts.length-1;i++){
      let v=pts[i],w=pts[i+1],x=v[j],y=v[j+1],dx=w[j]-x,dy=w[j+1]-y,b=.65*sin(.12*i)+.55*cos(.041*i);
      seg(x,y,x+dx,y+dy,tone(2+b),1.06);
      seg(x-.14*dy,y+.14*dx,x+.74*dx+.14*dy,y+.74*dy-.14*dx,tone(5.7+1.8*r()+b),.59)
     }
    }
   }
   c=old;return {out,bands,count:bands.reduce((n,a)=>n+a.length,0)}
  }
  function crest(){
   let out=canv(244*S,80*S),old=c;c=out.getContext('2d');c.scale(S,S);c.translate(122,36);c.lineCap='round';c.lineJoin='round';
   function stem(d,w=1.05){
    save(0,1);outline(d,'#160a01bd',w+1);restore();
    outline(d,lin(0,0,102,16,'#ca8d3b','#ffecaa','#ab6c26','#f4c680','#c58c3d'),w)
   }
   function bead(x,y,z){
    dot(x,y+.9,z+.55,'#1c0d01');dot(x,y,z,rad(x-z*.32,y-z*.43,z*1.45,'#fffcd9','#f6c868','#ae621f','#58300e'))
   }
   function leaf(x,y,a,l,w){
    save(x,y,a);
    let d=new Path2D();d.moveTo(0,0);d.bezierCurveTo(l*.36,-w*1.07,l*.74,-w*.58,l,0);d.bezierCurveTo(l*.5,w*.41,l*.37,w*.84,0,0);d.closePath();
    outline(d,'#94602b',.66,lin(0,-w*.63,0,w*.5,'#c47921','#fff2ad','#d69641','#ffc969'));
    save();c.clip(d);for(let i=0;i<l;i+=.9)seg(i-1,-w,i+1,w,'#5a330571',.35);restore();
    seg(0,0,l,0,'#7c491c',.42);restore()
   }
   for(let h of [-1,1]){
    save(0,0,0,h,1);
    stem('M10 11C32 11 52 20 75 4Q88 -5 100 -2',1.35);
    stem('M42 14C65 12 78 27 90 17C97 11 90 4 85 10',.79);
    stem('M16 11Q35 11 43 -5Q49 -17 57 -12C61 -9 59 -3 54 -4',.82);
    bead(55,-4,1.38);bead(85,10,1.43);
    for(let [x,y,a,l,w] of [[23,11,-.87,12,4.8],[32,12,.69,13,4],[44,12,-1,14,5.2],[53,11,-.82,15,5.7],[64,9,-.98,13,4.6],[72,5,-.99,12,4],[77,3,-.14,12,3.6],[87,-1,-.68,11,3.1],[55,15,.62,12,4.1],[69,18,.73,9,3.6],[27,9,-1.91,8,3.4]])leaf(x,y,a,l,w);
    bead(98,-2,2.34);bead(104,-4,1.28);bead(110,-6,.81);bead(21,17,1.24);bead(39,-8,1.13);
    restore()
   }
   const cr='M-2 -17L-3 -20L3 -20L2 -17L2 -8L9 -8L12 -9L12 -3L9 -4L2 -4L2 12L3 15L-3 15L-2 12L-2 -4L-9 -4L-12 -3L-12 -9L-9 -8L-2 -8Z';
   shadow('#020907',2,2);outline(cr,'#75461b',1.35,lin(-3,0,3,0,'#9a551b','#f8d273','#fffbc9','#a66120'));shadow('transparent',0);
   save();c.clip(new Path2D(cr));for(let i=-22;i<18;i+=.9)seg(-15,i+2,15,i-2,'#6a391f88',.35);restore();
   outline(cr,'#ffdc90',.63);bead(0,-6,2.51);bead(0,22,1.89);
   c=old;return out
  }
  return {two:bake(two),zero:bake(zero),six:bake(six),seven:bake(seven),crest:crest(),shape}
 }
 const kit=deluxeThread.art||(deluxeThread.art=make());
 const A=clamp(p),B=clamp(p-1),u=1-A+B,V=mode?1:aspect;
 save(195,400,0,1,V);c.translate(-195,-400);
 c.drawImage(kit.crest,73,241,244,80);
 function drawDigit(d,x,q=1){
  save(x,327);c.transform(1,0,-.065,1,3.6,0);
  let l=Math.round(d.count*q),pt=d.bands[0][0];
  for(let v of d.bands){
   if(l<=0)break;
   pt=v[min(v.length,l)-1];l-=v.length
  }
  if(q<1&&q>0){
   let m=new Path2D(),k=Math.round(d.count*q);
   for(let v of d.bands){
    if(k<=0)break;
    m.addPath(kit.shape(v,min(v.length,k),3.7));k-=v.length
   }
   c.clip(m)
  }
  if(q>0)c.drawImage(d.out,-10,-10,96,140);restore();
  let y=(pt[1]+pt[3])*.5;return [x+3.6-.065*y+(pt[0]+pt[2])*.5,327+y]
 }
 drawDigit(kit.two,30);drawDigit(kit.zero,112);drawDigit(kit.two,194);
 let pt=p<1?drawDigit(kit.six,277,clamp(1-A/.9)):drawDigit(kit.seven,277,B);
 if(p>.9&&p<1){let v=sm((A-.9)*10);pt=[mix(pt[0],284.6,v),mix(pt[1],358.5,v)]}
 if(p>.6&&p<1.95){
  save();c.globalAlpha=.44*sm((p-.6)/.4)*(1-sm((p-1.25)/.7));c.setLineDash([1.4,4.3]);
  outline('M284 357Q289 331 297 333Q325 337 347 332C336 362 306 389 302 435','#ecc887',1.12);restore()
 }
 const lift=sin(PI*A)+sin(PI*B),drift=sin(t*1.37)*2.7,ex=106+169*u,ey=517+drift+11*lift;
 const g=lin(68,472,360,505,'#94511c','#ffe295','#ae6d27','#fff1ad','#c07d2d','#ffefab','#9f5c16','#ffda77');
 function wire(d){
  save(0,2.5);outline(d,'#080300bc',3.4);restore();
  outline(d,'#542b0d',2.85);outline(d,g,2.14);
  save(-.24,-.52);outline(d,'#fff3baa8',.55);restore();
  save();c.setLineDash([.14,1.49]);outline(d,'#632b0c88',1.72);restore();
  save(-.18,-.25);c.setLineDash([.36,1.28]);c.lineDashOffset=.71;outline(d,'#fffcd2a1',1.02);restore()
 }
 let [x,y]=pt;
 let path=new Path2D();path.moveTo(x,y);
 const end=sm((B-.58)/.42);
 path.bezierCurveTo(x+55-40*end,y+10+11*lift,391-38*end,467+5*lift,306-30*end,477);
 const h=1-u;
 path.bezierCurveTo(232+45*h,485,218+74*h,449-14*lift,151+83*h,473+drift);
 path.bezierCurveTo(84+89*h,497+14*lift+2*drift,71+101*h,536,138+100*h,522);
 path.bezierCurveTo(201+94*h,508,137+110*h+12*lift,454-17*lift,94+86*h+12*lift,480);
 const k=1-.74*h;
 path.bezierCurveTo(94+86*h+12*lift-(43+24*h)*k,480+(26+17*lift)*k,ex-62+94*h,544+drift-17*h,ex,ey);
 wire(path);
 save(ex,ey,-.56-1.98*(1-u)+.08*lift);
 const nd=new Path2D('M-4 0C-4 -3.2 4 -2.8 11 -1.73L58 -1.29Q75 -.88 85 0Q75 .85 58 1.29L11 1.73C4 2.8 -4 3.2 -4 0ZM-.93 0C-.93 -1.48 9 -.95 9 0C9 1 0 1.53 -.93 0Z');
 shadow('#000c',3,3);
 c.fillStyle=lin(0,-2.12,0,2.15,'#665345','#bdb3a0','#fffff0','#bab6ad','#565249','#c0b69a','#fff8cf');c.fill(nd,'evenodd');shadow('transparent',0);
 outline(nd,'#c6aa77',.26);
 seg(11,-.9,64,-.57,'#fffef1b8',.49);
 outline('M1 3Q-.5 1 .7 -.12Q1.3 -.58 3.6 -.17','#ffdc81',1.54);
 spark(64,0,4+4*pow(.5+.5*sin(2.7*t),3),'#fff9dd',true);
 restore();
 for(let [X,Y,z,f] of [[195,271,8,.1],[58,329,7,1.9],[180,382,7,3.1],[231,431,8,4.7],[330,332,6,3.5],[142,478,6,.4]]){
  if(X===330&&p>.13&&p<1.5||X===142&&p>.1&&p<1.9)continue;
  let a=pow(.5+.5*sin(t*1.94+f),5);
  if(a>.04){save();c.globalAlpha=a;spark(X,Y,z,'#fffee2',true);restore()}
 }
 if(p>0){glow(x,y,16,'#ffd56a69');spark(x,y,9+sin(t*4)*2,'#fff6d7',true)}
 restore()
}



function photo(name,y=390,zoom=1){
 const img=images[name];if(!img?.naturalWidth)return;
 let sy=(mode?1:clamp(aspect,.84,1.14))*.889*zoom,w=390*zoom,h=780*sy,x=195-w/2,top=y-h/2;
 const start=img.height*.15,end=img.height*.85,yt=top+.15*h,yb=top+.85*h;
 c.drawImage(img,0,0,img.width,start,x,0,w,yt+.45);
 c.drawImage(img,0,end,img.width,img.height-end,x,yb-.45,w,781-yb);
 c.drawImage(img,0,start,img.width,end-start,x,yt,w,yb-yt);
 if(name==='timepiece'&&!mode)fill(lin(0,0,0,243,'#10030577','#110606b5',[.73,'#140807b3'],'#08000000'),0,0,390,243);
}
function petals(k,x,y,w,h,theta=0,alpha=1){
 let a=images.floral;if(!a?.naturalWidth)return;save(x,y,theta);c.globalAlpha*=alpha;c.globalCompositeOperation='multiply';let sw=a.width/4,sh=a.height/3;
 c.drawImage(a,k%4*sw+5,Math.floor(k/4)*sh+5,sw-10,sh-10,-w/2,-h/2,w,h);restore();
}
function glitter(x,y,r,col='#fff4cb',q=1){
 if(q<=0)return;save(x,y);c.globalAlpha*=clamp(q);c.globalCompositeOperation='lighter';
 glow(0,0,3*r,'#ffc47142');spark(0,0,r,col);c.rotate(PI*.25);spark(0,0,.5*r,col);restore()
}
function waterLight(x,y,w,h,col,z=1){
 let r=seed(62831);save(x,y);c.globalCompositeOperation='screen';for(let i=0;i<105;i++){let v=r(),s=sin(1.6*t+i)*.4+.58,xx=(r()+r()-1)*w*(.49+v)+s*4,yy=h*v+sin(t+i)*1.3;
 c.globalAlpha=clamp(z*(1-v*.78)*s);ellipse(xx,yy,r()*5.5+.4,r()*.89+.17,col,.02*sin(i*4));if(i%27===0&&s>.82)spark(xx,yy,2+s*2,'#ffdeb1')}restore()
}
function sunrise(){
 house('coast');let night=sm(p)*(1-sm(p-1)),dawn=sm(p-1),day=1-night,Y=421,X=208-18*dawn,H=343+124*clamp(p)-147*clamp(p-1),r=seed(4765);
 save();c.globalAlpha=night;fill(lin(0,0,0,780,'#030a22fc','#081546e9','#281747cf','#0b2346d7','#071332c9'));
 for(let i=0;i<135;i++){let x=r()*390,y=r()*381;let q=(.52+sin(i+t*1.3)*.39);if(i%14===0)glitter(x,y,4,'#fff2d9',q);else dot(x,y,.3+r()*.7,'#ecf5ffe3')}restore();
 save();c.globalAlpha=dawn*.67;c.globalCompositeOperation='soft-light';fill(lin(0,0,0,780,'#5cbcff','#aadfff','#fff9c6','#ffeeb4','#9de8fb'));restore();
 save();c.beginPath();c.rect(0,0,390,Y);c.clip();
 c.globalCompositeOperation='screen';glow(X,H,141,'#ffae47cf');glow(X,H,67,'#ffc560');glow(X,H,44,'#fff29e');restore();
 save();c.beginPath();c.rect(0,0,390,Y);c.clip();
 save(X,H,0,1,mode?1:aspect);shadow('#ffdf6e',15);dot(0,0,33,lin(0,-31,0,31,'#fffef2','#fffedb','#ffefae'));shadow('transparent',0);
 for(let i=0;i<8;i++){let y=10+r()*25;ellipse(-20+r()*46,y,18+r()*35,.25+r()*.5,'#ffb06177')}restore();
 for(let [i,x,y] of [[0,88,302],[1,68,311],[2,119,286]]){save(x+sin(.18*t)*24,y+3*sin(t+i),-.13,.64+i*.125);let v=4+2.5*cos(t*2+i);outline('M-12 -'+v+'Q-3 -5 0 0Q4 -6 12 -'+v,'#402e3ee0',1.4);restore()}
 restore();
 save();c.globalAlpha=.18+.82*day;c.globalCompositeOperation='screen';ellipse(X,423,80,3,rad(X,423,70,'#ffe76b99','#ffda7700'));glow(X,421,78,'#ffac6164');restore();
 waterLight(X,Y,64,155,'#ffdf86',day);waterLight(371,Y,4,66,'#ffb381',.49);glitter(370,396,5+5*night,'#fff3c6',.68+.3*cos(t*1.8));
 if(p>.92&&p<1.5)glitter(X,416,9,'#ffefa2',night*(.73+.22*sin(t*2)));
 if(!mode&&p===0){save(X,H,0,1,aspect);ring(0,0,39+4*(1+sin(t*1.9)),'#fff9d17d',.65);restore()}
}
// Register the physical object and live details in a common, undistorted frame.
function plate(name,srcY,center,scale,halfBand,shade){
 const im=images[name];if(!im?.complete||!im.naturalWidth)return false;
 const yscale=scale*(mode?1:aspect)*.889;
 let key=[name,center,scale,yscale].join('/'),keyName=name+'Plate';
 if(cache[keyName]?.key!==key){
  let el=canv(1170,2340),z=el.getContext('2d'),w=390*scale,h=halfBand*yscale,x=(390-w)/2,a=im.height*(srcY-halfBand)/780,b=im.height*(srcY+halfBand)/780;
  z.scale(3,3);z.imageSmoothingQuality='high';
  let draw=(x0,x1,dx,dw)=>{
   let sw=x1-x0;
   z.drawImage(im,x0,0,sw,a,dx,0,dw,center-h+.42);
   z.drawImage(im,x0,b,sw,im.height-b,dx,center+h-.42,dw,780-center-h+.42);
   z.drawImage(im,x0,a,sw,b-a,dx,center-h,dw,2*h)
  };
  z.fillStyle=shade;z.fillRect(0,0,390,780);
  draw(0,im.width,x,w);
  if(x>.1){
   const fade=z.createLinearGradient(0,0,390,0);
   [[0,shade],[x/390,shade],[(x+12)/390,shade+'00'],[1-(x+12)/390,shade+'00'],[1-x/390,shade],[1,shade]].forEach(a=>fade.addColorStop(...a));
   z.fillStyle=fade;z.fillRect(0,0,390,780)
  }
  cache[keyName]={key,el};
 }
 c.drawImage(cache[keyName].el,0,0,390,780);return true
}
function pocket(){
 const z=.875,center=mode?432:439;
 if(!plate('vigil',482,center,z,265,'#050f1b'))return;
 let q=sm(p-2),live=mode?1:aspect;
 save(195-6*z,center,0,z,z*live);
 const champagne=lin(-100,-80,76,85,'#ad8f62','#fff5d9','#e4c99b','#c6a270');
 save();c.beginPath();c.arc(0,0,123,0,TAU);c.clip();
 fill(rad(-34,-32,166,'#17314c82','#071a2db8','#041020dc'),-124,-124,248,248);
 ring(0,0,117.2,'#ebd4ac55',.7);
 for(let i=0;i<60;i++){
  save(0,0,TAU*i/60);let main=i%5===0;
  seg(0,-111,0,main?-100:-107,main?'#ffefcf':'#e3d6bca1',main?2.2:.87);
  restore()
 }
 for(let h of [3,6,9])type(''+h,87*sin(h*PI/6),-87*cos(h*PI/6),21,'#f4e6cd',numbers,600);
 const onFace=mode||p>0?2:Math.min(2,Math.floor(t)),count=57+onFace,close=clamp((p-2.29)/.115),a=sm(close);
 const phase=t-Math.floor(t),snap=!mode&&p===0&&t>=1&&t<3&&phase<.16?.067*sin(phase*42)*Math.exp(-phase*18):0;
 shadow('#010810',3,2);
 type(a<.5?'23:59:'+count:'00:00:00',0,46,33,'#fff8e9',numbers,600,144);
 shadow('transparent',0);
 function hand(len,w,angle){
  save(0,0,angle);shadow('#010815ab',2.8,1);
  outline('M0 -'+len+'L'+w+' -'+(len-12)+'L1.7 12L-1.7 12L-'+w+' -'+(len-12)+'Z',null,0,champagne);restore()
 }
 hand(64,4,-.001*(60-count)*(1-a));hand(93,2.5,-.002*(60-count)*(1-a));
 save(0,0,(count-60+a+snap)*TAU/60);
 seg(0,16,0,-108,'#df9571',1.4);dot(0,-106,2,'#ffe4ba');restore();
 dot(0,0,6.8,champagne);dot(0,0,3.2,'#2e373c');
 if(a>0){save();c.globalAlpha=.68*a;glow(0,-106,16,'#ffbf4e86');restore()}
 restore();restore();
 if(!mode&&q>.02){
  let r=seed(2863);save();c.globalAlpha=q;
  for(let i=0;i<65;i++){
   let side=i%2?1:-1,u=(r()+.052*t)%1,x=195+side*(147+r()*60),y=620-411*u;
   c.globalAlpha=q*sin(PI*u)*.75;dot(x,y,r()*.96+.34,'#f7d191')
  }restore()
 }
}
function pearlPetal(x,y,r,rot,alpha){
 save(x,y,rot,r);c.globalAlpha*=alpha;
 outline('M0 -1C-.62 -1 -1.05 -.37 -.84 .2Q-.65 .9 0 1.25Q.95 .7 .97 -.23C.9 -.7 .36 -1.34 .1 -.88Z',null,0,lin(-.85,-1,1,1,'#fff8eb','#e4b7a2','#fff0e7','#c59975'));
 restore()
}
function jewelFlower(k,x,y,phi,scale){
 let a=images.floral;if(!a?.naturalWidth)return;
 save(x,y,phi,scale);let col=['#883729','#205947','#83461b','#193d55'][k];
 shadow('#080803b0',13,8);
 let card=new Path2D();card.moveTo(-82,-130);card.lineTo(59,-130);card.lineTo(82,-107);card.lineTo(82,123);card.quadraticCurveTo(82,130,75,130);card.lineTo(-75,130);card.quadraticCurveTo(-82,130,-82,123);card.closePath();
 outline(card,'#ffda93',1.1,lin(-80,-130,90,111,'#f0dfbc','#fff7e9','#fff5df','#e9cc90'));shadow('transparent',0);
 save();c.clip(card);paper(.44);restore();
 outline('M-73 -121H55L73 -103V121H-73Z','#ab884a',.6);
 const red=lin(-9,0,9,0,'#450d13','#b23936','#5c130c','#c74347','#4a0108');
 ring(0,-107,6,'#a7814a',1.1);dot(0,-107,4.4,'#362215');
 for(let i=-1;i<=1;i+=2){save(0,0,0,i,1);outline('M0 -106C-9 -112 -17 -133 -8 -144C1 -152 9 -133 1 -112','#3b130b',4);outline('M0 -106C-9 -112 -17 -133 -8 -144C1 -152 9 -133 1 -112',red,3.15);restore()}
 petals([0,4,8,1][k],0,-37,122,111,-.07);
 type(['건강','동행','응답','은혜'][k],0,45,27,col,'Serif',600,125);
 seg(-39,75,-9,75,'#b18f53',.5);spark(0,75,5,'#b18f53');seg(9,75,39,75,'#b18f53',.5);
 type('2 0 2 7',0,97,14,col,numbers,600);
 restore()
}
function silken(){
 const scale=mode?.861:.872,ay=mode?1:aspect,center=mode?406:417;
 if(!plate('fortune',400,center,scale,225,'#001419'))return;
 const r=seed(8664),reveal=sm((p-.29)/.51);
 let x=195-2*scale,y=center-114*scale*.889*ay;
 if(p<.9){
  let s=sm(p/.57);
  save();c.globalAlpha=1-sm((p-.35)/.4);glitter(x,y,5,'#ffe6a2',.58+.34*cos(t*2));
  for(let i=0;i<18;i++){
   let v=i/17,u=(t*.26+v*.095)%1;let bx=x+scale*(153*u),by=y+(.87*ay)*(6*sin(u*4)+61*u*u);
   if(!mode)dot(bx,by,(.45+v*.8)*sin(PI*u),'#ffe8ae9c')
  }
  if(s>0){
   let a=x+174*s,b=y-24*sin(s*PI);
   let cord='M'+x+' '+y+'Q'+(x+72*s)+' '+(y+27*s)+' '+a+' '+b;
   outline(cord,'#4c0a18',5.8);outline(cord,'#b63840',4);c.setLineDash([1.6,4.3]);outline(cord,'#ffd98e',1);c.setLineDash([]);glitter(a,b,9,'#ffeabe',s)
  }
  restore()
 }
 if(mode)return;
 if(reveal){save();c.globalAlpha=reveal;fill(rad(193,391,320,'#17101291','#001c23cf','#000d13ea'));restore()}
 let open=sm((p-.17)/.83);
 for(let i=0;i<4;i++){
  const q=sm(p-i),old=sm(p-i-1),age=clamp(p-i-1,0,3);if(q===0)continue;
  let spread=old*(i%2===0?-1:1),xx=195+sin(PI*q)*15+spread*(45+age*8),yy=419+77*(1-q)-50*sin(PI*q)+4*age;
  save();c.globalAlpha=sm(q*2)*(.98-.32*old);jewelFlower(i,xx,yy,spread*.22-.31*(1-q)+.016*sin(.75*t+i),(.38+.62*q-.11*old)*min(1,ay*1.08));restore()
 }
 for(let i=0;i<61;i++){
  let u=(r()+.052*t)%1,phi=TAU*r(),w=95+u*121;
  let a=195+cos(phi)*w,b=386+sin(phi)*w*1.15-51*u;
  if(i%6===1&&open)pearlPetal(a,b,(1+3*r())*open,t*.6+phi,.91*sin(u*PI));
  else if(i%4===0)glitter(a,b,1.4+2.4*r(),'#ffe69a',(.26+.63*open)*sin(u*PI));
  else{save();c.globalAlpha=(.18+.63*open)*sin(u*PI);dot(a,b,r()*.8+.24,'#ffc571');restore()}
 }
}
function skyRay(x,y,len,width,hue,theta,opacity){
 save(x,y,theta);c.globalAlpha*=opacity;
 const l=lin(0,-len,0,len,hue+'00',[.43,hue+'84'],hue,[.57,hue+'84'],hue+'00');
 outline('M0 -'+len+' Q.45 -3 '+width+' 0 Q.3 2 0 '+len+' Q-.25 3 -'+width+' 0 Q-.6 -3 0 -'+len,null,0,l);restore()
}
function stars(){
 // The print and share thumbnail open on the fully revealed landscape.
 const field=sm(p),echo=sm(p-1),first=clamp(p-2),rise=sm(first),glint=sm(first/.27),blaze=sm((first-.09)/.78);
 const X=195, Y=479-89*rise,reflection=sm((first-.23)/.65);
 fill('#010207');if(p<=0)return;
 save();c.globalAlpha=field;house('sanctuary');restore();
 let r=seed(13065);save();c.globalCompositeOperation='screen';
 for(let j=0;j<365;j++){
  let x=12+366*r(),y=40+400*r(),size=.32+pow(r(),3.75)*1.14,phase=r()*TAU,freq=r(),u=r();
  if(j%5===0)y=455-.73*x+(r()-.5)*76;
  let w=sm((p-.58*u-.11*x/390)/.34);
  if(y>448||!w)continue;
  const gain=.72+.26*sin(t*(.52+freq*.7)+phase);
  const h=y+(1-w)*(13+u*19),v=(y<200?.53:1);
  c.globalAlpha=clamp(w*v*gain*(1+.6*sin(PI*w)));dot(x,h,size*(.56+.44*w),j%6?'#d6e5ff':'#ffdfa4');
  if(size>1.01){
    glow(x,h,size*5.6,'#a5c8ff84');
    skyRay(x,h,4.9*size,.77,'#f9fbff',0,.8);skyRay(x,h,3.2*size,.56,'#e5f1ff',PI/2,.75);
  }
 }
 c.globalAlpha=field*.57;
 for(let j=0;j<22;j++){let x=r()*391;glow(x,463-x*.78+r()*36,37+r()*45,'#689fef1a')}
 c.globalAlpha=.7*field;glow(302,543,43,'#ffb9665f');glow(289,508,13,'#ffc16157');
 const a=seed(361);
 for(let j=0;j<121;j++){
  let xx=91+a()*158,yy=570+a()*106,phase=a(),v=sm((p-1-phase*.56)/.44);
  c.globalAlpha=v*(1-(yy-570)/113)*(.42+.38*sin(t*1.1+j));ellipse(xx,yy,.34+a()*2.3,.22+a()*.47,'#d5e7ff')
 }
 if(glint>0){
  const pulse=1-.037*cos(t*1.22),L=(.12+.88*blaze)*pulse;
  c.globalAlpha=glint;
  glow(X,Y,49+116*blaze,'#ffcc7b38');glow(X,Y,22+65*blaze,'#ffd59458');glow(X,Y,9+30*blaze,'#ffe49bba');
  glow(X,Y,5+11*blaze,'#fff3c5f9');
  skyRay(X,Y,L*94,3.4,'#ffe59a',0,.91);skyRay(X,Y,L*60,2.6,'#fff4c4',PI/2,.91);
  for(let k of [-1,1])skyRay(X,Y,L*33,1.5,'#fff6df',PI/4*k,.94);
  skyRay(X,Y,L*63,1.5,'#fffdec',0,.97);skyRay(X,Y,L*45,1.27,'#fffced',PI/2,.97);
  save(X,Y,0,L,L);outline('M0 -34 Q1.2 -4 5 -3 Q10 -1.2 24 0 Q3 1 2 7 L0 37 L-2 7 Q-3 1 -24 0 Q-5 -1 -2 -6Z',null,0,'#fffce7');restore();
  dot(X,Y,5.5*L,'#fffef6');
  c.globalAlpha=.39*glint;glow(X,483,103,'#ffb85d63');
  c.globalAlpha=reflection*.89;
  ellipse(X,567,68,7,rad(X,567,65,'#fff2cf73','#f5cc8800'));
  save(X,564,0,.28,1.25);glow(0,30,102,'#ffd47858');restore();
  let rand=seed(1984);for(let j=0;j<193;j++){
   const f=rand(),x=X+(rand()+rand()-1)*(4+f*26)+sin(t*.84+j)*1.77,y=564+f*134;
   c.globalAlpha=reflection*(1-f*.86)*(.55+.42*sin(t*1.7+j));
   ellipse(x,y,(.44+5.1*rand())*(1-f*.38),.24+rand()*.64,'#ffdea1')}
 }
 restore();
 waterLight(303,566,32,88,'#ffcd81',field*(.21+.07*cos(.79*t)))
}

function threadScene(){house('velvet');deluxeThread()}
function present(){
 const q=sm(p),r=seed(26891);
 photo('parcel',428);if(q===0){mist(21);glitter(194,439,7,'#fff5b9',.57+.4*sin(t*2.5));glitter(154,278,6,'#ffd591',.45+.42*sin(1.7*t));}
 if(q>0){save();c.globalAlpha=q;fill('#03170fed');glow(196,395,259,'#455832c9');restore()}
 if(p>0&&p<1){
 save(195,390);c.globalAlpha=sin(PI*q);for(let s of [-1,1]){save(0,0,0,s,1);let d=46+q*236,v=-123*q;let path='M0 -7 C50 -95 90 80 '+d+' '+v+'L'+(d+8)+' '+(v+23)+' C90 114 49 -82 0 9Z';outline(path,'#ffdf9b',.7,lin(0,0,221,-60,'#af6628','#ffe8a3','#9d501d','#ffdd84','#ad6936','#ffdd96'));restore()}restore();
 for(let i=0;i<74;i++){let angle=r()*TAU,v=42+207*r();let x=195+sin(angle)*v*q,y=389+cos(angle)*v*q-162*q+q*q*85;glitter(x,y,2+5*r(),'#ffd498',sin(PI*q))}}
 if(q){save(195,397+(1-q)*62,-.23*(1-q),.53+.47*q,(.53+.47*q)*(mode?1:aspect));c.globalAlpha=q;
 for(let j=3;j>=0;j--){save(0,0,(j%2?-1:1)*j*.035);shadow('#01090699',12,7);fill(j?'#d1b791':lin(-143,-153,150,150,'#fff5e2','#fffaf0','#f6e6ca'),-142,-154,284,308);restore()}
 save();c.beginPath();c.rect(-142,-154,284,308);c.clip();paper(.36);restore();
 edgework(-132,-144,264,288,'#b89660');let k=sheet;
 petals(k,0,-75,121,119,-.04);
 type((k+1)+'월',-91,-108,17,'#954635','Serif',600);
 type('2027',92,-108,18,'#966732',numbers,600);
 type(months[k][0],0,9,32,'#254332','Ink');
 seg(-29,35,-8,35,'#c09a52',.7);spark(0,35,5,'#af7d2f');seg(8,35,29,35,'#c09a52',.7);
 months[k][1].split('\n').forEach((txt,i)=>type(txt,0,67+i*27,16,'#38291e','Serif',500,243));
 restore()}
}
function edgework(x,y,w,h,col){
 save(x,y);c.strokeStyle=col;c.lineWidth=.68;c.strokeRect(0,0,w,h);
 for(let u of [0,1])for(let v of [0,1]){save(w*u,h*v,0,1-u*2,1-v*2);outline('M0 27 Q12 26 11 12 Q26 12 27 0M4 27H10V18H18V10H27V4',col,.62);spark(6,6,3,col);restore()}restore()
}


function daybook(){
 const img=images.stationery;if(!img?.naturalWidth)return;
 c.drawImage(img,0,0,img.width,320,0,0,390,204);
 c.drawImage(img,0,1210,img.width,img.height-1210,0,616,390,164);
 c.drawImage(img,0,320,img.width,890,0,203,390,414);
 fill(lin(0,0,0,780,'#0f0603cb',[.068,'#190708b6'],[.27,'#4b231100'],[.81,'#1f060000'],[.925,'#210e059e'],'#170500be'));
 const red='#932e23',ochre='#a27633',deep='#213e38',q=p%1,k=Math.floor(p);
 function numerals(i){
 let tone=i?red:deep;
 save(194,414);c.globalCompositeOperation='multiply';
 type(i===2?'2027':'2026',0,-109,23,tone,numbers,600);
 for(let j of [-1,1]){seg(36*j,-108,88*j,-108,ochre,.55);spark(j*95,-108,4,ochre)}
 type(i===2?'J A N U A R Y':'D E C E M B E R',0,-84,14,tone,numbers,600);
 type(['31','32','1'][i],0,-25,113,tone,numbers,500,191);
 type(['12월 31일  ·  목요일','12월 32일  ·  선물 같은 하루','1월 1일  ·  금요일'][i],0,34,14.8,tone,'Serif',600);
 if(i===1){
 type('고맙다는 말,',0,74,25,'#562319','Ink');type('조금 더 오래 하고 싶었어요.',0,103,23,'#562319','Ink',400,257);petals(1,-113,-9,49,73,-.22);petals(1,116,-11,49,73,.95)
 }else{
 for(let j of [-1,1]){save(0,0,0,-j,1);petals(i===2?0:11,-54,83,73,83,.78);seg(-125,62,-95,62,ochre,.7);restore()}
 }
 restore()
 }
 numerals(q?k+1:k);
 if(q>0){
  // One flat scan per date. Keep the rings and their punched holes on the binding.
  const X=31,Y=276,W=326,H=281,R=2,N=82;
  let leaf=cache.leaf;
  if(!leaf||leaf.index!==k||leaf.art!==img){
   const face=canv(W*R,H*R),back=canv(W*R,H*R),ctx=c;
   try{
    c=back.getContext('2d');c.scale(R,R);c.translate(-X,-Y);
    c.drawImage(img,0,320,img.width,890,0,203,390,414);
    c.drawImage(img,88,720,910,14,X,Y,W,6);
    c=face.getContext('2d');c.scale(R,R);c.translate(-X,-Y);c.drawImage(img,0,320,img.width,890,0,203,390,414);
    c.lineCap=c.lineJoin='round';numerals(k);
    c=back.getContext('2d');c.globalAlpha=.089;c.drawImage(face,X,Y,W,H);
    c.globalAlpha=1;fill(lin(X,Y,X+W,Y+H,'#fff4d322','#e6bd8144'),X,Y,W,H);
   }finally{c=ctx}
   leaf=cache.leaf={art:img,index:k,face,back};
  }
  // Integrate unit tangents along the paper. The corner lifts first, the
  // bend travels up the leaf, then the free edge follows it over the wire.
  const spline=knots=>{
   const z=q*(knots.length-1),i=Math.floor(z),u=z-i,a=knots[i],b=knots[i+1],
    v=(b-(knots[i-1]??a))*.5,w=((knots[i+2]??b)-a)*.5;
   return mix(a,b,sm(u))+u*(1-u)*(v*(1-u)-w*u);
  };
  const hinge=spline([0,.018,.095,.24,.55,1.18,2.26,3.35,4.27,4.91,5.1]),
   tip=spline([0,1.18,2.3,2.82,3.04,3.21,3.39,3.6,3.99,4.57,5.17]),
   start=.72-.92*sm(q/.57),span=.35+.61*sm(q/.51),
   tilt=spline([0,10,24,30,28,19,10,2,-5,-3,0]),
   roll=sm((q-.36)/.37),y0=Y-27*roll,ds=H/N;
  let y=y0,z=0,edge=0,rows=[],high=0;
  for(let i=0;i<=N;i++){
   const u=i/N,theta=hinge+(tip-hinge)*sm((u-start)/span);
   if(i){
    const a=(theta+rows[i-1].theta)*.5;
    y+=ds*cos(a);z+=ds*sin(a);
   }
   const zoom=1/(1-z/1710),x=194-z*.032,half=W*.5*zoom,twist=tilt*u*(.24+.76*u);
   rows.push({x:x-half,r:x+half,y:y+twist*.5,b:y-twist*.5,z,theta});
   if(y>(rows[edge].y+rows[edge].b)*.5)edge=i;
   high=max(high,z);
  }
  const end=rows[N],rim=rows[edge],lift=sm(q/.105),away=sm((q-.64)/.255);
  function contour(a,b){
   const path=new Path2D();path.moveTo(rows[a].x,rows[a].y);
   for(let j=a+1;j<=b;j++)path.lineTo(rows[j].x,rows[j].y);
   for(let j=b;j>=a;j--)path.lineTo(rows[j].r,rows[j].b);
   path.closePath();return path;
  }
  // Moving contact shadow under the bend, plus softer light lost to the raised sheet.
  save();c.beginPath();c.rect(28,258,332,305);c.clip();
  c.globalAlpha=lift*(1-away);
  fill(lin(0,258,0,570,'#38190000',[.13,'#38190074'],[.55,'#37190736'],'#6c401000'),28,258,332,305);
  if(edge){
   save();c.beginPath();c.rect(26,276,340,300);c.clip();c.translate(1.8+high*.048,1+high*.067);
   shadow('#421b08cf',2.2+high*.12,2);c.fillStyle='#3e200c48';c.fill(contour(0,edge));restore();
  }
  restore();
  save();
  // On its return the page disappears under the leather backboard.
  if(q>.64){c.beginPath();c.rect(-20,-80,430,330);c.clip()}
  function surface(a,b,back){
   if(a>=b)return;
   const shape=contour(a,b),src=back?leaf.back:leaf.face;
   save();
   if(back&&q<.64){
    save();c.globalAlpha=lift*(1-sm((q-.47)/.17));
    shadow('#361303a0',5+high*.058,6+high*.026);
    c.fillStyle='#c7aa7b';c.fill(shape);restore();
   }
   c.clip(shape);c.fillStyle=back?'#f2dfbe':'#fbeed9';c.fill(shape);
   // Slanted strips share both edges. Subpixel overlap avoids hairline cracks.
   for(let j=a;j<b;j++){
    const A=rows[j],B=rows[j+1],w=A.r-A.x,h=A.b-A.y,
     dx=(B.x+B.r-A.x-A.r)/2,dy=(B.y+B.b-A.y-A.b)/2;
    if(abs(dy)<.04)continue;
    const bleed=min(5,.61/abs(dy)),lo=min(j,bleed),hi=min(N-1-j,bleed);
    c.save();c.transform(w/W,h/W,dx,dy,A.x,A.y);
    c.drawImage(src,0,(j-lo)*ds*R,W*R,(1+lo+hi)*ds*R,0,-lo,W,1+lo+hi);
    c.restore();
   }
   const A=rows[a],B=rows[b],L=(B.y+B.b-A.y-A.b)*.5;
   if(abs(L)>.15){
    const skew=((A.y-A.b)+(B.y-B.b))/(A.r-A.x+B.r-B.x);
    const g=lin(194,(A.y+A.b)*.5,194+L*skew,(B.y+B.b)*.5);
    for(let j=a;j<=b;j++){
     const S=rows[j],u=clamp((S.y+S.b-A.y-A.b)*.5/L),
      n=sin(S.theta),shade=back ? .085+.33*max(0,-n)+.345*max(0,n)**3 : .36*n*n,
      shine=back ? .28*Math.exp(-((S.theta-2.16)**2)/.095):.13*Math.exp(-((S.theta-.52)**2)/.05);
     g.addColorStop(u,shine>shade?'rgba(255,254,231,'+(shine-shade)*lift+')':'rgba(99,49,14,'+(shade-shine)*lift+')');
    }
    fill(g,-20,-90,440,685);
    if(back){
     c.globalAlpha=lift*.73;
     fill(lin(15,0,370,0,'#ffffeb4d',[.27,'#ffffef09'],[.76,'#783c0f04'],'#6f370c47'),-20,-90,440,685);
    }
   }
   restore();
  }
  surface(0,edge,false);surface(edge,N,true);
  function lip(S,amount){
   if(amount<.002)return;
   save();c.globalAlpha=amount;
   seg(S.x,S.y+.54,S.r,S.b+.54,'#7b4c2d',.83);
   seg(S.x,S.y-.22,S.r,S.b-.22,'#fff9e9',.75);restore()
  }
  if(edge>0&&edge<N)lip(rim,lift*.82);
  lip(end,lift);
  restore();
  // Re-expose the actual brass loops rather than projecting them onto the moving leaf.
  save();c.beginPath();
  if(edge<N){
   const yAt=(S,x)=>S.y+(S.b-S.y)*(x-S.x)/(S.r-S.x)-(S===rim?24*sm((q-.53)/.12):0);
   c.moveTo(0,-100);c.lineTo(390,-100);c.lineTo(390,yAt(end,390));c.lineTo(0,yAt(end,0));c.closePath();
   c.moveTo(0,yAt(rim,0));c.lineTo(390,yAt(rim,390));c.lineTo(390,600);c.lineTo(0,600);c.closePath();
   c.clip();c.beginPath()
  }
  for(const x of [89,101.5,188.4,201.8,287.8,301]){
   c.moveTo(x-3.1,275);c.lineTo(x-3.1,244);c.quadraticCurveTo(x,238,x+3.2,244);
   c.lineTo(x+3.2,275);c.arc(x,275,4.4,0,PI);c.closePath();
  }
  c.clip();c.drawImage(img,0,320,img.width,890,0,203,390,414);restore();
  if(end.b<250){
   save();c.globalAlpha=sm((250-end.b)/74);
   fill(lin(0,0,0,250,'#170c0a8f',[.61,'#24130baf'],'#21130400'),0,0,390,250);restore()
  }
 }
 const glint=1-sm((q-.32)/.06)+sm((q-.6)/.10);
 glitter(185,243,3.4,'#ffde92',glint*(.57+.35*sin(2*t)));glitter(302,256,3.4,'#fff6ba',glint*(.4+.36*sin(1.46*t)));
}

function snowfall(){
 house('village');let r=seed(654);
 for(let [x,y,rad] of [[269,276,21],[201,436,22],[50,521,38],[310,406,15],[99,524,18]]){
 save();c.globalCompositeOperation='screen';glow(x,y,rad*(1+.09*sin(x+1.5*t)),'#ffac4196');restore()}
 for(let i=0;i<141;i++){let a=r()**2,z=a*1.75+.45,x=r()*406-9+19*sin(.48*t+i),y=(r()*780+t*(13+z*12))%780;dot(x,y,z,'#fffdf4c2');if(i%8===0)glow(x,y,4*z,'#f1f6ff51')}
 if(p<1){save();c.globalAlpha=1-sm(p);c.drawImage(ice,0,0,390,780);restore()}
 if(p>.2&&p<1.9){save(195,249,-.06);shadow('#071e5dae',6,3);c.globalAlpha=sm((p-.2)*2)*(1-sm((p-1.2)*1.4));type('올해 참 고마웠어요.',0,0,36,'#fffcf0','Ink');restore()}
 if(!mode&&p===1){save(209,455);glow(0,0,52,'#ffb455a6');flake(0,0,23+.9*cos(t),t*.16,'#fff9e1');restore()}
 if(!mode&&p===0){let x=194+47*sin(1.6*t),y=408+24*sin(3.2*t);glow(x,y,38,'#e6fcff87');glitter(x,y,9,'#fff',.9)}
}
function frostInit(){
 let old=c;c=ice.getContext('2d');c.setTransform(2,0,0,2,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,390,780);
 fill(rad(196,403,285,'#c5daea54','#b4d8e997','#bcdbeecc','#8bacd6ad'));let r=seed(532);
 function fern(x,y,l,a,hue){save(x,y,a);let d=0;
 for(let i=0;i<27;i++){
 let u=i/27,t0=sin(u*2.6)*.13*l,x1=l*u;
 seg(x1-l/27,d,x1,t0,hue,1-u*.8);d=t0;
 for(let side of [-1,1]){let z=(1-u)*l*(r()*.12+.27);save(x1,d,.65*side);seg(0,0,z,0,hue,.72);
 for(let m=1;m<8;m++){let b=z*m/9,e=(z-b)*r()*.62;seg(b,0,b+e,e*side,hue,.43);seg(b,0,b+e,-e*.83*side,hue,.45)}restore()}
 }restore()}
 for(let j=0;j<42;j++){let f=j%2;fern(f?398:-8,r()*820,24+100*r(),(f?PI:0)+r()*2-1,'#ffffff66')}
 for(let i=0;i<1820;i++){let x=r()*390,y=r()*780,z=r()*r()*3.5;if(i%38===0)flake(x,y,5+z*6,r()*3,'#f4fbff83');else dot(x,y,z,'#e9ffff59')}
 paper(.33);c=old
}

function borderFrame(){
 let colors=lin(14,13,373,763,'#efd7949c','#fffacc2f','#dbad5136','#ffecba7c');
 save();c.strokeStyle=colors;c.lineWidth=.6;c.strokeRect(10,10,370,760);for(let i of [0,1])for(let j of [0,1]){
 save(i?380:10,j?770:10,0,1-i*2,1-j*2);outline('M0 24C0 12 2 7 8 7Q16 8 16 1M24 0C12 0 7 2 7 8Q8 16 1 16','#f6db9196',.72);restore()}restore()
}
function paintedPaper(x,y,w,h){save(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();paper(.34);restore()}
function confetti(){
 for(let j=0;j<5;j++){let x=180+136*sin(j*5.4+1.64*t)*p,y=340+87*cos(j*.8+t)-p*79;glitter(x,y,5,'#ffd8b0',.35*sin(t+j)+.48)}
}
function fireworks(){
 house('harbor');let r=seed(2971);save();c.globalCompositeOperation='screen';for(let i=0;i<76;i++){
 let x=r()*390,y=430+83*r();dot(x,y,.36+.7*sin(i+3*t),'#ffecc9bc')}
 restore();for(let j=0;j<3;j++){waterLight([124,291,240][j],518,12,111,['#ffe5ae','#ffdb82','#ffa2c9'][j],.54)}
 for(let i=0;i<3;i++){
 let f=mode?[.44,.39,.57][i]:(.32+.315*i+.255*t)%1,x=[62,303,206][i],y=[271,299,375][i];
 if(f<.12){let a=f/.12,h=457-a*(457-y);seg(x,h,x,h+65,lin(x,h,x,h+65,'#ffe192','#ffc25300'),1.5);glitter(x,h,4);continue}
 let z=p>4.1&&i===2?32:[87,112,67][i];burst(x,y,(f-.12)/.88,z,[0,3,2][i]);if(f>.23&&f<.77&&i!==2)burst(x,y,(f-.23)/.66,z*.65,[3,0,1][i]);
 }
 for(let q of bursts){
 let f=clamp((t-q.t)/1.88);if(!mode&&f<1){burst(q.x,q.y,f,133,q.k);waterLight(q.x,519,34,124,['#ffe399','#fe9490','#bbdcff','#ffa4bd','#abe6ef'][q.k],sin(f*PI))}}
 if(p>4.1||mode==='post'){
 save();c.globalCompositeOperation='lighter';let pts=cache.fw;
 if(!pts){let el=canv(335,140),ctx=el.getContext('2d');ctx.font='600 139px Numeral';ctx.textAlign='center';ctx.fillText('2027',167,110,307);let buf=ctx.getImageData(0,0,335,140).data;pts=[];for(let y=3;y<140;y+=2.9)for(let x=4;x<335;x+=2.9)if(buf[(Math.round(y)*335+Math.round(x))*4+3]>90)pts.push([27+x+r()*1.6,250+y+r()*1.6]);cache.fw=pts}
 let a=mode?1:sm((p-4.1)*1.25);c.globalCompositeOperation='source-over';c.globalAlpha=a;for(let [x,y] of pts){let z=1.34+.48*cos(t*3+x*y);dot(x,y,z*2.6,'#ffa1402b');dot(x,y,z,'#ffebba');if(r()<.012)glitter(x,y,3,'#ffecae',a*.84)}restore()
 }
}


// Control points measured on the actual 390 × 780 river image. Each point is the hull contact line.
const channelPath=[
 [195,469,1,.44],[212,438,.84,.86],[222,412,.665,1.34],[217,392,.504,1.87],
 [199,375,.365,2.16],[176,363,.254,2.28],[162,357.4,.170,1.66],
 [177,352.4,.121,.85],[202,348.8,.094,.57],[227,345.4,.072,.79]
];
function alongRiver(v){
 const N=channelPath.length-1,f=clamp(v)*N,j=min(N-1,Math.floor(f)),m=f-j;
 const a=channelPath[max(0,j-1)],b=channelPath[j],d=channelPath[j+1],e=channelPath[min(N,j+2)];
 const interp=k=>b[k]+.5*m*((d[k]-a[k])+m*((2*a[k]-5*b[k]+4*d[k]-e[k])+m*(3*(b[k]-d[k])+e[k]-a[k])));
 return [interp(0),interp(1),interp(2),interp(3)]
}
function riverClip(){
 if(!cache.banks)cache.banks=new Path2D('M199 342 Q238 341 271 342 L248 347 L210 356 Q252 362 390 369 L390 780 L0 780 L0 389 L39 385 L104 375 L99 358 L82 353 L78 349 L172 347 Z');
 c.clip(cache.banks)
}
function voyage(){
 const fold=sm(p),open=sm((p-2.22)/.78),release=clamp(p-3),vel=sm(release/.14),q=release-sin(TAU*release)*.128;
 const [trackX,trackY,size,direction]=alongRiver(q),contact=sm((p-2.76)/.24),ay=mode?1:aspect;
 house('river');
 save();c.globalAlpha=clamp(.58-.32*open-.26*q);fill(lin(0,220,0,660,'#182238a0','#1222449e','#0e1e36be'));restore();
 if(q){save();c.globalAlpha=q;glow(188,253,102,'#ffac5e9a');dot(188,249,17,'#fff3ca');restore()}
 const r=seed(811);
 save();riverClip();
 for(let i=0;i<127;i++){
  let d=r(),x=196+(r()-.5)*(89+d*311)+sin(t*.65+i)*(1+d*3),y=343+d*318+sin(t*1.3+i)*.9,w=(2+10*d)*r();
  save(x,y);c.globalAlpha=.095+(.12+.12*sin(i+t*1.4))*(1-d*.48);seg(-w,0,w,0,'#fff2cf',.4+d);restore()
 }
 restore();
 const wave=t*1.59,roll=.015*sin(wave+.4)+.009*sin(2.7*t+1.7);
 const X=trackX+size*2*sin(t*.7),
 baseY=425+1.8*sin(wave)*(1-open)+ay*(65.5*fold+.5*open-11*sin(open*PI)-(p>=2.221?22:0))+open*3.5*Math.exp(-8*(1-open))*sin((open-1)*16),
 Y=trackY+(baseY-469)*size+open*size*(1.7*sin(wave)+.65*sin(2.85*t));
 const tilt=mix(-.065*(1-fold),roll,fold),yaw=(direction+sin(t*.63)*.027)*open,el=open*(.388-.27*q+.016*sin(t*1.37));

 const sy=sin(yaw),cy=cos(yaw),se=sin(el),ce=cos(el);
 const point=([x,y,z])=>{let u=x*cy+z*sy,v=z*cy-x*sy,k=770/(770-(v*ce+y*se)*size);return [u*k,(v*se-y*ce)*k]};
 const poly=(a,f,stroke,width=.55)=>{
  let h=new Path2D();a.forEach(([x,y],i)=>i?h.lineTo(x,y):h.moveTo(x,y));h.closePath();outline(h,stroke,width,f);return h
 };
 const line=(a,b,col,w=.75)=>seg(...a,...b,col,w);
 const blend=(a,b,v)=>a.map((x,i)=>mix(x,b[i],v));
 const shade=(a,b,...cols)=>lin(...a,...b,...cols);
 if(!cache.voyageFiber){
  let tile=canv(480,480),g=tile.getContext('2d'),rng=seed(14896),d=g.createImageData(480,480);
  for(let i=0;i<d.data.length;i+=4){d.data.set(rng()<.55?[119,68,32,Math.floor(rng()*23)]:[255,252,232,Math.floor(rng()*48)],i)}
  g.putImageData(d,0,0);
  for(let i=0;i<2450;i++){
   let x=rng()*480,y=rng()*480,k=rng()*PI,h=rng()*13+1;
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+cos(k)*h*.6,y+sin(k)*h*.6+1,x+cos(k)*h,y+sin(k)*h);
   g.strokeStyle=i%3?'#fffafe4d':'#693d2118';g.lineWidth=.4+rng()*.9;g.stroke()
  }
  cache.voyageFiber=tile
 }
 function fibers(h,a=1){save();c.clip(h);c.globalAlpha*=a;c.scale(.405,.405);fill(c.createPattern(cache.voyageFiber,'repeat'),-585,-455,1170,930);restore()}
 function face(A,a,b,...cols){let h=poly(A,shade(a,b,...cols),cols[1]||cols[0],.49);fibers(h);return h}
 function cast(h,a,b,o,d=12){
  let dx=b[0]-a[0],dy=b[1]-a[1],m=d/Math.hypot(dx,dy),x=-dy*m,y=dx*m;
  if((o[0]-a[0])*x+(o[1]-a[1])*y<0){x=-x;y=-y}
  save();c.clip(h);fill(lin(...a,a[0]+x,a[1]+y,'#40202862','#7945291a','#81552700'),-220,-175,440,265);restore()
 }
 if(p<2.221){
  save(X,Y,tilt,size,size*ay);
  const h=131,w=109,l=-h*fold,bot=l+h;
  const L=[-w,l],R=[w,l],C=[0,l],A=[-w,bot],B=[w,bot];
  if(p<1){
   shadow('#05173065',16,10);let page=poly([L,R,B,A],lin(-62,l,42,bot,'#ecd4b0','#fff8eb','#f6e2c3'));shadow('transparent',0);
   fibers(page);save(0,l);c.beginPath();c.rect(-w,0,218,h);c.clip();
   edgework(-99,-121,198,242,'#ae7446');petals(11,0,54,144,125,-.21);restore();
   fill(lin(0,l,0,l+max(1,h*fold),'#673a1836','#5b280900'),-w,l,2*w,h*fold);
   let a=fold*PI,front=cos(a)>0,v=sin(a),d=-cos(a),k=1/(1-v*h/770),ph=d*h*k;
   if(abs(ph)>.01){
    save(0,l);let flap=poly([[-w,0],[w,0],[w*k,ph],[-w*k,ph]],lin(0,0,0,ph,...(front?['#efdabb','#fff8eb','#f8e9cf']:['#e8cfaa','#fff8e7','#f3dfbf'])));
    save();c.clip(flap);fill('rgba(100,55,28,'+(.19*v)+')',-150,-156,300,312);
    save(0,0,0,(k+1)/2,abs(ph)/h);
    if(front){
     edgework(-99,-121,198,242,'#ae7446');type('2026',0,-58,47,'#8b4027',numbers);seg(-30,-24,-7,-24,'#ab6539',.7);seg(7,-24,30,-24,'#ab6539',.7);spark(0,-24,5,'#ad6934')
    }else{
     seg(0,0,0,h,'#b8936e7d',.55);seg(.72,0,.72,h,'#fffef0',.8);
     petals(1,0,68,97,75,-.18,.78);edgework(-100,8,200,115,'#be9461')
    }
    restore();restore();fibers(flap);line([-w,0],[w,0],'#fff6df',.9);restore()
   }
  }else{
   const band=sm((p-2)/.22),flap=PI*band;
   const base=bot-22,ya=base+22*cos(flap),K=1/(1-22*sin(flap)/770),corner=[-w,base],right=[w,base];
   let angle=[sm((p-1)/.78),sm((p-1.22)/.78)];
   function folded(k){let a=angle[(k+1)/2]*PI,dx=w*(1+cos(a))/2,v=w*sin(a)/Math.SQRT2,z=1/(1-v/770);return [k*dx*z,(base-dx)*z]}
   let left=folded(-1),rightTop=folded(1);
   shadow('#05173062',15,10);let f=poly([C,right,...(band?[]:[B,A]),corner],lin(-50,l,25,bot,'#eed6af','#fff8e7','#f3dfbf'));shadow('transparent',0);
   fibers(f);
   save();c.clip(f);seg(0,l,0,bot,'#b8936e7d',.55);seg(.72,l,.72,bot,'#fffef0',.8);petals(1,0,l+68,97,75,-.18,.78*(1-sm((p-1.6)*2.5)));edgework(-100,l+8,200,115,'#be9461');restore();
   for(let k of [-1,1]){
    let v=k<0?left:rightTop,b=k<0?corner:right,a=angle[(k+1)/2];
    if(a>.5){save();c.clip(f);shadow('#4f2c1d86',9*(1-a)+2,1.8);poly([C,b,v],'#ad8355');restore()}
    let tri=face([C,b,v],C,v,...(a<.5?['#f7e8ca','#fbe9cf','#ebc895']:k<0?['#f1d1a5','#fff6e5','#ffefcf']:['#e2be92','#f4dfbe','#c79e76']));
    if(a<.5){save();c.clip(tri);edgework(-100,l+8,200,115,'#be9461');restore()}
    line(C,b,'#fffbec',.88);line(C,v,'#fff8e4',1)
   }
   if(band){
    let D=[-w*K,ya*K],E=[w*K,ya*K];shadow('#663d2a54',5,1);
    face([corner,right,E,D],corner,E,'#fff3dd','#f5e4ca','#fff6de');shadow('transparent',0);line(D,E,'#fff8ec',1)
   }
  }
  restore();return
 }
 const u=open,wide=sm((p-2.3)/.65),lift=sm((p-2.46)/.52);
 const h=mix(109,124,u)+12*sin(PI*u),W=mix(109,153,lift)-16*sin(PI*u),Z=wide*60;
 const top=point([0,h,0]),foot=point([0,0,0]);
 const points=k=>[point([W*k,22+56*lift,0]),point([k*(109-19*wide),0,0]),point([0,0,46*wide]),point([0,22+14*lift,Z])];
 const [left,bl,bm,rim]=points(-1),[right,br]=points(1);
 const back=point([0,22+14*lift,-Z]),backFoot=point([0,0,-46*wide]),rearL=bl,rearR=br;
 const eL=bl,eR=br,ridge=point([0,0,32*wide]),crease=point([-1*wide,1,32*wide]);
 const cross=(a,b,d)=>(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]);
 const half=sm(wide*2.4);
 function leftRim(){
  let panel=face([left,back,backFoot,rearL],left,backFoot,'#fffae7','#fae7c3','#d4ae89');cast(panel,back,backFoot,left,12);
  line(left,back,'#fffce9',1.4);line(left,rearL,'#fee4bf',.9);line(rearL,backFoot,'#be927c',1)
 }
 function boatMesh(){
  // The far gunwale and folded pocket sit behind the raised centre.
  let s=face([left,back,right,rearR,backFoot,rearL],back,backFoot,'#fff1c4','#cca379','#7b513e');
  face([left,back,backFoot,rearL],left,backFoot,'#fff4d3','#dea773','#835242');
  cast(s,back,backFoot,right,14);
  if(cross(right,rim,br)>0){face([right,rim,bm,br],right,bm,'#fff6e0','#d9ae87','#97674c');line(right,rim,'#fff4db',1.2)}
  line(left,back,'#fffcec',1.5);line(back,right,'#fffce6',1.5);
  if(cross(top,eR,ridge)>0){
   let rt=face([top,eR,ridge],ridge,eR,'#956653','#c39879','#ffe3aa');cast(rt,ridge,eR,top,42*wide+1);line(top,eR,'#fff3cf',1.3)
  }
  if(cross(top,eL,backFoot)>0){
   face([top,eL,backFoot],backFoot,eL,'#976453','#e2bf8c','#fee7b8');line(top,backFoot,'#ffecc6',1)
  }
  const lt=face([top,ridge,eL],eL,ridge,'#e7b888','#fff5dc','#ffebc9');
  cast(lt,eL,ridge,top,44*wide+1);
  line(top,crease,'#9d6f5280',1.45);line(top,ridge,'#fffbe7',1);
  line(top,eL,'#fffee9',1.2);
  const flapR=blend(bm,bl,.52*half);

  let a=face([left,rim,bm,bl],left,bm,'#fffbf1','#fff6e6','#e6c39d');
  cast(a,bl,bm,rim,12);
  if(cross(right,rim,br)<0){
   let b=face([right,rim,flapR,bm,br],right,bm,'#fff8e5','#f1d9b9','#cfa883');
   cast(a,rim,flapR,left,10);line(right,rim,'#fffbec',1.45);line(rim,flapR,'#fff5db',1);
   line(bm,br,'#e5af83',.8);
  }
  line(bl,bm,'#e5af83',.8);
  if(cross(left,back,rearL)<0)leftRim();
  line(left,rim,'#fffef3',1.5);line(bl,left,'#fff7dd',.85);
  if(cross(left,back,rearL)<0)line(left,rearL,'#fff0d6',1.25)
 }
 if(release>0){
  save();riverClip();
  for(let i=0;i<55;i++){
    const u=i/55,d=q-u*.195;if(d<0)continue;
    const [px,py,w,h]=alongRiver(d);
    for(let k of [-1,1]){
     let side=(36+u*73)*k*w,x=px+side*sin(h)-cos(h)*(17+u*34)*w+sin(4*t+i*3)*2*w,
     y=py+(16+u*12)*w+.16*side*cos(h)+sin(2*t+i)*1.6*w;
     c.globalAlpha=vel*(1-u)*(1-sm((release-.8)/.2))*(.26+.21*sin(t*2.3+i*4.3));
     seg(x,y,x+(2+5*sin(i*5))*w,y-.25,'#ffe4bb',.2+w*(.45+r()))
    }
  }restore()
 }
 if(contact){
  save();riverClip();c.translate(X,Y);c.scale(size,size*ay);c.globalAlpha=contact;

  const deep=max(bl[1],bm[1],br[1]),mid=blend(foot,bm,.52),slant=-.34*sin(2*yaw);
  save(mid[0],mid[1],slant,1-.27*sy,.27);glow(0,0,141,'#111628e0');restore();
  let plane=cache.voyageMirror||(cache.voyageMirror=canv(400,230)),g=plane.getContext('2d'),old=c;c=g;g.setTransform(1,0,0,1,200,156);g.clearRect(-200,-156,400,230);g.lineJoin='round';boatMesh();c=old;
  for(let i=0;i<95;i+=1.31){
   let u=i/95,a=sin(2.5*t+.18*i)+sin(.82*i-1.8*t)+sin(i*1.957+t);
   c.globalAlpha=contact*(1-u)**1.8*(.31+.115*sin(i+t*1.2)+.07*sin(.73*i-1.68*t));c.drawImage(plane,0,156+deep-3-i*1.57,400,2.25,-200+a*(1.75+u*8),deep-5+i,400,1.34)
  }
  for(let j=0;j<4;j++){
   let f=(.25*j+t*.27)%1;c.globalAlpha=contact*(1-f)*.48;
   for(let k=0;k<4;k++){
    let start=.07+k*1.57+sin(t*.41+j)*.23;
    c.beginPath();c.ellipse(mid[0]-7*f,mid[1]+6,76+f*76,20+f*29,slant*.31,start,start+1.1+.25*sin(k+t*.85+j));
    c.lineWidth=.48+.33*sin(t+2*k+j);c.strokeStyle='#ffe8c4';c.stroke()
   }
  }
  restore()
 }
 save(X,Y,tilt,size,size*ay);boatMesh();
 if(contact){
  c.globalAlpha=contact*.9;
  for(let i=0;i<28;i++){
   let j=(i/28+t*.065)%1,edge=j<.5?blend(bl,bm,j*2):blend(bm,br,j*2-1);
   let [x,y]=edge;y+=sin(i*2.17+t*2.4)*1.2+1;
   let rr=1+1.6*(1+cos(i*12+t*2));
   seg(x-rr,y,x+rr,y,'#ffedc883',.6+.33*sin(i+t))
  }
 }
 restore()
}

const scenes=[null,daybook,sunrise,silken,pocket,snowfall,threadScene,fireworks,present,voyage,stars];
function paint(context,n,position,seconds,kind=''){
 c=context;p=position;t=seconds;id=n;mode=kind;save();c.lineCap='round';c.lineJoin='round';
 if(n<=10)fill(books[n].color);scenes[n]();
 if(!kind&&n<=10){let hot=n===1||n===8;let dark=hot?'#110904':'#041024'; if(n!==10||position>0)fill(lin(0,0,0,780,dark+'45',[.16,dark+(n===4?'61':n===5?'81':'38')],[.26,dark+(n===4?'38':'15')],[.32,dark+'00'],[.73,dark+'00'],[.89,dark+'75'],dark+'83'));borderFrame();}restore()
}
const poses=[0,0,0,0,0,2,0,0,0,3,3],lastPos=[0,2,2,0,3,2,2,5,0,3,3];
function miniature(n,end=false){
 let a=canv(1170,2340);let ctx=a.getContext('2d');ctx.scale(3,3);paint(ctx,n,(end?lastPos:poses)[n],3.8,end?'post':'cover');return a
}
const defaultSignature='이창범 목사 올림';

function baseStill9(n,g,sign=defaultSignature){
 if(n>10)return pressLetter(n,g,sign);
 const out=canv(1170,2070),a=miniature(n,true);c=out.getContext('2d');c.scale(3,3);
 let y=[0,215,185,225,227,205,196,186,204,234,244][n];
 c.drawImage(a,0,y*3,1170,1170,0,0,390,390);a.width=0;
 let r=seed(2524);save();let edge=new Path2D('M0 700L0 367');for(let i=0;i<391;i+=2)edge.lineTo(i,367+sin(i*.019)*2.5+r()*2.2);edge.lineTo(391,700);edge.closePath();c.clip(edge);
 fill(lin(0,366,0,690,'#fffaf0','#f9f2df'));paper(.35);petals([0,11,3,1,0,11,2,9,0,8,1][n],12,654,119,142,-.55,.34);petals([0,11,3,1,0,11,2,9,0,8,1][n],375,650,116,140,.2,.32);restore();save();edgework(9,9,372,672,'#d2ac6bd5');restore();
 let ink='#382f29',mark=['','#99362e','#a95132','#14505a','#882331','#31537b','#536238','#424466','#9e3425','#905332','#273d71'][n];
 type(g.name,195,393,16.5,mark,'Serif',600,341);
 type(g.note,195,423,15.5,ink,'Serif',500,349);
 let lines=books[n].letter.split('\n'),row=446;
 for(let s of lines){if(s){type(s,195,row,15.5,ink,'Serif',500,353);row+=22.4}else row+=7}
 for(let j of [-1,1])seg(195+j*12,575,195+j*54,575,mark+'85',.6);spark(195,575,5,mark);
 type('새해 복 많이 받으세요',195,607,32,mark,'Ink',400,334);
 type('2 0 2 7   ·   0 1   ·   0 1',195,sign?635:650,13,mark,numbers,600);
 if(sign)type(sign,195,659,24,ink,'Ink',400,321);
 return out
}


// Printed stock and foil for each edition. The artwork is kept in its original aspect ratio.
const artMode=[0,4,2,0,4,2,3,2,0,3,2,4,0,4,3];
function artPath(x,y,w,h,shape){
 let cut=new Path2D(),rx=w*.5;
 if(shape===1){cut.moveTo(x,y+h);cut.lineTo(x,y+rx);cut.arc(x+rx,y+rx,rx,PI,TAU);cut.lineTo(x+w,y+h);cut.closePath()}
 else if(shape===4){let k=w*.19;cut.moveTo(x+k,y);cut.lineTo(x+w-k,y);cut.quadraticCurveTo(x+w,y,x+w,y+k);cut.lineTo(x+w,y+h);cut.lineTo(x,y+h);cut.lineTo(x,y+k);cut.quadraticCurveTo(x,y,x+k,y);cut.closePath()}
 else cut.rect(x,y,w,h);return cut
}
const ambience=['#482e20','#0f2045','#1d382d','#2e1831','#333823','#28180f','#06263a','#430e19','#112b3b','#102133','#492635','#66351f','#492e1d','#37322d','#16142e'];
function cropArt(ctx,im,x,y,w,h,fy=.5){
 if(!im?.complete||!im.naturalWidth)return;
 const k=min(im.naturalWidth/w,im.naturalHeight/h),sw=w*k,sh=h*k;
 ctx.drawImage(im,(im.naturalWidth-sw)*.5,(im.naturalHeight-sh)*fy,sw,sh,x,y,w,h)
}

function pressLetter(n,g,sign){
 const b=books[n],i=n-11,im=images[b.image],sty=artMode[i],stock=b.stock,dk=b.ink.startsWith('#f'),ink=dk?'#fff7de':'#332820',accent=b.ink,gold=b.foil;
 const canvas=canv(1170,2070);c=canvas.getContext('2d');c.scale(3,3);fill(stock);paper(dk?.4:.54);
 const metal=lin(0,0,390,667,gold,'#fcebb3',gold,'#ffe6ac',gold);
 const dims=[[0,0,390,340],[63,22,264,318],[36,24,318,307],[0,0,390,338],[42,21,306,310]][sty];
 let [x,y,w,h]=dims;
 let shape=artPath(x,y,w,h,sty);
 save();c.clip(shape);cropArt(c,im,x,y,w,h,i===8?.23:i===6?.35:.5);restore();
 if(sty===0){seg(0,h,390,h,metal,2);seg(0,h+3,390,h+3,gold,.44)}
 if(sty===1||sty===4) {
  outline(artPath(x-6,y-6,w+12,h+12,sty),metal,1);
  for(let k of [-1,1]){let u=195+k*(195-x*.5);seg(u,146,u,324,gold,.58);spark(u,124,6,gold)}
 }
 if(sty===2){outline(artPath(x-5,y-5,w+10,h+10,sty),gold,.65);for(let k of [18,372]){seg(k,21,k,671,gold+'bb',.58)}}
 if(sty===3){
  save(0,337);outline('M0 0Q195 -67 390 0L390 20H0Z',null,0,stock);outline('M0 -6 Q195 -73 390 -6',metal,1.15);restore()
 }
 let rule=sty===3?336:352;
 if(sty!==1) {seg(150,rule,186,rule,gold,.57);seg(204,rule,240,rule,gold,.57);spark(195,rule,4.2,gold)}
 const mark=sty===3?353:374;
 type(g.name,195,mark,18.2,accent,'Serif',650,335);
 let ls=b.letter.split('\n'),cy=mark+(n===25?31:33);
 type(g.note,195,cy,15.4,ink,'Serif',510,332);
 for(let s of ls){if(!s){cy+=10;continue}cy+=n===25?22.6:24;type(s,195,cy,15.5,ink,'Serif',500,335)}
 let tag=n===25?565:sty===3?563:578;
 type('새해 복 많이 받으세요',195,tag,32.4,accent,'Ink',400,334);
 type('2 0 2 7     ·     0 1     ·     0 1',195,tag+32,13.6,accent,numbers,600,320);
 if(sign)type(sign,195,tag+68,24.5,ink,'Ink',400,315);
 const line=sty===3?665:669;
 seg(44,line,158,line,gold,.64);seg(232,line,346,line,gold,.64);
 for(let j=-2;j<=2;j++)spark(195+j*11,line,2.35+(2-abs(j))*1.25,gold);
 return canvas
}

// Light over the harbor and the winter lake. All quantities use the 390 x 780 artboard.
;(()=>{
const gleams=new Map(),sprays=new Map(),exp=Math.exp;
const palettes=[
 ['#ffad4c','#ffda8c','#ffecc3','#ffc666','#ff8351','#fffce9'],
 ['#ff454d','#ff8060','#ffc285','#ff626c','#ffb478','#ffdbaf'],
 ['#469eff','#69ccff','#bcf4ff','#63aaff','#ff9064','#ffc876'],
 ['#f34e92','#ff8eae','#fff4d8','#ff87a5','#ffa658','#ffdc93'],
 ['#66e8d2','#90ecfa','#f1ffff','#4eacd8','#ffbb71','#fff0a0']
];
function bead(x,y,s,col,a=1){
 if(a<.008||s<=0)return;
 let im=gleams.get(col);
 if(!im){im=canv(64,64);let g=im.getContext('2d');g.fillStyle=grad(g.createRadialGradient(32,32,0,32,32,32),['#fffef8',[.075,'#fffcef'],[.136,col+'fc'],[.21,col+'88'],[.4,col+'35'],[.68,col+'10'],col+'00']);g.fillRect(0,0,64,64);gleams.set(col,im)}
 c.globalAlpha=min(1,a);c.drawImage(im,x-s,y-s,2*s,2*s)
}
function haze(x,y,w,h,col,a){
 if(a<=.004)return;save(x,y,0,w,h);c.globalAlpha=clamp(a);fill(rad(0,0,1,col,[.38,col+'77'],col+'00'),-1,-1,2,2);restore()
}
function flare(x,y,len,w,col,angle,a){
 if(a<=.01)return;
 save(x,y,angle,len,w);c.globalAlpha=min(1,a);
 c.beginPath();c.moveTo(0,-1);c.quadraticCurveTo(.09,-.145,1,0);c.quadraticCurveTo(.11,.105,0,1);c.closePath();
 c.fillStyle=lin(0,0,1,0,'#fffff4',[.215,col+'f1'],[.58,col+'7a'],col+'00');c.fill();restore()
}
// Each reflection is made of moving glints with a wider footprint on nearby waves.
function reflection(x,base,span,depth,hue,power,sz,count,story=false){
 if(power<.01)return;
 let r=seed(sz);save();
 c.beginPath();if(story){c.moveTo(28,575);c.lineTo(95,562);c.lineTo(201,562);c.lineTo(242,572);c.lineTo(390,572);c.lineTo(390,780);c.lineTo(90,780);c.closePath()}
 else{c.moveTo(0,518);c.lineTo(390,518);c.lineTo(390,587);c.lineTo(0,715);c.closePath()}c.clip();
 haze(x,base+depth*.33,span*1.8,depth*.85,hue,.195*power);
 for(let i=0;i<count;i++){
  const u=pow(r(),1.32),w=span*(.49+1.27*u),v=r()+r()-1,phase=i*4.72,ripple=sin(phase+t*2),y=base+u*depth+.42*ripple;
  const xx=x+v*w+(.65+u*2.47)*sin(2*phase+u*83+t),s=(.32+r()*4.1)*(.66+.85*u),a=power*(1-.87*u)*(1-abs(v))*(.58+.41*cos(i*11+t*2.87));
  c.globalAlpha=clamp(a);c.fillStyle=i%6?hue:'#fff6de';c.fillRect(xx-s,y,s*2,.31+r()*.68);
  if(i%14===0)bead(xx,y,s*1.44,hue,a)
 }restore()
}
// A small fractal density map is shared between all shells of the same hue.
// Rasterize once. The drifting canvas then only needs one additive blend per shell.
const vapor=new Map();
function smoke(x,y,radius,age,col,power){
 if(power<.025)return;
 let mist=vapor.get(col);
 if(!mist){
  const N=192,random=seed(8491),canvas=canv(N,N),g=canvas.getContext('2d'),pixels=g.createImageData(N,N),data=pixels.data;
  const rgb=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16)),layers=[5,9,18,36,77,143].map(n=>[n,Array.from({length:(n+1)**2},random)]);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){
   let xx=i/N,yy=j/N,q=((xx-.5)**2+(yy-.5)**2)*4;
   if(q>=1)continue;
   let density=0,weight=1;
   for(let [n,values] of layers){
    const u=xx*n,v=yy*n,a=u|0,b=v|0,v0=b*(n+1)+a,v1=v0+n+1,s=sm(u-a),l=sm(v-b);
    density+=weight*(mix(mix(values[v0],values[v0+1],s),mix(values[v1],values[v1+1],s),l)-.5);weight*=.747
   }
   let offset=(j*N+i)*4;
   data[offset]=rgb[0];data[offset+1]=rgb[1];data[offset+2]=rgb[2];
   data[offset+3]=clamp((density+.24)*1.4)*(1-sm(q))*212
  }
  g.putImageData(pixels,0,0);mist=canvas;vapor.set(col,mist)
 }
 save(x+11*age,y-4*age,x*.051+age*.06);c.globalAlpha=clamp(power);
 c.drawImage(mist,-radius,-radius*.85,radius*2,radius*1.7);restore()
}

function makeShell(type,n){
 const name=type*1000+n;if(sprays.has(name))return sprays.get(name);
 const r=seed(9721+type*79+n),stars=[],tones=palettes[type];
 for(let i=0;i<n;i++){
  // A projected ball, with a bright outer shell, colored inner pistil and delayed golden crackle.
  const core=i%5===0,depth=r()*2-1,theta=2.399963*i+r()*.19,outer=i%3?1:sqrt(1-depth*depth);
  const vel=(core?.23+.29*r():outer*(.76+.28*r()))*(1+.08*depth);
  const tone=core?tones[4+i%2]:tones[i%4],tail=core?tones[4]:tones[0];
  let crumbs=[];for(let j=0;j<10;j++)crumbs.push([r(),r()-.5,r(),r()]);
  stars.push({vx:vel*cos(theta),vy:vel*sin(theta),drag:1.72+.65*r(),mass:(type===0?.21:.14)*(.64+.72*r()),life:(type===0?2.45:1.99)*(.73+.43*r()),trail:(type===0?.93:.59)*(.62+.71*r()),s:(.39+r()*.8)*(core?.87:1),tone,tail,crumbs,core});
 }
 sprays.set(name,stars);return stars
}
function shell(x,y,radius,age,k,a=1,detail=1,mirror=true){
 if(age<-.62||age>3.06||a<.02)return;
 const [hot,hue,pearl]=palettes[k],power=sm((age+.62)*5)*(1-sm((age-1.18)/1.36)),axis=mode?1:aspect;
 const z=radius/115;
 save();c.globalCompositeOperation='lighter';
 const launch=clamp((age+.62)/.62);
 if(age<.83){
  let bx=x+(195-x)*.16+17*cos(x*.43),start=482,arc=sin(x)*10;
  const path=u=>[mix(bx,x,u)+arc*sin(u*PI),mix(start,y,1-(1-u)**1.58)];
  let r=seed(924+k),[X,Y]=path(launch);
  for(let i=0;i<54;i++){
   let f=i/54,u=max(0,launch-f*.76),[px,py]=path(u),[nx,ny]=path(min(1,u+.015));
   const lag=f+max(0,age)*1.25;
   c.globalAlpha=a*(1-sm(lag))*.71;
   seg(px,py,nx,ny,'#ffb355',.35+.93*(1-f));
   bead(px+(r()-.5)*(2+15*lag),py+9*r()*lag,1.4+3.9*r(),'#ffa352',a*(1-sm(lag))*(.49+.51*sin(i+t*16)))
  }
  bead(X,Y,20,'#ffb956',a*(1-sm(age/.17)));bead(X,Y,6,'#fff3c2',a*(1-sm(age/.43)));
  haze(X,Y,34,52,'#ff7146',a*.18*(1-sm(age/.28)))
 }
 if(age<=0){restore();return}
 let splash=(1-exp(-2.26*age)),flash=exp(-age*7.6);
 smoke(x,y,radius*(.22+.83*splash+.09*age),age,hot,a*power*(.265+.15*flash));
 haze(x,y,radius*(.49+1.18*splash),radius*(.43+1.04*splash),hot,a*(.17*power+.35*flash));
 haze(x,y,radius*.55,radius*.52,hue,a*(.105*power+.58*flash));
 bead(x,y,66*z,'#ffaf59',a*(.19*power+.8*flash));
 bead(x,y,24*z,'#ffe3a5',a*flash);
 const n=detail===1?(mode?214:157):detail===2?110:68,stars=makeShell(k,n);
 save(x,y,0,radius,radius*axis);
 for(let i=0;i<n;i++){
  const s=stars[i],u=age/s.life;if(u>1)continue;
  const q=a*(1-sm((u-.38)/.62)),f=1-exp(-s.drag*age),X=s.vx*f+.016*age*age,Y=s.vy*f+s.mass*age*age;
  const lum=q*(.71+.29*cos(i*5+age*(10+2*(i%6)))),len=min(age*.975,s.trail);
  const R=s.s*(.79+.24*z)/radius;
  // Finite exposure along the decelerating path. The sparks shed earlier keep falling.
  if(i%3!==2){
   let px=X,py=Y;
   for(let j=1;j<=3;j++){
    let dt=len*(j/3)**1.5,h=age-dt,g=1-exp(-s.drag*h),nx=s.vx*g+.016*h*h,ny=s.vy*g+s.mass*h*h;
    c.globalAlpha=lum*(j===1?.91:j===2?.53:.19);
    seg(px,py,nx,ny,j===1?s.tone:s.tail,R*(j===1?.92:j===2?.67:.44));px=nx;py=ny
   }
  }
  const cnt=mode?10:detail===1?6:3;
  for(let j=0;j<cnt;j++){
   const [d,ox,amount,pulse]=s.crumbs[j],lag=d*len,h=age-lag,g=1-exp(-s.drag*h),xx=s.vx*g+.016*h*h+ox*lag*.055,yy=s.vy*g+s.mass*h*h+lag*lag*.049;
   let v=q*(1-.66*d)*(.41+amount*.47)*(.65+.35*sin(t*13+pulse*17+i));
   if(v<.065)continue;
   if(j%4===0)bead(xx,yy,(1.9+amount*3.2)*R,j===0?'#ffb553':s.tone,v);
   else{c.globalAlpha=v;c.fillStyle=s.tone;const w=(.38+amount*.88)*R;c.fillRect(xx-w*.5,yy-w*.5,w,w)}
  }
  bead(X,Y,R*(4.1+1.8*cos(7*i+t*3)),s.tone,lum);
  if(i%8===0)bead(X,Y,R*12.5,s.tail,.45*lum)
 }
 restore();
 if(radius>=68&&mirror)reflection(x,519,15+radius*.22,135,hot,a*power*1.19,324+k,115);
 restore()
}
function fountain(x,y,a,phase){
 if(a<.015)return;save(x,y);const r=seed(1771);
 for(let i=0;i<43;i++){
  let f=(phase+r())%1,theta=(r()-.5)*1.52,v=79+r()*83,dx=v*sin(theta),dy=-v*cos(theta),u=f*.75;
  let px=dx*u,py=u*(dy+52*u);
  c.globalAlpha=a*(1-sm((f-.45)/.55))*.81;
  seg(px,py,px-dx*.072,py-(dy+104*u)*.072,i%2?'#ff8d47':'#ffda81',.4+r()*.47);
  bead(px,py,1.6+r()*4.7,'#ffc76a',c.globalAlpha)
 }
 haze(0,0,35,25,'#ff7b32',a*.42);bead(0,0,22,'#ffcb62',a);restore()
}
let digits;
function yearInLights(q){
 if(q<=0)return;
 if(!digits){
  const tex=canv(780,260),g=tex.getContext('2d'),r=seed(21992);
  g.font='500 242px Numeral,serif';g.textAlign='center';g.textBaseline='alphabetic';
  const m=g.measureText('2027'),w=m.width,h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
  g.translate(390,130);g.scale(550/w,158/h);g.fillStyle='#ffce76';g.fillText('2027',0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
  let buf=g.getImageData(0,0,780,260).data,pts=[];
  for(let j=10;j<250;j+=3.45)for(let i=75;i<710;i+=3.45){
   let x=Math.round(i+.9*(r()-.5)),y=Math.round(j+1.5*(r()-.5));
   if(buf[(780*y+x)*4+3]>90)pts.push([x*.5,y*.5,1.65+2.51*r(),r(),r()])
  }digits={tex,pts}
 }
 save(0,292);c.globalAlpha=.66*sm(q/.68);
 fill(rad(195,63,191,'#0a0b29e3',[.62,'#080e2f9e'],'#10152a00'),0,-137,390,351);
 c.globalCompositeOperation='lighter';c.globalAlpha=.36*sm((q-.35)/.65);c.drawImage(digits.tex,0,0,390,130);
 let i=0;
 for(let [x,y,size,u,v] of digits.pts){
  let f=sm((q-.25*u-.15*x/390)/.61),dx=(1-f)*(u-.5)*145,dy=(1-f)*(70*v+15);
  const lum=f*(.63+.31*sin(t*3.1+u*16+x));
  bead(x+dx,y+dy,size,v<.68?'#ff7e22':'#ffc457',lum);
  if(i++%51===0){bead(x+dx,y+dy,15,'#ff9d36',lum*.84);c.globalAlpha=lum;spark(x+dx,y+dy,3+v*4,'#ffeac0')}
 }restore()
}
// A second break on selected shells. Small, delayed clusters travel with the parent sparks.
function crackle(x,y,z,age,kind){
 if(age<.53||age>1.93)return;
 const r=seed(3301+kind),n=kind===4?14:9;
 for(let i=0;i<n;i++){
  const theta=(i+.26*r())*TAU/n,velocity=.53+.26*r(),delay=.54+.42*r(),f=age-delay;
  if(f<0||f>.94)continue;
  const px=x+z*velocity*cos(theta)*(1+.23*f),py=y+z*(velocity*sin(theta)*(1+.18*f)+.09+.23*f*f);
  const a=sm(f/.061)*(1-sm((f-.09)/.76)),color=kind===2?'#ff996e':'#ffbe58';
  bead(px,py,17,color,a*exp(-f*5.6));
  for(let j=0;j<12;j++){
   let u=j*2.39996+i*2.69,rate=(.12+.07*sin(j*4+i)),extent=z*rate*(1-exp(-f*4)),v=.67+.33*sin(j*1.37+f*19),xx=px+extent*cos(u),yy=py+extent*sin(u)+11*f*f;
   bead(xx,yy,3.9,j%3?color:'#fff3c5',a*v);
   c.globalAlpha=.75*a*v;seg(xx,yy,xx-extent*.19*cos(u),yy-extent*.19*sin(u)-3*f,j%3?color:'#ffefbc',.51)
  }
 }
}

function nightHarbor(){
 house('harbor');fill(lin(0,85,0,545,'#0408279a',[.48,'#090b2a88'],[.76,'#16143750'],'#0e143100'),0,0,390,550);
 const q=sm((p-4.19)/.81),clock=mode?0:t;
 save();c.globalCompositeOperation='lighter';
 let r=seed(778);for(let j=0;j<59;j++){let x=390*r(),y=457+58*r();bead(x,y,1+r()*3,'#ffc675',.28+.25*cos(t*2.12+j))}
 for(let x of [122,293]){haze(x,472,32,38,'#ff923c',.18);reflection(x,519,13,143,'#ffbe56',.73,x,72)}
 const score=[
 // burst time, x, y, shell size, palette, detail
 [-.71,69,296,94,2,1],[-.87,252,281,126,0,1],[-.55,250,278,77,3,2],[-.5,132,367,74,1,2],
 [.47,327,333,75,2,2],[1.08,124,266,112,3,1],[1.5,97,308,74,0,2],[2.04,272,323,84,4,2],
 [2.74,199,278,137,0,1],[3.07,201,278,82,1,2],[3.47,23,341,73,3,2],[3.92,347,308,90,2,2],
 [4.44,117,346,54,4,0],[4.9,272,275,101,3,1],[5.22,119,246,74,0,2],[5.89,195,363,67,0,2]
 ];
 const active=mode?[]:bursts.filter(v=>t>=v.t&&t-v.t<3.15);
 let contrast=1;for(let v of active)contrast=min(contrast,1-.66*sm((t-v.t)/.42)*(1-sm((t-v.t-1.3)/1.5)));
 for(let [at,x,y,z,k,d] of score){
  const age=(clock-at+8.62)%8-.62;if(age>2.88)continue;
  const power=contrast*(1-q*(y>310?.68:.13));
  shell(mix(x,x<195?x*.7:390-(390-x)*.67,q),y-22*q,z*(1-.16*q),age,k,power,d)
 }
 for(let x of [60,195,331])fountain(x,465,(.5+.32*q+.21*sin(clock*2+x))*(1+q*.1),clock*.97+x*.02);
 if(active.length){
  save();c.beginPath();c.rect(0,0,390,517);c.clip();
  for(let v of active){
   const h=t-v.t-.49,z=(v.k===4?146:121)*(1-.31*sm((v.y-353)/136)),k=[0,4,3,2,0][v.k];
   shell(v.x,v.y,z,h,k,1,1,false);
   if(v.k%2===0)crackle(v.x,v.y,z,h,v.k);
  }
  restore();
  for(let v of active){
   const h=t-v.t-.49,k=[0,4,3,2,0][v.k];
   reflection(v.x,519,47,142,palettes[k][0],1.23*sm(h/.32)*(1-sm((h-1.18)/1.4)),313+k,130)
  }
 }
 restore();if(!mode)fill(lin(0,0,0,233,'#030a2490',[.48,'#030a2490'],'#030a2400'),0,0,390,233);yearInLights(q)
}
function starMap(){
 const r=seed(20374),list=[];
 for(let i=0;i<365;i++){
  let x,y;
  do{
   x=8+374*r();y=i%4?14+428*r():460-.77*x+(r()+r()-1)*96;
  }while(y>442||y<15||list.some(s=>(x-s.x)**2+(y-s.y)**2<14));
  const v=r(),s=.32+pow(v,4)*1.07,hue=['#78a7ed','#ffca83','#97bdfa','#b0d9ff','#abc4ff','#87bdff'][i%6];
  list.push({x,y,s,hue,phase:r()*TAU,rate:.5+r()*1.2,delay:r()*.38+(y/442)*.15,reflection:r()})
 }return list
}
let field365;
function starField(appear,echo){
 const stars=field365||(field365=starMap());
 save();
 for(let {x,y,s,hue,phase,rate,delay,reflection:rv} of stars){
  const f=sm((appear-delay*.84)/.55);if(f<=0)continue;
  const glimmer=.76+.24*sin(phase+rate*t),g=f*(y<206?.35:1)*glimmer,lift=y+(1-f)*8;
  const A=g*(1+.7*sin(f*PI)),size=s*(.77+.21*glimmer+.44*sin(f*PI));
  bead(x,lift,5.8*size,hue,A);
  if(s>.91){
   bead(x,lift,12*size,hue,.32*A);
   for(let j=0;j<4;j++)flare(x,lift,(j%2?5:3.65)*size,.72,hue,j*PI/2,A*.91);
   c.globalAlpha=min(1,A);dot(x,lift,size*.56,'#fffefa')
  }else{
   c.globalAlpha=clamp(A*.86);c.fillStyle='#f9fcff';c.fillRect(x-size*.59,lift-size*.59,size*1.18,size*1.18)
  }
  if(echo>0){
   let depth=(451-y)*.34,xx=x+sin(phase+t*.97)*(.78+depth*.021),yy=569+depth+.64*sin(phase*4+t);
   if(xx<25+depth*.26||xx>367)continue;
   let q=sm((echo-.54*depth/150-.15*rv)/.32),a=g*q*(.61+.39*sin(t*1.4+phase*3))*(1-.57*depth/155),width=size*(1.34+2.65*rv);
   c.globalAlpha=clamp(a);c.fillStyle=hue;c.fillRect(xx-width,yy,width*2,.26+s*.49);
   if(s>.72){
    bead(xx,yy,s*6,hue,a);
    c.globalAlpha=clamp(a*.82);c.fillStyle='#fffefc';c.fillRect(xx-width*.75,yy,width*1.56,.45);
    c.fillRect(xx-width*.37+cos(phase+t),yy+2+rv*2,width*1.12,.42)
   }
  }
 }
 restore()
}
function easternStar(x,y,z,a){
 if(a<.01)return;
 let r=seed(5297);
 save(x,y,0,z,z*(mode?1:aspect));
 // Color from scattering in the night air falls off much faster than the diffraction spikes.
 haze(0,0,190,193,'#ffa14d',.16*a);
 haze(0,0,110,110,'#ffb753',.32*a);
 haze(0,0,62,62,'#ffb544',.34*a);
 haze(0,0,31,31,'#ffab3a',.41*a);
 haze(0,0,15,15,'#ffe190',.73*a);
 for(let i=0;i<123;i++){
  let angle=i*2.399963,radius=(15+68*r()**3)*(.95+.07*cos(i+t*.49)),alpha=.032+.078*r();
  flare(0,0,radius,1.1+r()*2.75,i%4?'#ffc05c':'#ffdcb4',angle+.035*sin(t*.71+i),alpha*a)
 }
 for(let i=0;i<8;i++){
  let angle=PI*.25*i,diag=i%2,vertical=i%4===2;
  let len=diag?56:vertical?(i===2?132:114):83;
  const intensity=a*(diag?.82:1)*(.953+.047*cos(t*1.2+i));
  flare(0,0,len*1.2,diag?3.4:6.3,'#ffae45',angle,intensity*.43);
  flare(0,0,len,diag?1.93:4.2,'#ffca65',angle,intensity);
  flare(0,0,len*.78,diag?.79:1.41,'#fff7d2',angle,intensity);
  if(!diag)flare(0,0,len*1.26,.49,'#ffe296',angle,intensity*.89)
 }
 haze(0,0,138,1.46,'#ffb554',.38*a);
 haze(0,0,2.2,107,'#ffdf9f',.59*a);
 bead(0,0,29,'#ffe9a4',a);c.globalAlpha=a;
 // A tapered core beneath the lens streaks keeps the star recognizable at thumbnail scale.
 outline('M0 -49 C1.3 -10 2 -3 9 -2 L32 0 C9 1 4 2 3 5 Q1 12 0 63 Q-1 11 -3 5 C-4 2 -9 1 -32 0 L-9 -2 C-2 -3 -1 -10 0 -49Z',null,0,'#fffae4');
 restore()
}
function vigilSky(){
 fill('#000000');if(p<=0)return;
 const appear=clamp(p),field=sm(appear),echo=clamp(p-1),dawn=clamp(p-2),ignite=sm(dawn/.21),rise=sm((dawn-.045)/.925),grace=sm((dawn-.07)/.78);
 const X=195,Y=487-97*rise,mirror=sm((dawn-.17)/.71);
 save();c.globalAlpha=field;house('sanctuary');restore();
 save();c.globalCompositeOperation='lighter';
 // Follow the diagonal band of the existing Milky Way.
 save(195,326,-.665);haze(0,0,365,56,'#709eff',.105*field);haze(0,0,162,22,'#ffd596',.071*field);restore();
 starField(appear,echo);
 haze(303,544,52,27,'#ff9c33',.29*field);haze(287,507,9,12,'#ffaf54',.29*field);
 for(let [x,y] of [[280,540],[296,536],[303,536],[311,536],[319,535],[292,507],[262,548]]){
  bead(x,y,9.2,'#ffb357',field*(.41+.07*cos(t+x)));
 }
 if(echo>0){
  let r=seed(451);
  for(let i=0;i<7;i++){
   let x=48+i*42+r()*24;
   reflection(x,568,9+r()*12,116,'#81c4ff',sm(echo)*(.23+r()*.65),27+i,53,true)
  }
  haze(172,568,137,8,'#81bbf3',sm(echo)*.17);
  reflection(294,574,15,94,'#ffbe74',.54*sm(echo),43,72,true)
 }
 if(ignite>0){
  // First the light beyond the ridge, then a trail of slowly settling ice crystals.
  const sweep=sin(PI*rise),pulse=.984+.029*sin(1.48*t);
  haze(X,485,140,58,'#ffaf54',ignite*(.17+.18*sweep));haze(X,489,65,21,'#ffad4d',ignite*(.115+.29*sweep));
  haze(X,512,39,103,'#ffac54',ignite*(.079+.115*sweep));
  let r=seed(31874);
  for(let i=0;i<155;i++){
   const u=r(),side=r()-.5,rate=r(),swirl=TAU*(r()+.15*t),d=sin(swirl+u*7),v=clamp(rise-u*.39*(1-grace));
   let px=X+(9+64*grace)*side+(10+27*grace)*d*u,py=487-97*v+(132*u-22)*grace+6*cos(swirl*.5);
   let alpha=ignite*(.38+.57*sweep)*(.59+.41*sin(i+rate*t*2))*(1-.78*u);
   bead(px,py,1.9+3.3*r(),'#ffbe63',alpha)
  }
  const scale=(.085+.915*grace)*pulse*(1+.082*sin(PI*grace));
  easternStar(X,Y,scale,ignite);
  haze(X,565,80,8,'#ffbc6b',.45*mirror);
  haze(X,591,26,79,'#ffb84f',.23*mirror);
  reflection(X,564,22,164,'#ffb953',1.09*mirror,224,222,true);
  reflection(X,564,9,134,'#ffe1a1',1.11*mirror,47,124,true);
  for(let i=0;i<9;i++){
   let x=X+(r()-.5)*(9+21*i/9),y=567+i*10,a=mirror*(.39+.39*cos(t*2.18+i));
   haze(x,y,10+r()*10,1.4,'#ffb94f',a);bead(x,y,7.4,'#ffe68d',a)
  }
 }
 restore()
}
scenes[7]=nightHarbor;
scenes[10]=vigilSky;
})();




// The 15 new stories use independently playable shots. Never seek past a cue.
// Motion is photographed in square frames, with a separate, full-resolution print.
const art11=i=>[books[i].image],ready11=i=>images[books[i].image]?.naturalWidth>0;
const cinemaSkin=['#39261d','#172d40','#183229','#2c3a21','#392418','#392317','#142838','#46212b','#10283c','#112737','#37232c','#422a1d','#372620','#27261f','#132936'];
const storyPlates=(()=>{
 let plate,stamp='';
 function render(){
  const b=books[id],paperColor=cinemaSkin[id-11],a=c.getTransform(),w=min(366,397/aspect),h=w*aspect,x=195-w/2,y=431-h/2;
  let key=[id,w,h,a.a,a.d].join('_');
  if(key!==stamp){
   stamp=key;plate=canv(Math.round(390*min(2.25,a.a)),Math.round(780*min(2.4,a.d)));
   let old=c;c=plate.getContext('2d',{alpha:false});c.scale(plate.width/390,plate.height/780);
   fill(lin(0,0,0,780,paperColor,[.33,paperColor],[.88,'#101720'],'#0d141c'));
   save();c.globalCompositeOperation='soft-light';c.globalAlpha=.138;fill(c.createPattern(texture,'repeat'));restore();
   save();shadow('#060b199c',15,7);fill('#100f10',x,y,w,h);restore();
   let gold=lin(x,y,x+w,y+h,b.foil,'#ffe7b1','#a0763b','#ffd796','#9b6a3c');c.lineWidth=.78;c.strokeStyle=gold;c.strokeRect(x-3,y-3,w+6,h+6);
   c.lineWidth=.33;c.strokeRect(x-6.25,y-6.25,w+12.5,h+12.5);
   c=old
  }
  c.drawImage(plate,0,0,390,780);
  cropArt(c,images[b.image],x,y,w,h);
 }
 function insert(ctx,i,x,y,w,h){cropArt(ctx,images[books[i].image],x,y,w,h)}
 for(let j=11;j<=25;j++)scenes[j]=render;
 return {insert,warm:()=>{}}
})();


function still(num,who,signature=defaultSignature){
 const bk=books[num];
 who={...who,note:note9(num,who)};const original=baseStill9(num,who,signature);
 if(!bk.intro&&bk.letter===manuscripts[num].letter&&(!bk.closing||bk.closing===closing9))return original;
 const color=bk.stock||'#fff8ec',ink=bk.ink?.startsWith('#f')?'#fff5e3':'#30271f',accent=bk.ink||'#815321',metal=bk.foil||'#b69a72';
 const line=canv(30,30).getContext('2d');line.font='500 15.8px Serif,serif';
 let rows=[];
 for(let para of ((bk.intro||who.note)+'\n'+bk.letter).split('\n')){
  if(!para.trim()){rows.push('');continue}
  let part='';
  for(let token of para.trim().split(/(\s+)/u)){
   if(line.measureText(part+token).width>339&&part.trim()){rows.push(part.trim());part=''}
   if(line.measureText(token).width>339){
    for(let ch of token){if(line.measureText(part+ch).width>339){rows.push(part);part=''}part+=ch}
   }else part+=token;
  }
  if(part.trim())rows.push(part.trim())
 }
 let edge=num>10?342:368,body=rows.reduce((sum,r)=>sum+(r?25:10),0),height=Math.max(690,edge+body+194);
 const out=canv(1170,height*3);c=out.getContext('2d');c.scale(3,3);
 fill(color,0,0,390,height);paper(.25);c.drawImage(original,0,0,1170,edge*3,0,0,390,edge);original.width=0;
 seg(24,edge+4,366,edge+4,metal,.52);
 type(who.name,195,edge+33,18,accent,'Serif',650,342);
 let y=edge+66;
 for(let row of rows){if(row)type(row,195,y,15.8,ink,'Serif',500,343);y+=row?25:10}
 y+=12;
 type(bk.closing||closing9,195,y,31,accent,'Ink',400,340);
 type('2 0 2 7   ·   0 1   ·   0 1',195,y+33,13,accent,numbers,600);
 if(signature)type(signature,195,y+64,24,ink,'Ink',400,324);
 seg(60,y+92,175,y+92,metal,.7);seg(215,y+92,330,y+92,metal,.7);spark(195,y+92,4.2,metal);return out
}
