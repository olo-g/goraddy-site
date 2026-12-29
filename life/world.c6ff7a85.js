

const Scene3D=(()=>{
const T=window.THREE;if(T){T.ColorManagement.legacyMode=false;T.ColorManagement.enabled=true}
let ren,scene,cam,root,sun,amb,host,parts={},yaw=0,vel=0,drag=null,seen=true,still=false;
const G=new Map(),MT=new Map(),geo=(k,f)=>{if(!G.has(k))G.set(k,f());return G.get(k)};

const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function tex(draw,n=256){const c=document.createElement('canvas');c.width=c.height=n;draw(c.getContext('2d'),n,rnd(77));const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}
const grain=()=>geo('grain',()=>tex((x,n,r)=>{x.fillStyle='#fff';x.fillRect(0,0,n,n);for(let i=0;i<190;i++){const y=r()*n,a=r()*5,p=r()*6;x.strokeStyle=`rgba(120,82,40,${.03+r()*.13})`;x.lineWidth=.4+r()*1.5;x.beginPath();for(let k=0;k<=n;k+=16)x.lineTo(k,y+Math.sin(k/n*6.283+p)*a);x.stroke()}},512));
const brickT=()=>geo('brick',()=>tex((x,n,r)=>{x.fillStyle='#bdbdb9';x.fillRect(0,0,n,n);for(let j=0;j<16;j++)for(let i=-1;i<8;i++){const v=205+r()*50|0;x.fillStyle=`rgb(${v},${v},${v-2})`;x.fillRect(i*32+(j%2)*16+1,j*16+1,30,14)}}));
const MAT={white:{color:'#efeeea'},ceil:{color:'#f3f2ef'},wood:{color:'#d2b48c',map:grain,s:.6},mine:{color:'#c9a679',map:grain,s:.6},walnut:{color:'#a98764',map:grain,s:.8},conc:{color:'#dcdad4'},grey:{color:'#c3c5c4'},paper:{color:'#dedbd2'},dark:{color:'#5b6063'},black:{color:'#6d7a80',roughness:.3},red:{color:'#b8493a',roughness:.3},body:{color:'#e6e6e2',roughness:.25},brick:{color:'#cfa898',map:brickT,s:.42},tile:{color:'#8b9194'},
 street:{color:'#bdbdb9',roughness:1},field:{color:'#a3ad94',roughness:1},sand:{color:'#cbc4b5',roughness:1},hill:{color:'#aab39d',roughness:1},sea:{color:'#7fa9b8',roughness:.5},water:{color:'#a9c6cc',roughness:.15},ice:{color:'#c3d3da',roughness:.25},
 glass:{color:'#a9bcc0',opacity:.26,roughness:.03,metalness:.1},acryl:{color:'#bfd3da',opacity:.38,roughness:.05},dome:{color:'#d7eaf0',opacity:.13,roughness:.08},lamp:{color:'#fffaf0',emissive:'#fff1d6',emissiveIntensity:.3},gold:{color:'#d2ab55',metalness:.5,roughness:.35},brass:{color:'#b8924c',metalness:.6,roughness:.35}};

const soft=h=>{const c=new T.Color(h),q={};c.convertLinearToSRGB();c.getHSL(q);const k=c.setHSL(q.h,q.s*.8,.13+q.l*.8);return '#'+c.getHexString(T.LinearSRGBColorSpace)};


const RV={value:-1},FO={value:0},NOINK={value:0},LEFT=.5,INKS={},PINK={},FLOOR=['street','field','sand','hill','sea','water','ice'];
function pale(m,floor,ik=NOINK){m.onBeforeCompile=q=>{q.uniforms.RV=RV;q.uniforms.INK=ik;q.uniforms.FO=FO;const put=(a,b)=>{q.fragmentShader=q.fragmentShader.replace(`#include <${a}>`,`#include <${a}>\n${b}`)};
  q.fragmentShader='uniform float RV,FO,INK;\n'+q.fragmentShader;
  put('color_fragment',`float PW=step(RV,gl_FragCoord.x)*(1.-INK);diffuseColor.rgb=mix(diffuseColor.rgb,${floor?'vec3(FLOORW)':'vec3(.80,.812,.83)*(.64+.36*sqrt(dot(diffuseColor.rgb,vec3(.3,.59,.11))))'},PW);`.replace('FLOORW','.80,.812,.83'));
  put('metalnessmap_fragment','metalnessFactor*=1.-PW;');put('emissivemap_fragment','totalEmissiveRadiance*=1.-PW;');
  q.fragmentShader=q.fragmentShader.replace('#include <fog_fragment>',`vec4 G0=gl_FragColor;\n#include <fog_fragment>\n${floor?'gl_FragColor.rgb=mix(diffuseColor.rgb*vec3(2.5,2.36,2.2),gl_FragColor.rgb,smoothstep(5.4,8.4,(vFogDepth-FO)));':''}if(PW>0.){vec4 G1=gl_FragColor;gl_FragColor=G0;float k=${floor?'(1.-smoothstep(10.,26.,(vFogDepth-FO)))*smoothstep(5.4,8.,(vFogDepth-FO))':'1.-smoothstep(14.,62.,(vFogDepth-FO))'};gl_FragColor.rgb=mix(vec3(${floor?'.60':'.69+.33*max(normal.z,0.)+.24*max(normal.y,0.)'}),gl_FragColor.rgb*vec3(.955,1.,1.05)*${floor?'.70':'1.06'},${floor?'.8':'.58'});gl_FragColor*=k;gl_FragColor=mix(G1,gl_FragColor,PW);}`)};
  m.customProgramCacheKey=()=>floor?'floor':'solid'}

const OWN=new Map(),own=(m,g)=>{const k=g+m.uuid;if(!OWN.has(k)){const c=m.clone();INKS[g]=INKS[g]||{value:0};if(m.userData.leaf)leaf(c,INKS[g]);else pale(c,m.userData.floor,INKS[g]);OWN.set(k,c)}return OWN.get(k)};
const mat=c=>{if(!MAT[c]&&!/^=/.test(c)&&!MT.has(c))MAT[c]={color:soft(c)};if(!MT.has(c)){const {map,s,...q}=MAT[c]||{color:c},m=new T.MeshStandardMaterial({roughness:.86,envMapIntensity:.25,metalness:0,...q,transparent:!!q.opacity});if(map)m.map=map();if(q.opacity)m.depthWrite=false;m.userData={s:s||1,glow:q.emissiveIntensity,floor:FLOOR.includes(c)};pale(m,FLOOR.includes(c));MT.set(c,m)}return MT.get(c)};

const grp=(...a)=>{const g=new T.Group(),f=l=>{for(const o of l)if(Array.isArray(o))f(o);else if(o&&o.isObject3D)g.add(o)};f(a);return g};
const put=(g,...a)=>{for(const o of [...grp(...a).children])g.add(o);return g};

const PIC={};

const GET={},MISS=new Set();let onpic=null;
const load1=k=>GET[k]||(GET[k]=new Promise(ok=>{const [f,h]=CAST[k],im=new Image();im.onload=()=>{const pic=k==='horse'?UNRIDE(im):im,t=new T.Texture(pic);t.encoding=T.sRGBEncoding;t.anisotropy=8;t.needsUpdate=true;PIC[k]={t,h,r:pic.width/pic.height,im:pic};soaking.push(t);ok();let hit=0;for(const n in parts)if(parts[n].miss?.includes(k)){parts[n].sig='~';hit=1}if(hit)onpic?.()};let n=0;im.onerror=()=>++n<5?setTimeout(()=>{im.src='cut/'+f+'.webp?r='+n},400*n):ok();im.src='cut/'+f+'.webp'}));
const load=()=>load1('p1y').then(warm).catch(e=>console.warn(e)).then(()=>{COLD=0});
const rest=async()=>{const L=Object.keys(CAST).sort((a,b)=>/^(tree|pine|divi|horse|both)/.test(a)-/^(tree|pine|divi|horse|both)/.test(b));for(let i=0;i<L.length;i+=3)await Promise.all(L.slice(i,i+3).map(load1))};
function leaf(m,ik=NOINK){m.onBeforeCompile=s=>{s.uniforms.RV=RV;s.uniforms.INK=ik;s.fragmentShader='uniform float RV,INK;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
{float L=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(vec3(L)*vec3(1.,1.,.94),diffuseColor.rgb,.62);if(gl_FragCoord.x>RV)diffuseColor.rgb=mix(vec3(.55,.61,.69)+.25*L,diffuseColor.rgb,INK);}`)};m.customProgramCacheKey=()=>'t'}

const UNRIDE=im=>{const c=document.createElement('canvas');c.width=618;c.height=722;const x=c.getContext('2d'),P=(L,d)=>{x.beginPath();L.forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](a,b-100));if(d)x.closePath()};x.drawImage(im,0,-100);
 x.globalCompositeOperation='destination-out';P([[262,0],[262,246],[288,268],[318,306],[372,322],[430,322],[500,328],[545,346],[580,372],[618,372],[618,0]],1);x.fill();x.globalCompositeOperation='source-over';
 const B=()=>{x.beginPath();x.moveTo(284,164);x.quadraticCurveTo(315,212,372,219);x.quadraticCurveTo(470,214,552,250);x.quadraticCurveTo(562,300,540,372);x.quadraticCurveTo(490,430,440,452);x.quadraticCurveTo(395,462,352,452);x.quadraticCurveTo(300,340,284,164);x.closePath()};
 x.save();B();x.clip();x.fillStyle='#8a4a3c';x.fillRect(0,0,618,722);for(const [y,h,k] of [[250,12,'#d9c9a4'],[272,5,'#d9c9a4'],[330,26,'#5d6f64'],[366,6,'#d9c9a4'],[420,14,'#d9c9a4']]){x.strokeStyle=k;x.lineWidth=h;x.beginPath();x.moveTo(280,y);x.quadraticCurveTo(410,y+52,570,y-8);x.stroke()}
 const g=x.createLinearGradient(290,0,560,0);g.addColorStop(0,'#0007');g.addColorStop(.3,'#0000');g.addColorStop(.75,'#0001');g.addColorStop(1,'#0007');x.fillStyle=g;x.fillRect(0,0,618,722);const q=x.createLinearGradient(0,190,0,460);q.addColorStop(0,'#fff2');q.addColorStop(.4,'#0000');q.addColorStop(1,'#0008');x.fillStyle=q;x.fillRect(0,0,618,722);x.restore();return c};

const HX={horse:-.37,waiter:.146,robot:.12,dance:-.24,bench:-.08,p1y:.03,p1o:-.04,p1t:-.06,p2k:.06,p3y:.047,p3m:.035,p4y:.028,p4o:-.035,farm:.046,rich:.022};
const BIG=1.04; // 사진 배우는 세트보다 조금 크게 붙인다
function cut(k,h,flip){const p=PIC[k];if(!p){if(CAST[k]){MISS.add(k);load1(k)}return grp()}h=(h||p.h)*(/^(tree|pine)/.test(k)?1:BIG);const g=geo('pl',()=>{const q=new T.PlaneGeometry(1,1).translate(0,.5,0);for(let i=0;i<4;i++)q.attributes.normal.setXYZ(i,-.3,.62,.72);return q}),mk='cut'+k;if(!MT.has(mk)){const m=new T.MeshLambertMaterial({map:p.t,alphaTest:.5,side:T.DoubleSide,color:'#ffffff'});m.userData={s:1};if(/^(tree|pine|divi)/.test(k)){m.userData.leaf=1;leaf(m)}else m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
{float L=dot(diffuseColor.rgb,vec3(.3,.59,.11));vec3 q=mix(vec3(L),diffuseColor.rgb,.88);diffuseColor.rgb=q*.95+.012;}`).replace(/}\s*$/,'gl_FragColor.a=1.06;}')};if(!m.userData.leaf)m.customProgramCacheKey=()=>'p';MT.set(mk,m);const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:p.t,alphaTest:.5,side:T.DoubleSide});MT.set(mk+'d',d)}
  const m=new T.Mesh(g,MT.get(mk));m.scale.set(h*p.r*(flip?-1:1),h,1);m.userData={keep:1,cut:mk+'d',hx:HX[k]||0};return m}
const at=(o,x=0,y=0,z=0,r=0,s)=>{o.position.set(x,y,z);o.rotation.y=r;if(s)o.scale.setScalar(s);return o};
const M=(g,c,x=0,y=0,z=0)=>{const m=new T.Mesh(g,mat(c));m.position.set(x,y,z);return m};
const rot=(o,x,y,z)=>{o.rotation.set(x,y,z);return o};
const B=(w,h,d,c,x=0,y=0,z=0)=>{const m=M(geo('box',()=>new T.BoxGeometry(1,1,1)),c,x,y+h/2,z);m.scale.set(w,h,d);return m}; // y는 바닥
const C=(r0,r1,h,c,x=0,y=0,z=0,n=20)=>M(geo(`c${r0},${r1},${h},${n}`,()=>new T.CylinderGeometry(r1,r0,h,n)),c,x,y+h/2,z); // r0 아래
const S=(r,c,x=0,y=0,z=0,k=[1,1,1])=>{const m=M(geo('sph',()=>new T.SphereGeometry(1,18,12)),c,x,y,z);m.scale.set(r*k[0],r*k[1],r*k[2]);return m};
const E=(k,pts,d,c,x=0,y=0,z=0,bv=0)=>M(geo('e'+k,()=>{const g=new T.ExtrudeGeometry(new T.Shape(pts.map(p=>new T.Vector2(...p))),{depth:d,bevelEnabled:bv>0,bevelSize:bv,bevelThickness:bv,bevelSegments:3});g.translate(0,0,-d/2);return g}),c,x,y,z);
const V=(...a)=>new T.Vector3(...a);
const limb=(a,b,r0,r1,c,n=10)=>{const A=V(...a),D=V(...b).sub(A),L=D.length(),m=M(geo(`l${r0},${r1},${L.toFixed(3)},${n}`,()=>new T.CylinderGeometry(r1,r0,L,n)),c);m.position.copy(A).addScaledVector(D,.5);m.quaternion.setFromUnitVectors(V(0,1,0),D.normalize());return m};
const loft=(k,rows,c,n=18)=>M(geo('loft'+k,()=>{const p=[],ix=[];rows=[rows[0],...rows,rows[rows.length-1]];rows.forEach(([y,rx,rz,ox=0,oz=0])=>{for(let i=0;i<n;i++){const t=i/n*6.28319;p.push(ox+Math.sin(t)*rx,y,oz+Math.cos(t)*rz)}});for(let r=0;r<rows.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;ix.push(a,b,a+n,b,b+n,a+n)}
  for(const [r,f] of [[0,1],[rows.length-1,0]]){const q=p.length/3;p.push(rows[r][3]||0,rows[r][0],rows[r][4]||0);for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;f?ix.push(q,b,a):ix.push(q,a,b)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g}),c);

const tree=(x,z,H=3.5,l,seed=1)=>at(cut(seed%2?'tree1':'tree2',H*1.3,seed%4>1),x,0,z);
const pine=(x,z,H=3)=>at(cut('pine',H*1.15,x>0),x,0,z);
const F={
 bed:(c='#c9b49a',w=1.4)=>grp(B(w,.28,2,'wood'),B(w-.06,.16,1.94,'white',0,.28,0),B(w,.09,1.3,c,0,.42,.33),B(w*.72,.1,.34,'white',0,.44,-.72)),
 sofa:(c='#8c8f8a')=>grp(B(1.9,.4,.8,c),B(1.9,.42,.2,c,0,.4,-.3),[-1,1].map(s=>B(.18,.2,.8,c,s*.86,.4,0))),
 table:(w=1.4,d=.8)=>grp(B(w,.05,d,'wood',0,.7,0),[-1,1].flatMap(a=>[-1,1].map(b=>B(.05,.7,.05,'wood',a*(w/2-.06),0,b*(d/2-.06))))),
 chair:(c='wood')=>grp(B(.42,.04,.42,c,0,.43,0),B(.42,.45,.035,c,0,.47,-.2),[-1,1].flatMap(a=>[-1,1].map(b=>B(.035,.43,.035,c,a*.18,0,b*.18)))),
 shelf:(w=1,h=1.9)=>grp(B(w,.03,.3,'wood',0,h,0),B(.03,h,.3,'wood',-w/2,0,0),B(.03,h,.3,'wood',w/2,0,0),B(w,h,.02,'wood',0,0,-.14),[.35,.8,1.25,1.6].filter(y=>y<h).map((y,j)=>[B(w,.025,.28,'wood',0,y,0),[0,1,2,3,4].map(i=>B(.05,.2+(i*j)%3*.03,.18,['#8a4434','#46566b','#b98a35','#6d7a5f','#d6cfc2'][(i+j)%5],-w*.36+i*.075,y+.025,0))])),
 kitchen:(w=2)=>grp(B(w,.85,.6,'white'),B(w,.04,.62,'dark',0,.85,0),B(w*.7,.55,.34,'white',-w*.12,1.5,-.12),B(.6,1.8,.62,'grey',w/2+.32,0,0)),
 desk:()=>grp(B(1.1,.04,.55,'wood',0,.72,0),B(.04,.72,.5,'wood',-.5,0,0),B(.04,.72,.5,'wood',.5,0,0),B(.5,.32,.03,'dark',0,.86,-.12),B(.06,.1,.06,'dark',0,.76,-.12),at(F.chair('#4c4b49'),0,0,.5,3.14)),
 lamp:()=>grp(C(.13,.13,.02,'dark'),C(.012,.012,1.45,'dark'),C(.2,.12,.24,'lamp',0,1.45,0)),
 boxes:()=>grp([[0,0,0],[.55,0,.1],[.1,.42,.02],[-.55,0,.15],[.5,.42,.1]].map(([x,y,z],i)=>grp(B(.5,.42,.42,'#bd9566',x,y,z),B(.07,.435,.45,'#d8c39d',x,y,z)))),
 plant:()=>grp(C(.13,.16,.28,'white'),Array.from({length:9},(_,i)=>limb([0,.28,0],[Math.cos(i*2.4)*.26,.62+i%3*.17,Math.sin(i*2.4)*.26],.02,.045,'#6f8060',5)))
};

const BULB=[],glow=(x,y,z,I=1,d=6)=>{const l=new T.Object3D();l.position.set(x,y,z);l.userData={keep:1,I,d};return l};

const mass=(w,n,d,x,z,c='white',fh=3)=>grp(Array.from({length:n},(_,i)=>[[-.3,0,.3].map(k=>[B(w*.2,1.5,.05,'black',x+w*k,i*fh+.75,z+d/2),B(w*.2+.12,.07,.12,'white',x+w*k,i*fh+.66,z+d/2)]),[-.25,.25].map(k=>[B(.05,1.5,d*.24,'black',x+w/2,i*fh+.75,z+d*k),B(.05,1.5,d*.24,'black',x-w/2,i*fh+.75,z+d*k)]),B(w,fh-.1,d,'white',x,i*fh,z),B(w-.12,.1,d-.12,'grey',x,i*fh+fh-.1,z)]),B(w*.4,1.1,d*.45,'white',x,n*fh,z));


const ROOMS={gosi:[2.3,3,2.35,.55,.6,'grey'],base:[4.2,3.4,2.25,1.7,.42,'paper'],parents:[5,3.6,2.4,1.5,1.2,'mine'],rent:[4,3.4,2.4,1.3,1.2,'mine'],local:[6.4,4,2.6,3,1.9,'mine'],yard:[6.8,4,2.9,4.6,2.4,'wood'],metro:[6,4,2.5,2.8,1.8,'mine'],jeju:[6.4,4,2.8,5,2.3,'conc'],seoul:[5.6,3.8,2.5,2.6,1.7,'mine'],hanok:[6.6,3.8,2.6,3.6,2.1,'wood'],pent:[9,4.6,3.4,8,2.9,'conc'],mansion:[10.5,5,4,7,3.3,'conc'],jeonse:[5.6,3.8,2.5,2.6,1.7,'mine'],shoph:[5.6,3.8,2.6,2.4,1.5,'conc'],city:[6.4,4,2.7,2.2,1.5,'wood'],river:[6.4,4,2.7,5.7,2.45,'mine'],pangyo:[7.4,4.4,4.6,4.6,3.6,'conc'],gang:[5.6,3.8,2.4,2.6,1.4,'mine'],van:[6,2.2,2.3,2,.8,'mine'],deep:[6.4,4,2.7,5.6,2.3,'conc'],mind:[7.6,4.4,3.4,6.4,2.9,'conc'],mars:[6.4,4,2.7,5.4,2.2,'conc'],cube:[2.3,3,2.35,.55,.6,'white']};


const RG=(n,f)=>Array.from({length:n},(_,i)=>f(i)),RED='#c4623f';

const bow3=(x,z,r,ry,a0,a1,n,t,c)=>RG(n,i=>{const q=a0+(a1-a0)*i/n,w=a0+(a1-a0)*(i+1)/n;return limb([x,Math.sin(q)*ry,z+Math.cos(q)*r],[x,Math.sin(w)*ry,z+Math.cos(w)*r],t,t,c,6)});
const fish=(x,y,z,s,c,l=1)=>at(grp(S(.5,c,0,0,0,[1,.55,.28]),E('ftail',[[0,0],[.42,.32],[.32,0],[.42,-.32]],.06,c,.4,0,0),S(.055,'#26323a',-.32,.06,.12),B(.09,.42,.3,'white',-.08,-.21,0)),x,y,z,l>0?0:Math.PI,s);
const LAND={
 mars:ev=>{const f=ev?1:0;return [ev===1?0:C(34,34,.2,raw(RED),0,-.75,-19,60),[[-19,-25,9,3.2],[-7,-31,12,4.4],[9,-29,9,3],[22,-34,14,5]].map(([x,z,r,h],i)=>S(1,raw(i%2?'#a94f33':'#b8593a'),x,-.8,z,[r,h,5])),[[-13,-19,3,2.6],[5.5,-20,4.2,3.4],[16,-21,3,2.4]].map(([x,z,r,h],i)=>[C(r*1.25,r*.82,h,raw(i%2?'#a94f33':'#b25638'),x,-.5,z,11),C(r*.84,r*.8,.25,raw('#cf7450'),x,h-.5,z,11)]),
  [[8.7,-6.8,.9],[-8.9,7.2,.8],[9.2,6.9,.6]].map(([x,z,r])=>[C(r*1.45,r,.24,raw('#b8593a'),x,-.02,z,20),C(r*.86,r*.86,.03,raw('#8f422c'),x,.21,z,20)]),
  RG(16,i=>S(.22+(i*7%5)*.13,raw(i%2?'#8f422c':'#a9543a'),(i*5.3%25)-12.5,-.02,-8.4-(i*3.1%6),[1.3,.75,1])),

  at(grp(C(.95,.95,5.4,'white',0,1.1,0,22),C(.95,.06,2.2,'red',0,6.5,0,22),RG(4,i=>{const a=i*1.571+.6;return at(E('fin3',[[0,0],[1.15,-.9],[1.15,.3],[0,1.7]],.12,'red',0,0,0),Math.cos(a)*.85,1.2,-Math.sin(a)*.85,a)}),C(.75,.5,.7,'dark',0,.45,0,18),S(.36,'black',0,5.1,.72,[1,1,.5])),f?-1.7:-8.6,0,f?-13:-11,0,f?.8:1.15),
  [[7.4,-12,2],[12.6,-14.5,1.5]].map(([x,z,r])=>[S(r,'#d7e6e8',x,0,z,[1,.8,1]),C(r*1.06,r*1.06,.25,'white',x,0,z,26),B(r*.55,r*.5,.2,'dark',x,.1,z+r*.94)]),
  RG(3,i=>at(grp(rot(B(1.7,.06,1.1,'#3f5f86'),-.6,0,0),C(.04,.04,.7,'dark',0,-.65,0,6)),(f?4.4:2.6)+i*1.95,.75,-9.4)),

  S(.62,'#5f97c4',f?2:4.6,f?5:9.6,-20),S(.3,'#7fa56b',f?1.85:4.45,f?5.15:9.75,-19.6,[1.2,.8,.7]),S(.2,'white',f?2.3:4.9,f?4.75:9.35,-19.55,[1.6,.5,.7])]},
 deep:ev=>[ev===1?0:C(34,34,.2,raw('#d8c48e'),0,-.75,-19,60),ev===2?[RG(7,i=>fish(5.2+(i%4)*.95,1.25+(i/4|0)*.62+(i%2)*.25,-5.6-(i%2)*.4,.6,'#e58a3c')),RG(3,i=>fish(1.6+i*.8,2.1+(i%2)*.4,-5.7,.5,'#e8c14e',-1))]:0,RG(ev?6:9,i=>{const x=(ev===2?-4:-9.6)+i*(ev?3.9:2.5),z=-6.8-(i%3)*1.5,c=['#d9705a','#e0a04c','#c9688a'][i%3];return [RG(5,k=>limb([x,-.1,z],[x+(k-2)*.34,1.1+(k*3%4)*.42,z+(k%2)*.3],.11,.06,c,7)),RG(5,k=>S(.13,c,x+(k-2)*.34,1.12+(k*3%4)*.42,z+(k%2)*.3))]}),
  RG(ev?7:12,i=>{const x=-10.6+i*(ev?3.4:1.95),z=-8.8-(i*3%4);return RG(4,k=>limb([x+Math.sin(k*1.3+i)*.22,k*.95-.1,z],[x+Math.sin((k+1)*1.3+i)*.22,k*.95+.9,z],.13-k*.02,.11-k*.02,i%2?'#4f8a62':'#6fa15f',6))}),
  RG(8,i=>S(.5+(i%3)*.35,'#7d8f94',-11+i*3.2,-.1,-9.5-(i%2)*2,[1.4,.8,1])),

  at(grp(S(1,'#4c6f8c',0,0,0,[3.6,1.35,1.2]),S(1,'#d5e0e0',-.35,-.42,.1,[2.9,1,1.12]),E('wtail',[[0,-.25],[2,.5],[2.9,1.7],[3.3,1.2],[3.1,.45],[3.7,-.1],[2.2,-.35]],.35,'#4c6f8c',2.3,.15,0,.08),E('wfin',[[0,0],[.9,-1.5],[1.5,-1.4],[1,0]],.14,'#41617c',-1.2,-.55,1.05),S(.1,'#1f2a30',-2.75,.08,.86)),ev===2?1.4:ev?-2.6:-5.2,ev===2?3:ev?4.1:8.4,-11.5,.12,1.05),
  RG(9,i=>fish(ev?1.2+(i%5)*.75:3.2+(i%5)*1.15,(ev?2.3:6.2)+(i/5|0)*.85+(i%2)*.4,-7.6-(i%3)*.5,ev?.62:1,'#e58a3c')),ev?0:RG(6,i=>fish(-2.6+i*1.05,1.3+(i%3)*.5,-6.1,.55,i%2?'#e8c14e':'#e58a3c',-1)),RG(5,i=>fish(-7.8+i*1.05,(ev?1.7:2.3)+(i%2)*.55,-7.4,.75,'#e8c14e',-1))],

 mind:ev=>[[[-13,ev?2.2:3.4,-13,2.6],[12.5,ev?3:5.6,-15,3.1],[2.5,ev?4.6:9.4,-24,2.7]].map(([x,y,z,r],i)=>[S(r,'#8fbf8a',x,y,z,[1,.28,.8]),C(.15,r*.92,r*1.25,'#b79ac9',x,y-r*1.25,z,9),i===1?[C(.55,.55,2.4,'white',x,y+.6,z,14),C(.8,.02,1.4,'#e07f9c',x,y+3,z,14)]:[RG(3,k=>S(.55,'#e79ab4',x-.9+k*.9,y+1.25+(k%2)*.4,z)),RG(3,k=>C(.07,.05,1,'#8a6a5a',x-.9+k*.9,y+.3,z,6))]]),
  RG(26,i=>{const s=.28+(i*7%4)*.16,x=(i%2?1:-1)*(9.2+(i*5.7%4.4));return B(s,s,s,['#8fd6dd','#c7a9e4','#f2a9c0','#f6e0a0'][i%4],x,-1.4+(i*2.3%5.4),-7+(i*3.7%11))}),
  S(1.7,'#f6d79a',ev?-5.5:-7.5,ev?6.2:12,-26),rot(M(geo('halo3',()=>new T.TorusGeometry(2.7,.13,8,44)),'#e79ab4',ev?-5.5:-7.5,ev?6.2:12,-26),1.25,.25,0)],

 river:m9=>{const far=m9===1,y=far?-14:m9?-19:-30,k=far?2.1:1,z0=far?-96:m9?-38:-50,z1=far?-236:m9?-150:-190,mid=(z0+z1)/2,br=(x,c)=>grp(B(3.4*k,.7*k,z0-z1+16,'#d5d8d6',x,y+3.2*k,mid),RG(7,i=>B(2.2*k,3.6*k,1.6*k,'conc',x,y-.2,z0-6-i*(z0-z1-12)/6)),RG(6,i=>{const L=(z0-z1-12)/6,m=z0-6-(i+.5)*L;return RG(7,j=>{const p=t=>[x+1.9*k,y+3.7*k+Math.sin(t)*4.4*k,m+Math.cos(t)*L*.47];return limb(p(Math.PI*j/7),p(Math.PI*(j+1)/7),.3*k,.3*k,c,5)})}));
  return [B(620,.3,z0-z1,raw('#6fa6b4'),0,y-.3,mid),B(620,.5,15*k,raw('#8fae69'),0,y-.3,z0+7*k),B(620,.2,4.5*k,raw('#8a8c90'),0,y+.25,z0+9*k),RG(24,i=>B(far?1.7:2.1,far?.6:.8,1,['white','#b8493a','#46566b','#d9a93f'][i%4],-88*k+i*7.7*k,y+.46,z0+(i%2?8:10)*k)),
   RG(20,i=>S(1.7*k,i%2?'#7f9d5a':'#94a86c',-84*k+i*9.2*k,y+1.2*k,z0+3*k,[1.2,1,1])),RG(24,i=>B(7*k,.05,.5*k,'white',(i*37%150-75)*k,y+.02,z0-8-(i*23%(z0-z1-16)))),
   br(far?-60:-31,'#b8493a'),br(far?74:48,'#5f8f8a'),
   B(620,1.2,16*k,raw('#93ab70'),0,y-.3,z1-7*k),RG(46,i=>{const h=(7+(i*5.3%10))*k,x=(-110+i*4.9)*k;return [B(3.6*k,h,3.4*k,['#e4e0d5','#cfd8d9','#d9cbb4'][i%3],x,y+.9,z1-(12+(i%3)*6)*k),RG(3,j=>B(3*k,.5*k,.2*k,'black',x,y+.9+h*(.25+j*.25),z1-(10.2+(i%3)*6)*k))]}),
   [[-70,38,15],[20,60,19],[100,44,14]].map(([x,r,h])=>S(1,raw('#8ba184'),x*k,y,z1-70*k,[r*k,h*k,12])),B(1.1*k,9*k,1.1*k,'white',20*k,y+17.5*k,z1-68*k),S(1.7*k,'white',20*k,y+26*k,z1-68*k)]}};
const LANDS={deep:'#c9b98c',mind:'#cfc3e6',mars:RED};

const under=(x0,x1,z0,z1,n)=>{const w=x1-x0,x=(x0+x1)/2,d=z1-z0,z=(z0+z1)/2;return [RG(n,i=>{const y=-.5-(i+1)*2.65;return [B(w-.5,2.3,d-.5,i%2?'#9fb6bd':'#b3c5c9',x,y+.3,z),B(w,.32,d,'white',x,y-.02,z),B(w*.3,.85,.4,'white',x-w*.28+(i%2)*w*.5,y+.32,z1-.1)]}),RG(6,i=>B(.16,n*2.65,.16,'white',x0+.6+i*(w-1.2)/5,-.5-n*2.65,z1-.2))]};
const fence=(x0,x1,z0,z1,h,front)=>[B(x1-x0,h,.05,'glass',(x0+x1)/2,0,z0),B(x1-x0,.06,.08,'white',(x0+x1)/2,h,z0),[x0,x1].map(x=>[B(.05,h,z1-z0-.1,'glass',x,0,(z0+z1)/2),B(.08,.06,z1-z0-.1,'white',x,h,(z0+z1)/2)]),front?[B(x1-x0,front,.05,'glass',(x0+x1)/2,0,z1),B(x1-x0,.05,.08,'white',(x0+x1)/2,front,z1)]:0];

const pad3=(x,z,w,d)=>grp(B(w,.03,d,'#7f8488',x,.01,z),[-1,1].map(s=>[B(w-.3,.02,.1,'#e8c14e',x,.045,z+s*(d/2-.15)),B(.1,.02,d-.4,'#e8c14e',x+s*(w/2-.15),.045,z)]));
const town=(k,ev)=>{if(LANDS[k])return grp(B(900,.02,700,raw(LANDS[k]),0,k==='mind'?-60:-.5,-300),ev?LAND[k](1):0);if(k==='river')return grp(B(900,.05,700,raw('#a9b39c'),0,ev?-14.6:-30.9,-310),ev?LAND.river(1):0);const L=['felt','sand'].includes(GROUND[k]),y=k==='pent'?-46:-.13,g=k==='base'?'street':GROUND[k]==='felt'?'field':GROUND[k]==='sand'?'sand':'street',sky=(x,n,z,w=9,h=0)=>at(mass(w,n,6,0,0),x,y+h,z);
  if(k==='ice')return grp(B(900,.02,700,'ice',0,-.13,-310),[[-18,7],[3,9],[24,6]].map(([x,q])=>S(1,'ice',x,-1,-60,[9,q,6])));
  return grp(k==='base'?[B(900,.1,560,'street',0,1.42,-283.6),B(30,1.52,3.6,'paper',-17.24,0,-.7),B(30,1.52,3.6,'paper',17.24,0,-.7),B(900,.02,70,'street',0,-.13,25)]:B(900,.02,700,g,0,y,-310),
   k==='pent'?[B(40,.12,7,'conc',0,-.121,-.7),[[-34,9,-40],[-16,10,-62],[6,8,-46],[24,10,-58],[42,9,-44],[-52,10,-60]].map(([x,n,z])=>sky(x,n,z,11))]:k==='mansion'?[pine(-9,-9,7),pine(-6.6,-13,8),pine(8.6,-10,7),B(9,.1,2.4,'conc',0,-.12,2.6)]:k==='jeju'?B(900,.05,460,'sea',0,-.12,-255):L&&k!=='hanok'&&k!=='seoul'?[tree(-6,-9,5,1,3),tree(5.4,-12,6,1,2),[[-40,26,3.2],[18,46,4.4],[70,30,3.4]].map(([x,r,q])=>S(1,'hill',x,-1,-150,[r,q,8]))]:k==='hanok'?[tree(-5.6,-6,5,1,3),pine(5.4,-8,6),B(26,1.3,.4,'white',0,0,-12),B(26.6,.22,.8,'grey',0,1.3,-12)]:
   [[-15,3,-20],[-4,2,-26],[7.5,3,-24],[19,3,-20]].map(([x,n,z],i)=>sky(x,n+(k==='seoul'?1:0),z,9)))};

const TWO=['seoul','metro','local','rent','jeonse','shoph','city','river','gang'];

const UP={
 metro:y=>[at(F.sofa('#7fa0a8'),1.6,y,-1.9),C(.8,.8,.08,'#46566b',-1.2,y+.32,-.9,26),[0,2.1,4.2].map(a=>limb([-1.2+Math.cos(a)*.7,y,-.9+Math.sin(a)*.7],[-1.2+Math.cos(a)*.7,y+.34,-.9+Math.sin(a)*.7],.03,.03,'dark',5)),at(cut('p3k'),-1.2,y+.42,-.8),[.2,.5,.35].map((x,i)=>B(.24,.22,.24,['#a83a2a','#d9a93f','#7f9160'][i],x+i*.1,y+(i>1?.22:0),-1))],
 seoul:y=>[at(F.kitchen(1.8),-1.3,y,-2.2),at(F.table(1.3,.8),-.9,y,-.9),[.7,2.5].map(x=>[-.35,.35].map(d=>limb([x+d,y,-.9],[x-d,y+1.15,-.9],.02,.02,'grey',5))),[-.3,-.1,.1,.3].map(z=>limb([.7,y+1.1,-.9+z],[2.5,y+1.1,-.9+z],.01,.01,'grey',4)),['#f4ebdd','#7fa0a8','#c9877c','#d9a93f'].map((c,i)=>B(.34,.6,.02,c,.95+i*.42,y+.5,-.6))],
 river:y=>[at(piano(),1.5,y,-1.2,-.3),at(F.sofa('#8a9468'),-1.7,y,-1.8,0,1.2),B(1.2,.8,.03,'#a86a5a',-1.7,y+1.25,-2.75)],
 gang:y=>[at(F.shelf(1.2),-1.9,y,-2.3),at(F.boxes(),-.4,y,-1.6),at(F.boxes(),.9,y,-2,.4,1.2),at(F.boxes(),1.8,y,-1.2,-.3,.9),B(.7,1.3,.6,'#d8d2b4',2.2,y,-2.2)]};

const nook=k=>{const w=ROOMS[k][0];return grp(...{gosi:[at(F.desk(),.62,0,-1.45,0,.85)],cube:[],van:[],base:[at(F.shelf(1,1.5),1.5,0,-2),at(F.boxes(),1.4,0,-.5,.2,.8)],parents:[at(F.desk(),1.6,0,-2.1),at(F.shelf(.9),2.05,0,-.7,-1.57)],rent:[at(F.kitchen(1.1),1.2,0,-1.95,0,.95)],hanok:[C(.5,.5,.06,'walnut',1.5,.26,-1.1,24),C(.3,.36,.26,'walnut',1.5,0,-1.1,8),B(.6,.08,.6,'#8a4434',.7,0,-1.1),B(.6,.08,.6,'#46566b',2.3,0,-1.1)],
 yard:[B(2,.07,.85,'walnut',1.8,.7,-1.1),[1,2.6].map(x=>B(.1,.7,.7,'walnut',x,0,-1.1)),B(1.9,.06,.32,'wood',1.8,.42,-.3),[1.1,2.5].map(x=>B(.07,.42,.28,'wood',x,0,-.3))],
 metro:[B(1.9,.9,.75,'white',1.5,0,-1.1),B(2,.06,.85,'dark',1.5,.9,-1.1),[.9,1.5,2.1].map(x=>[C(.17,.17,.05,'wood',x,.62,-.35),C(.03,.03,.62,'dark',x,0,-.35,8)]),[1.1,1.9].map(x=>[C(.01,.01,.75,'dark',x,1.75,-1.1,5),C(.16,.07,.16,'lamp',x,1.6,-1.1)]),at(F.kitchen(1.1),2.05,0,-2.5,0,.9)],
 seoul:[at(F.table(1.4,.8),1.45,0,-1.2),[1.1,1.8].map(x=>at(F.chair(),x,0,-.6,PI1)),[1.75,2.4].map((x,i)=>grp(B(.6,1.8,.6,i?'#c9c4b8':'grey',x,0,-2.3),B(.03,.7,.04,'dark',x-.2,.8,-1.98)))],
 shoph:[],city:[],pangyo:[],river:[at(F.chair('#a9865c'),2.35,0,-1.1,-.9,1.25),C(.28,.28,.04,'walnut',1.65,.45,-1.2),C(.03,.03,.45,'dark',1.65,0,-1.2,8)],
 gang:[B(.72,1.6,.62,'#d8d2b4',2.3,0,-2.2),B(.03,.5,.04,'dark',2.02,.8,-1.87),at(F.table(1.1,.7),1.35,0,-1.2),C(.2,.26,.34,'#5e7f92',1.9,0,-.1,18),C(.24,.24,.02,raw('#b5642f'),1.9,.33,-.1,18)],
 deep:[],mind:[],mars:[],
 pent:[at(piano(),2.9,0,-1.3,-.35)],mansion:[]}[k]||[at(F.table(Math.min(2.2,w*.27),.8),w*.24,0,-1.7),...[-.35,.35].map(x=>at(F.chair(),w*.24+x,0,-1.15,Math.PI))])};
const PI1=Math.PI,tv=(w=1.5)=>grp(B(w*1.15,.35,.36,'walnut'),B(w,w*.56,.05,'black',0,.45,0)),

 steps3=(n,w,h,d,c,open)=>Array.from({length:n},(_,i)=>B(d,open?.07:h*(i+1),w,c,i*d,open?h*(i+1)-.07:0,0)),
 rail=(x0,x1,y,z,c='dark')=>[B(Math.abs(x1-x0),.05,.05,c,(x0+x1)/2,y+.9,z),Array.from({length:Math.round(Math.abs(x1-x0)/.3)+1},(_,i,q=Math.round(Math.abs(x1-x0)/.3))=>B(.03,.9,.03,c,x0+(x1-x0)*i/q,y,z))],
 piano=()=>grp(at(grp(E('piano',[[-.75,-.7],[.75,-.7],[.75,.1],[.35,.35],[.15,.95],[-.35,1.15],[-.75,.9]],.28,'#3c3f42').rotateX(-PI1/2)),0,.82,0),[[-.6,.55],[.6,.55],[-.3,-.8]].map(([x,z])=>C(.05,.04,.7,'dark',x,0,z,8)),B(1.3,.05,.2,'white',0,.72,.78),B(.8,.42,.32,'dark',0,0,1.3)),

 INSIDE={
 deep:()=>[at(F.sofa('#e0a04c'),-1.85,0,-1.6,0,1.2),B(2.4,.02,1.6,'#5f8fa0',-1.6,.005,-.7),at(F.lamp(),-2.95,0,-2),C(.09,.09,2.5,'brass',2.95,0,-2.3,12),C(.09,.09,2.5,'brass',2.7,0,-2.3,12),at(M(geo('valve',()=>new T.TorusGeometry(.26,.045,8,26)),'red'),2.83,1.35,-2.12),at(F.desk(),1.7,0,-2.1),B(.9,.06,.3,'white',1.4,2.45,-1.4),limb([-.2,.0,-2.5],[-.2,1.3,-2.5],.03,.03,'dark',6),limb([-.45,1.2,-2.55],[.35,1.5,-2.2],.09,.12,'brass',12)],
 mind:()=>[at(F.sofa('#f4ead8'),-2.1,0,-1.8,0,1.55),B(3.4,.02,2.2,'#e7b9cb',-1.9,.005,-.7),at(piano(),2.35,0,-1.4,-.35),[-3.4,3.4].map(x=>C(.17,.2,3.4,'white',x,0,-2.7,16)),C(.02,.02,.6,'gold',0,2.8,-.7,6),C(.8,.8,.05,'gold',0,2.75,-.7,28),RG(10,i=>S(.08,'lamp',Math.cos(i*.628)*.8,2.88,-.7+Math.sin(i*.628)*.8,[1,1.4,1])),glow(0,2.4,-.3,.9,6),RG(5,i=>B(.36,.2,.24,'gold',.35+(i%3)*.4-(i>2?-.2:0),(i/3|0)*.21,-2.5))],
 mars:()=>[at(F.bed('#c98a3a',1.2),-2.35,0,-1.6),at(F.desk(),-.75,0,-2.3),[0,1,2].map(r=>[B(1.9,.06,.5,'white',2,.45+r*.72,-2.4),RG(6,i=>S(.15,i%2?'#6f9a4f':'#8fb35f',1.25+i*.3,.62+r*.72,-2.4,[1,1.1,1])),B(1.7,.03,.1,'lamp',2,1.02+r*.72,-2.3)]),[1.03,2.97].map(x=>B(.06,2.2,.5,'grey',x,0,-2.4)),at(grp(S(.3,'white',0,1.55,0),S(.22,'gold',0,1.56,.13,[1,.85,.8]),B(.6,.7,.36,'white',0,.65,0),[-.17,.17].map(x=>B(.2,.6,.24,'white',x,.05,0)),[-.42,.42].map(x=>B(.18,.62,.2,'white',x,.7,0)),B(.24,.16,.06,'red',.1,1.05,.19)),.5,0,-2.2)],
 yard:()=>[B(1.1,.5,.8,'brick',-2.7,0,-2.3),B(.7,.75,.5,'#3f4346',-2.7,.5,-2.3),B(.42,.36,.04,'#d98a4a',-2.7,.68,-2.04),C(.09,.09,1.65,'#3f4346',-2.7,1.25,-2.4,12),Array.from({length:9},(_,i)=>rot(C(.09,.09,.5,i%2?'wood':'walnut',-1.8+(i%3)*.19,(i/3|0)*.17-.16,-2.45,10),PI1/2,0,0)),at(F.sofa('#a98764'),-1.1,0,-1.5,.25,.95)],
 jeju:()=>[B(2.2,.34,1.3,'wood',-1.7,0,-1.6),B(2.1,.1,1.2,'white',-1.7,.34,-1.6),B(.5,.14,.9,'#7fa0a8',-2.4,.44,-1.6),rot(E('surf',[[-.26,0],[.26,0],[.3,.9],[.2,1.7],[0,2.1],[-.2,1.7],[-.3,.9]],.06,'#c98a3a'),-.12,0,.06).translateX(2.95).translateY(.02).translateZ(-2.4),[0,1].map(i=>grp(B(.55,.3,.4,'#bd9566',2.3-i*.62,0,-.2),Array.from({length:6},(_,k)=>S(.085,'#d98a3a',2.12-i*.62+(k%3)*.18,.33,-.3+(k/3|0)*.18))))],
 metro:()=>[at(F.sofa('#8c8f8a'),-1.75,0,-1,PI1/2.6,1.15),at(tv(1.9),-1.3,0,-2.6),at(F.plant(),-.1,0,-2.4,0,1.2)],
 seoul:()=>[at(F.sofa('#7a5f4a'),-1.55,0,-1.9,0,1.15),B(1,.3,.5,'walnut',-1.5,0,-.75),at(F.plant(),-.1,0,-2.3,0,1.35),B(1.1,.55,.03,'#6d7a5f',-1.55,1.65,-2.66)],
 river:()=>[at(F.sofa('#d6cfc2'),-1.75,0,-1.1,PI1/2.3,1.25),B(2.3,.02,1.7,'#8397a1',-.3,.005,-1.2),at(grp([0,2.1,4.2].map(a=>limb([0,1.15,0],[Math.cos(a)*.38,0,Math.sin(a)*.38],.02,.02,'dark',5)),limb([-.12,1.1,.35],[.12,1.45,-.4],.06,.09,'white',12)),.75,0,-2)],
 gang:()=>[at(F.sofa('#7a4a30'),-1.55,0,-1.9,0,1.05),[-2.05,-1.5,-.95].map((x,i)=>B(.42,.36,.1,['#a86a5a','#b98a35','#a86a5a'][i],x,.42,-1.9)),[[-2.72,.5],[2.72,.5]].map(([x])=>B(.1,2.4,.12,'#7a3f2a',x,0,-2.58)),B(5.5,.14,.12,'#7a3f2a',0,2.24,-2.58),B(5.5,.14,.1,'#7a3f2a',0,0,-2.6),B(1.5,.07,.35,'lamp',0,2.3,-1.2),at(F.boxes(),-2.2,0,-.5,.2,.6)],
 pent:()=>[at(F.sofa('#d6cfc2'),-2.6,0,-1.9,0,1.5),at(F.sofa('#d6cfc2'),-4,0,-.5,PI1/2,1.1),B(3.4,.02,2,'#8a9488',-2.4,.005,-.8),B(1.3,.28,.7,'dark',-2.3,0,-.6),limb([-4.2,0,-2.6],[-4.2,2.3,-2.6],.03,.03,'brass',6),limb([-4.2,2.3,-2.6],[-3.1,2.5,-1.6],.03,.03,'brass',6),S(.2,'lamp',-3.1,2.4,-1.6),glow(-3.1,2.2,-1.4,.8,5)],
 mansion:()=>[[-1,1].map(s=>grp(Array.from({length:10},(_,i)=>B(.3,.19*(i+1),1.25,'white',s*(4.5-i*.3),0,-2.7)),limb([s*4.6,.95,-2.06],[s*1.7,2.8,-2.06],.045,.045,'gold',8),Array.from({length:10},(_,i)=>B(.03,.85,.03,'gold',s*(4.5-i*.3),.19*(i+1),-2.06)))),B(3.4,.16,1.3,'white',0,1.76,-2.7),rail(-1.6,1.6,1.92,-2.06,'gold'),B(1.7,1.76,.08,'walnut',0,0,-2.1),B(2.2,.03,3,raw('#8a3a2c'),0,.005,-.4),
  C(.02,.02,.7,'gold',0,3.3,-.6,6),[[.75,3.2],[.45,2.95]].map(([r,y])=>[C(r,r,.05,'gold',0,y,-.6,28),Array.from({length:10},(_,i)=>S(.075,'lamp',Math.cos(i*.628)*r,y+.13,-.6+Math.sin(i*.628)*r,[1,1.4,1]))]),glow(0,2.8,-.2,1,7),[-1,1].map(s=>grp(C(.2,.3,.7,'white',s*4.6,0,.2,16),at(F.plant(),s*4.6,.55,.2,0,1.3)))],
 hanok:()=>[Array.from({length:6},(_,i)=>at(grp(B(.55,1.25,.04,'#e9dfca'),limb([0,.15,.03],[(i%2?.1:-.1),.95,.03],.015,.01,'#5b6063',5),S(.07,i%2?'#a86a5a':'#6d7a5f',(i%2?.1:-.1),.85,.03,[1.4,1,.3])),-2.85+i*.5,0,-2.28,i%2?.22:-.22)),B(1.5,.12,.8,'#c9b27a',-1.6,0,-1.3)],
 city:()=>[at(F.sofa('#6d7a5f'),-1.9,0,-1.9,0,1.15),B(1,.32,.5,'walnut',-1.9,0,-.8),at(steps3(9,1,.3,.29,'walnut')[0]&&grp(steps3(9,1,.3,.29,'walnut')),.55,0,-2.2),limb([.5,1.1,-1.66],[2.9,3.6,-1.66],.045,.045,'walnut',8),Array.from({length:9},(_,i)=>B(.035,.85,.035,'walnut',.55+i*.29,.3*(i+1),-1.66)),at(F.lamp(),-3,0,-2.1)],
 pangyo:()=>[at(F.sofa('#c9c4b8'),-1.9,0,-.9,0,1.35),B(3,.02,2,'#8a9488',-1.8,.005,-.6),steps3(12,1.1,.24,.28,'walnut',1).map(o=>{o.position.x+=.3;o.position.z=-2.5;return o}),B(.1,2.9,.1,'white',.1,0,-3.05),limb([.3,1.1,-1.95],[3.4,3.8,-1.95],.025,.025,'dark',6),B(2.6,.14,1.6,'white',-2.35,2.75,-2.4),rail(-3.6,-1.1,2.89,-1.64),at(F.shelf(1.6,1.3),-2.6,2.89,-3),[[-.4,2.6],[.05,3.1],[-.75,3.3]].map(([x,y])=>[C(.01,.01,4.6-y,'dark',x,y,-.5,5),S(.2,'lamp',x,y,-.5)]),glow(-.4,2.6,-.3,.8,6)]};
const van=()=>at(grp(B(6,.3,2.3,'dark',0,.45,0),E('vanside',[[-3,0],[3.1,0],[3.1,.9],[2.5,1.9],[1.9,2.3],[-3,2.3]],.06,'white',0,.75,-1.1,.02),E('vanroof',[[-3,2.3],[1.9,2.3],[2.5,1.9],[3.1,.9],[3.16,.95],[2.55,2],[1.92,2.42],[-3,2.42]],2.2,'white',0,.75,0),B(.08,2.3,2.2,'white',-3,.75,0),B(5.8,.03,2.1,'mine',0,.75,0),at(F.bed('#b98a35',1.2),-2,.78,0,1.57,.95),at(F.kitchen(1.2),.5,.78,-.75,0,.85),[-1.9,2].map(x=>wheel(x,1.02,.42))),0,-.12,-.4);
function roomOf(k,ax){if(k==='van')return van();let [w,d,h,ww,wh,fl]=ROOMS[k];if(ax&&k==='base'){h=2.5;ww=3.4;wh=.82}const z=1.1,zb=z-d,sill=k==='base'?1.52:wh>2?.05:.9,sx=(w-ww)/2,W=(...a)=>B(...a),f=[];
  f.push(W(w+.3,.12,d,fl,0,-.12,z-d/2),W(.14,h,d,'white',-w/2-.07,0,z-d/2),W(.14,h,d,'white',w/2+.07,0,z-d/2),W(w+.28,.14,d,'ceil',0,h,z-d/2),
   W(w,sill,.14,'white',0,0,zb-.07),W(w,h-sill-wh,.14,'white',0,sill+wh,zb-.07),W(sx,wh,.14,'white',-(ww+sx)/2,sill,zb-.07),W(sx,wh,.14,'white',(ww+sx)/2,sill,zb-.07));
  const n=Math.max(1,Math.round(ww/1.5));for(let i=0;i<=n;i++)f.push(W(.045,wh,.06,'wood',-ww/2+ww*i/n,sill,zb));f.push(W(ww,.045,.06,'wood',0,sill+wh-.045,zb),W(ww,.045,.08,'wood',0,sill,zb));
  if(k==='gosi'||k==='cube')f.push(at(F.bed('#7d8a92',.8),-.68,0,-.8));
  else if(k==='base')f.push(at(F.bed('#8a4434',1.2),-1.35,0,-1.2));
  else if(k==='parents')f.push(at(F.bed('#46566b',1.2),-1.7,0,-1.35));
  else if(k==='rent')f.push(at(F.bed('#8a4434',1.2),-1.25,0,-1.2));
  else if(k==='hanok')f.push([-3.1,-1.8,1.8,3.1].map(x=>C(.1,.1,h,'wood',x,0,zb+.14)),[-2,-.7,.7,2].map(x=>W(.14,.18,d,'wood',x,h-.2,z-d/2)),INSIDE.hanok(),[E('hroof',[[-4.7,.16],[-4.2,.02],[-3,-.04],[3,-.04],[4.2,.02],[4.7,.16],[3.9,1.15],[4.05,1.42],[3,1.3],[-3,1.3],[-4.05,1.42],[-3.9,1.15]],4.6,'tile',0,2.74,-.75),Array.from({length:30},(_,i)=>{const x=-4.2+i*.29;return limb([x,.02+2.74+Math.max(0,Math.abs(x)-3)*.08,1.6],[x*.9,3.98,1.56],.05,.05,'tile',6)}),B(8.7,.1,4.8,'wood',0,2.62,-.75)]);
  else if(INSIDE[k])f.push(INSIDE[k]());
  else f.push(at(F.sofa('#8c8f8a'),-w*.27,0,-1.6,0,Math.min(1.3,w/5.2)),at(F.lamp(),-w*.44,0,-1.9),at(F.plant(),w*.42,0,-2.1,0,1.5));
  if(k==='gosi'&&!ax||k==='cube')for(const [x,y] of [[-2.55,0],[2.55,0],[-2.55,2.6],[0,2.6],[2.55,2.6]])f.push(W(2.5,y?.1:.12,d,'grey',x,y-(y?.1:.12),z-d/2),W(.14,2.42,d,'white',x-1.2,y,z-d/2),W(.14,2.42,d,'white',x+1.2,y,z-d/2),W(2.5,2.42,.14,'white',x,y,zb-.07),W(2.5,.06,d,'ceil',x,y+2.42,z-d/2),at(F.bed('#dddddd',.8),x-.65,y,-.8),at(F.desk(),x+.6,y,-1.45,0,.85));

  const u=h+.14,shell=[W(w+.3,2.4,.1,'white',0,u,zb+.1),W(.14,2.4,d,'white',-w/2-.07,u,z-d/2),W(.14,2.4,d,'white',w/2+.07,u,z-d/2),W(w+.28,.14,d,'white',0,u+2.4,z-d/2)];
  const home2=y=>[at(F.sofa('#8a4434'),-1.5,y,-1.8,0,1.1),at(tv(1.3),.1,y,-2.45),at(F.kitchen(1.2),1.75,y,-2.3,0,.95),at(F.table(1.1,.7),1.5,y,-.9),at(F.lamp(),-2.5,y,-2.2)];
  if(k==='shoph')f.push(shell,ax?[home2(u),B(2.3,1,.6,'walnut',1.1,0,-1.1),B(2.4,.06,.7,'white',1.1,1,-1.1),B(.6,.42,.42,'grey',1.7,1.06,-1.1),[.5,.8,1.05].map(x=>C(.06,.08,.13,'white',x,1.06,-1)),B(2,.75,.05,'#3f4346',1.2,1.55,-2.64),Array.from({length:6},(_,i)=>B(.5,.04,.02,'white',.65+(i%2)*.95,1.68+(i/2|0)*.2,-2.6)),[-1.9,-.9].map(x=>[C(.34,.34,.04,'wood',x,.72,-1.5,24),C(.03,.03,.72,'dark',x,0,-1.5,8),at(F.chair('dark'),x-.1,0,-.95,PI1)]),[.5,1.1,1.7].map(x=>[C(.01,.01,.55,'dark',x,2.05,-1,5),C(.13,.05,.13,'lamp',x,1.93,-1)])]:[home2(0),at(F.bed('#6d7a5f',1.2),-1.8,u,-1.5),at(F.desk(),.2,u,-2.3),at(F.shelf(1.1),1.8,u,-2.5)]);
  else if(k==='city')f.push(shell,at(F.bed('#46566b',1.5),-2.1,u,-1.4),at(F.desk(),-.4,u,-2.3),rail(.4,3.1,u,-1.62,'walnut'),at(F.shelf(1.2),2.4,u,-2.6),at(F.plant(),.35,u,-2.5,0,1.1));
  else if(UP[k])f.push(shell,UP[k](u));
  else if(TWO.includes(k))f.push(W(w+.3,2.4,.1,'white',0,h+.14,z-d+.1),W(.14,2.4,d,'white',-w/2-.07,h+.14,z-d/2),W(.14,2.4,d,'white',w/2+.07,h+.14,z-d/2),W(w+.28,.14,d,'white',0,h+2.54,z-d/2),at(F.shelf(1.2),-w*.3,h+.14,-2.1),at(F.table(1.4,.8),w*.12,h+.14,-1.3),at(F.chair(),w*.12-.35,h+.14,-.7,Math.PI),at(F.lamp(),w*.4,h+.14,-2));
  return grp(f)}
const GROUND={parents:'conc',rent:'grey',jeonse:'conc',shoph:'conc',city:'felt',river:'felt',pangyo:'felt',gang:'conc',local:'felt',metro:'conc',seoul:'felt',yard:'felt',jeju:'sand',hanok:'sand',van:'felt',pent:'conc',gosi:'grey',base:'conc',mansion:'felt',cube:'white',ice:'ice',deep:'sand',mind:'white',mars:'sand'};
const NAME3={cube:'배급 주택'};

const PET=Object.fromEntries(['cat','dog','turtle','horse'].map(k=>[k,()=>cut(k)]));
const wheel=(x,z,r=.33)=>grp(rot(C(r,r,.22,'dark',x,r-.11,z,24),1.5708,0,0),rot(C(r*.62,r*.62,.235,'grey',x,r-.11,z,18),1.5708,0,0));
const carBody=(k,low,up,c,w=1.75,wb=1.35)=>grp(E(k+'a',low,w-.16,c,0,0,0,.07),E(k+'b',up,w-.34,'dark',0,0,0,.05),[-wb,wb].map(x=>[wheel(x,w/2-.1),wheel(x,-w/2+.1)]));
const CAR={
 bus:()=>grp(B(4.9,.55,1.5,'#3f7f6a',0,.3,0),B(4.9,.1,1.52,'#e9d9a8',0,.85,0),B(4.8,.85,1.42,'black',0,.95,0),[-2.4,-1.2,0,1.2,2.4].map(x=>B(.12,.87,1.5,'#3f7f6a',x,.94,0)),B(4.9,.42,1.5,'#3f7f6a',0,1.8,0),B(1.5,.24,.04,'#f4ebdd',-1.2,1.88,.76),B(.75,1.35,.05,'#cfe3e6',1.8,.42,.76),[-1.5,1.5].map(x=>[wheel(x,.72,.36),wheel(x,-.72,.36)])),
 bike:()=>grp([-.52,.52].map(x=>[M(geo('tyre',()=>new T.TorusGeometry(.33,.022,8,30)),'dark',x,.35,0),Array.from({length:6},(_,i)=>limb([x,.35,0],[x+Math.cos(i*1.047)*.32,.35+Math.sin(i*1.047)*.32,0],.004,.004,'grey',4))]),[[[-.52,.35],[-.12,.32]],[[-.12,.32],[-.22,.82]],[[-.52,.35],[-.2,.74]],[[-.12,.32],[.36,.74]],[[-.2,.74],[.36,.76]],[[.52,.35],[.33,.95]]].map(([a,b])=>limb([...a,0],[...b,0],.018,.018,'#2f5d50',7)),limb([.33,.95,-.26],[.33,.95,.26],.014,.014,'dark',6),B(.26,.05,.13,'dark',-.24,.82,0)),
 sedan:()=>carBody('sed',[[-2.2,.32],[2.2,.32],[2.22,.62],[1.9,.82],[1,.92],[-1.6,.94],[-2.2,.86]],[[-1.55,.92],[.95,.92],[.25,1.36],[-.95,1.38]],'#8397a1'),
 used:()=>grp(carBody('use',[[-1.5,.32],[1.5,.32],[1.55,.62],[1.35,.85],[.85,.92],[-1.4,.95],[-1.5,.86]],[[-1.4,.93],[.8,.92],[.35,1.5],[-1.25,1.52]],'#c9a94a',1.5,.95),B(.5,.2,.03,'#8f7a3c',.4,.55,.78),B(.34,.24,.03,'#e4ddcc',-.7,.5,.78)),
 jet:()=>grp(loft('jetb',[[-3.6,.05,.05],[-3,.35,.35],[-1.6,.62,.62],[1.8,.62,.62],[3.1,.34,.34],[3.6,.06,.06]],'white',28).rotateZ(-1.5708).translateY(0),E('jetw',[[-.9,-3.6],[-.2,-3.6],[1.1,0],[-.2,3.6],[-.9,3.6],[-.6,0]],.1,'white',0,0,0).rotateX(1.5708),E('jett',[[-3.4,0],[-2.3,0],[-3.1,1.7],[-3.7,1.7]],.1,'#46566b',0,.4,0),E('jett2',[[-3.6,-1.3],[-3.2,-1.3],[-2.7,0],[-3.2,1.3],[-3.6,1.3]],.08,'white',0,1.9,0).rotateX(1.5708),[[2.4,0],[-.9,.6],[-.9,-.6]].map(([x,z])=>[B(.07,.8,.07,'grey',x,-1.1,z),rot(C(.2,.2,.14,'dark',x,-1.05,z,16),1.5708,0,0)]),[-1,1].map(q=>rot(C(.26,.22,1.1,'grey',-1.9,.0,q*.95,18),0,0,1.5708)),Array.from({length:7},(_,i)=>[-1,1].map(q=>S(.11,'dark',-1.2+i*.5,.22,q*.56,[1,1.2,.4])))),
 sport:()=>grp(carBody('spo',[[-2.15,.26],[2.2,.24],[2.24,.42],[1.6,.62],[.7,.74],[-1.4,.84],[-2.15,.8]],[[-1.2,.78],[.7,.72],[-.05,1.08],[-.7,1.1]],'red',1.85),B(.3,.04,1.6,'dark',-2.05,1.0,0),[-.5,.5].map(z=>B(.08,.16,.05,'dark',-2.02,.86,z))),
 limo:()=>carBody('drv',[[-2.7,.34],[2.7,.34],[2.72,.72],[2.3,.92],[1.4,1],[-2,1.02],[-2.7,.96]],[[-1.95,1],[1.3,1],[.65,1.46],[-1.35,1.48]],'#2b2f33',1.9,1.75),driver:()=>grp(carBody('drv',[[-2.7,.34],[2.7,.34],[2.72,.72],[2.3,.92],[1.4,1],[-2,1.02],[-2.7,.96]],[[-1.95,1],[1.3,1],[.65,1.46],[-1.35,1.48]],'black',1.9,1.75),at(cut('waiter'),-.6,0,1.35)),
 yacht:()=>grp(B(6.6,.07,3.4,'water'),loft('hull',[[0,2.1,.25],[.3,2.5,.6],[.85,2.8,.8]],'white',36),B(4.6,.05,1.15,'wood',-.1,.83,0),E('cabin',[[-1.2,0],[1,0],[.5,.5],[-1.1,.5]],.8,'white',-.2,.88,0,.03),B(1.2,.18,.92,'dark',-.4,1.06,0),C(.045,.03,6.4,'grey',.5,.88,0,8),limb([.5,1.75,0],[-2.1,1.7,0],.03,.03,'grey',6),E('sailm',[[0,0],[-2.5,.05],[-.15,5]],.02,'#f0ebe0',.42,1.85,0),E('sailj',[[0,0],[1.9,-.55],[.05,4.3]],.02,'#f7f4ec',.58,1.6,0))
};
const OLDP={
 park:()=>grp(at(cut('bench'),0,0,.3),tree(-1.7,-.8,3.4,0,6)),
 farm:()=>grp([0,1,2].map(r=>[B(3.2,.22,.6,'#6b4f3a',0,0,-1+r*1),Array.from({length:9},(_,i)=>S(.13,i%2?'#7f9160':'#98a873',-1.4+i*.35,.27,-1+r*1,[1,.8,1]))]),at(cut('farm'),-.6,0,.75)),
 robot:()=>grp(at(cut('bench'),.2,0,0),at(cut('robot',1.9),-1.2,0,.6)),
 silver:()=>grp(B(4,.12,3,'conc'),[-1.8,1.8].flatMap(x=>[-1.3,1.3].map(z=>B(.1,3.3,.1,'white',x,.12,z))),B(4.3,.14,2.9,'wood',0,3.42,-.35),at(cut('dance'),-.4,.12,.9),at(cut('waiter'),1.2,.12,.8)),
 villa:()=>grp(B(3.4,.16,2.4,'conc'),B(2.6,1.5,1.4,'white',-.1,.16,-.4),B(3,.14,1.9,'wood',-.1,1.66,-.3),B(1.5,1,.05,'glass',-.4,.3,.32),at(cut('bench'),-.5,0,1.7),at(cut('waiter'),1.3,0,1.4)),
 cruise:()=>grp(B(4.6,.07,2.6,'water'),E('ship',[[-2,.8],[2.2,.8],[1.7,.05],[-1.9,.05]],.8,'white',0,0,0,.04),[0,1,2].map(i=>[B(3.1-i*.45,.26,.78-i*.1,'white',-.2,.82+i*.32,0),B(3.12-i*.45,.06,.8-i*.1,'dark',-.2,1.06+i*.32,0)]),[-.9,-.2].map(x=>C(.14,.17,.5,'#8a4434',x,1.75,0)),at(cut('bench'),-1.3,0,1.8),at(cut('waiter'),.4,0,1.8))
};
const scooter=()=>grp(wheel(-.6,0,.24),wheel(.6,0,.24),B(1,.12,.3,'#4f7a74',0,.28,0),B(.6,.42,.28,'#4f7a74',-.35,.4,0),B(.5,.1,.3,'dark',-.25,.8,0),limb([.6,.24,0],[.42,1.02,0],.05,.04,'#4f7a74'),limb([.42,1.02,-.3],[.42,1.02,.3],.018,.018,'dark',6),B(.5,.5,.5,'#b98a35',-.72,.86,0));

const EXP={
 trip:(q,y,top)=>at(grp(grp(grp(rot(M(geo('fus',()=>new T.CapsuleGeometry(.2,2.2,6,16)),'white'),0,0,1.5708),E('wing',[[-.25,-1.7],[.05,-1.7],[.45,0],[.05,1.7],[-.25,1.7],[-.2,0]],.05,'white'),E('tail',[[-1.45,0],[-1.05,0],[-1.35,.6],[-1.6,.6]],.05,'#46566b',0,.12,0),B(.3,.04,1,'white',-1.3,.08,0)))),8,1.45+(top+.55-1.45)*4.27,-30,0,2.6),
 fan:(q,y)=>at(grp(B(.7,.04,.4,'white'),E('standee',[[-.14,0],[.14,0],[.16,.8],[.24,1.35],[.42,1.75],[.34,1.8],[.12,1.5],[.12,1.62],[.07,1.78],[-.07,1.78],[-.12,1.62],[-.12,1.5],[-.24,1.35],[-.24,.85],[-.16,.8]],.03,'#8c5d8a'),B(.9,.5,.02,'#d8c0d4',0,1.95,-.02)),-Math.max(q,2.2)+.5,q<2?y:0,q<2?1.8:-.1,.25),
 coffee:(q,y)=>at(scooter(),-Math.max(q,2.6)-1,y,2.1),
 parents:(q,y)=>at(grp(B(.55,.35,.42,'#8c5d63'),B(.57,.36,.07,'brass'),B(.07,.36,.44,'brass'),S(.09,'brass',0,.4,0,[1.4,.7,1])),.1,y,2.3,.3),
 golf:(q,y)=>at(grp(C(1.3,1.3,.05,'#7f9160',0,0,0,40),C(.012,.012,2,'white',.5,.05,-.3,6),E('gflag',[[0,0],[.45,-.13],[0,-.28]],.015,'#a83a2a',.5,2.03,-.3),S(.04,'white',-.35,.09,.35)),-Math.max(q,2.6)-2.6,y,2.4),
 gym:(q,y)=>at(grp(B(.75,.16,1.7,'dark'),B(.55,.02,1.5,'#6a6763',0,.16,0),[-1,1].map(s=>limb([s*.33,.1,-.6],[s*.33,1.2,-.75],.03,.03,'grey',7)),B(.7,.3,.06,'dark',0,1.15,-.75),B(.3,.55,.04,'#46566b',-.12,.68,-.7),B(.26,.45,.04,'#d6cfc2',.2,.74,-.7)),...(q>2.7?[q*.72,0,.1]:[-3.2,y,1.9]),.3),
 bag:()=>at(grp(B(.36,.3,.16,'#b5642f'),B(.3,.42,.14,'#b5642f',.36,0,.06),[0,.36].map(x=>M(geo('hand',()=>new T.TorusGeometry(.08,.012,6,16,3.14)),'dark',x,x?.42:.3,x?.06:0))),.05,0,.95,.2),
 sub:q=>at(grp(B(2.2,.4,.4,'wood'),B(2,1.15,.06,'dark',0,.5,0),Array.from({length:12},(_,i)=>B(.42,.3,.02,['#8a4434','#46566b','#6d7a5f','#b98a35','#8c5d8a'][i*3%5],-.72+(i%4)*.48,.57+(i/4|0)*.35,.035))),0,0,-1.9,0,q<2?.6:1)
};

const DESK=c=>at(F.desk(),0,0,0,0,1.05);
const JOB={
 none:()=>grp(at(F.sofa('#7d8a92'),0,0,0,-.1),C(.09,.12,.18,'#c8392b',.75,.8,.1),B(.9,.12,.5,'#b98a35',-.1,.4,.1)),
 alba:()=>grp(B(1.8,.95,.6,'white'),B(1.86,.06,.7,'#3f7f6a',0,.95,0),B(.4,.3,.3,'dark',.45,1.01,0),at(F.shelf(1.6,1.7),0,0,-1.1),B(1.8,.4,.1,'#3f7f6a',0,1.9,-1.05)),
 small:()=>grp(DESK(),B(.5,1.1,.5,'grey',.95,0,-.1),at(F.boxes(),-1,0,-.5,.2,.7)),
 gov:()=>grp(B(2,1,.55,'wood'),B(2.1,.05,.7,'white',0,1,0),B(2,.7,.03,'glass',0,1.05,.05),B(.7,.3,.05,'#46566b',0,1.95,0),[-.95,.95].map(x=>B(.05,1.25,.05,'grey',x,1,0))),
 rider:scooter,
 work:DESK,
 shop:()=>grp(B(1.9,.95,.7,'wood'),B(2,.06,.8,'white',0,.95,0),[-.95,.95].map(x=>B(.06,2.2,.06,'walnut',x,0,-.3)),Array.from({length:8},(_,i)=>rot(B(.25,.04,1.1,i%2?'#a63a2a':'white',-.875+i*.25,2.15,.1),.32,0,0)),[-.5,-.2,.1].map(x=>C(.07,.09,.15,'white',x,1.01,.1)),B(.45,.4,.35,'grey',.6,1.01,-.05)),
 big:()=>grp(DESK(),Array.from({length:7},(_,i)=>[B(.95,.4,.8,'glass',.2,i*.46,-1.2),B(1,.06,.85,'white',.2,i*.46+.4,-1.2)])),
 doc:()=>grp(at(F.bed('#dfe8e6',.9),0,0,-.1,1.57,.95),B(.9,.9,.06,'white',.1,1.4,-1),B(.56,.17,.03,'#c8392b',.1,1.77,-.95),B(.17,.56,.03,'#c8392b',.1,1.57,-.95),B(.07,1.4,.07,'grey',.1,0,-1)),
 tuber:()=>grp([0,2.1,4.2].map(a=>limb([0,1.2,0],[Math.cos(a)*.45,0,Math.sin(a)*.45],.02,.02,'dark',5)),B(.34,.24,.26,'dark',0,1.2,0),rot(C(.1,.1,.18,'black',0,1.22,.18),1.5708,0,0),at(M(geo('ringl',()=>new T.TorusGeometry(.42,.05,10,36)),'lamp'),0,1.95,0),limb([0,1.4,0],[0,1.55,0],.02,.02,'dark',5),glow(0,1.9,.4,.9,3)),
 land:()=>grp(Array.from({length:7},(_,i)=>[B(1.6,.42,1.1,'brick',0,i*.48,0),B(1.66,.06,1.16,'white',0,i*.48+.42,0),[-.5,0,.5].map(x=>B(.28,.24,.03,(i*3+x*2|0)%4?'dark':'lamp',x,i*.48+.09,.555))])),
 chair:()=>grp(C(1.5,1.5,.05,'mine',0,0,0,40),B(2.3,.8,.8,'walnut',0,.05,.1),B(2.5,.08,1,'walnut',0,.85,.1),B(.7,.16,.06,'gold',0,.93,.5),B(.75,1.7,.16,'dark',0,.05,-.75),B(.75,.14,.6,'dark',0,.5,-.5),at(cut('waiter'),1.55,0,-.3)  ),

 paint:()=>grp(limb([-.42,0,.25],[-.1,1.95,-.05],.03,.03,'wood',7),limb([.42,0,.25],[.1,1.95,-.05],.03,.03,'wood',7),limb([0,0,-.7],[0,1.8,-.08],.03,.03,'wood',7),B(.95,.05,.12,'wood',0,.72,.16),at(rot(grp(B(1.15,.85,.04,'white'),B(1.03,.3,.02,'#8fb0b8',0,.49,.025),B(1.03,.24,.02,'#c9a94a',0,.25,.025),B(1.03,.19,.02,'#6d7a5f',0,.06,.025),S(.1,'#c8392b',.27,.6,.04,[1,1,.25])),-.12,0,0),0,.78,.16),at(rot(grp(B(.8,1.05,.04,'white'),B(.3,.6,.02,'#46566b',-.12,.2,.03),B(.26,.4,.02,'#b98a35',.18,.3,.03)),-.2,0,0),-1.05,0,-.45),C(.2,.17,.5,'walnut',.95,0,.1),[['#c8392b',-.08],['#46566b',.03],['#e3b95f',.1]].map(([c,x],i)=>C(.045,.045,.12,c,.95+x,.5,.1+(i%2)*.1,12))),
 singer:()=>grp(C(1.35,1.35,.14,'walnut',0,0,0,40),C(.18,.2,.03,'dark',0,.14,.25,20),limb([0,.15,.25],[0,1.32,.25],.018,.018,'dark',7),S(.075,'grey',0,1.4,.28,[1,1.25,1]),[-1,1].map(s=>grp(B(.5,1.15,.42,'black',s*1.05,.1,-.55),rot(C(.16,.16,.05,'grey',s*1.05,.5,-.33,18),1.5708,0,0),rot(C(.11,.11,.05,'grey',s*1.05,.98,-.33,18),1.5708,0,0))),B(.55,.28,.3,'dark',.42,.14,.3)),
 farmer:()=>grp([0,1,2].map(r=>[B(2.4,.16,.36,'#7a5a3f',0,0,-.75+r*.55),Array.from({length:6},(_,i)=>S(.15,(i+r)%2?'#7f9d5a':'#9db56f',-1+i*.4,.23,-.75+r*.55,[1,.8,1]))]),at(grp(B(.7,.34,.45,'wood'),[-.2,.02,.22].map(x=>S(.12,'#b8493a',x,.38,0))),1.1,0,.75),limb([-1.3,0,.7],[-1.2,1.5,.25],.022,.022,'wood',6),B(.3,.05,.12,'grey',-1.2,1.46,.3)),
 toon:()=>grp(DESK(),at(rot(B(.62,.42,.03,'black'),-.5,0,0),0,.8,.05),at(rot(B(.56,.36,.02,'white'),-.5,0,0),0,.83,.075),at(grp(B(.95,1.45,.04,'white'),[[-.02,1.06,.8,.28],[-.22,.72,.4,.27],[.2,.72,.36,.27],[-.02,.12,.8,.52]].map(([x,y,w,h],i)=>B(w,h,.02,['#8fb0b8','#e3b95f','#b8493a','#6d7a5f'][i],x,y,.03))),-.15,.95,-.95),[0,1,2,3,4].map(i=>B(.36,.05,.28,'paper',.72+(i%2)*.03,.77+i*.05,-.05)),C(.05,.045,.12,'white',-.62,.78,.1,14)),
 astro:()=>grp(C(.95,.95,.08,'grey',0,0,0,30),C(.36,.42,1.75,'white',0,.35,0,28),C(.42,.16,.62,'white',0,2.1,0,28),C(.18,.02,.34,'#c8392b',0,2.68,0,20),C(.425,.425,.12,'#46566b',0,.9,0,28),rot(C(.15,.15,.06,'black',0,1.72,.36,20),1.5708,0,0),[0,2.09,4.19].map(a=>at(E('fin',[[0,0],[.5,-.3],[.5,.1],[0,.75]],.05,'#c8392b'),Math.cos(a)*.36,.4,Math.sin(a)*.36,-a)),C(.3,.22,.28,'dark',0,.08,0,20))
};
const BOOK=['#8a4434','#46566b','#b98a35','#6d7a5f','#d6cfc2'];
const EDU=v=>v==='abroad'||v==='royal'?at(grp([[0,.7,'#46566b'],[.55,.55,'#b98a35']].map(([x,h,c])=>grp(B(.44,h,.26,c,x,.06,0),B(.2,.35,.02,'dark',x,h+.06,-.08)))),0,0,0):v==='free'?at(grp(C(1,1,.12,'sand',0,0,0,30),C(.32,.05,.3,'sand',.3,.1,.1),B(.2,.2,.2,'#8a4434',-.4,.1,.3)),0,0,0):
 at(grp(at(F.table(1,.55),0,0,0,0,.85),at(F.chair(),0,0,.55,3.14,.85),Array.from({length:v==='cram'?26:6},(_,i)=>at(B(.34,.062,.26,BOOK[i%5]),-.2+Math.sin(i*2)*.02,.64+.031+i*.064,0,Math.sin(i*3)*.25))),0,0,0);


const AGE=y=>y<4?'b':y<13?'k':y<20?'t':y<42?'y':y<65?'m':'o',who=(t,y,f)=>cut('p'+(t%4+1)+AGE(y),0,f),self=(t,y,f)=>cut(face9(t,y),0,f),landlord=me=>cut(me%2?'dad':'rich');
const TOY={b:()=>at(grp(B(1.5,.07,.8,'wood',0,.36,0),[-1,1].flatMap(x=>[-1,1].map(z=>B(.07,.36,.07,'wood',x*.66,0,z*.32))),['#f3ede4','#f2c14e','#c9877c','#8a9468'].map((c,i)=>B(.42,.09,.34,c,-.42,.43+i*.09,0)),[[0,0],[.13,0],[.065,.11]].map(([x,y])=>S(.075,'#c8392b',.12+x,.5+y,.05)),C(.05,.05,.3,'white',.52,.43,0,16),B(.2,.03,.14,'#8a9468',.45,.43,.22)),1.15,0,3.2),
 k:()=>at(grp([-1,1].flatMap(x=>[-1,1].map(z=>limb([x*1.1,0,z*.7],[x*1.1,2.2,0],.05,.05,'#c8392b',8))),limb([-1.15,2.2,0],[1.15,2.2,0],.05,.05,'#c8392b',8),[-.5,.5].map(x=>[[-.2,.2].map(d=>limb([x+d,2.2,0],[x+d,.55,.12],.012,.012,'grey',5)),B(.5,.05,.24,'#f2c14e',x,.52,.12)])),2.9,0,3.5,-.3),
 t:()=>at(grp(EDU('cram')),-.1,0,-1)};
const isP=a=>['dual','single','landlord','heir'].includes(a.mate);

let now={};

function castCut(n,a){const me=a.me|0,Y=a.y??30,K=a.ages||[],b=n.replace(/\d+$/,''),i=+(n.match(/\d+$/)||[1])[0]-1,f=i%2;
  const P={me:[me,Y],f:[me+1+i,Y],kid:[me+[2,3,1,0,2][i%5],K[i]??8],boss:[me+2,52],co:[me+[3,1,2][i%3],31],boy:[me+[3,2,1,4][i%4],9],teen:[me+3,17],old:[me+[1,3,2,4][i%4],75],pal:[me+3,Y],man:[me+2,42],twin:[me,Y],young:[me,a.young??30]}[b];
  if(/^(me|twin|young)$/.test(b))return self(me,P[1],b==='twin');const who9=who;if(b==='mate')return a.mate==='landlord'?landlord(me):a.mate==='ai'?cut('robot',1.8):who9(me+1,a.mate==='cyborg'?30:Y);
  return P?who9(apart9(me,Y,P[0],P[1]),P[1],b==='twin'||b==='man'||f):b==='staff'?cut(staff9(me,Y),0,f):b==='mom'?cut(mom9(me,Y)):CAST[b]?cut(b):grp()}
const WID=n=>/^(kid|boy|cat|dog|turtle|both)/.test(n)?.8:/^horse/.test(n)?2:/^(bench|dance)/.test(n)?1.3:.92;
function stage(a){const me9=a.me|0,q=a.show,home=q.set==='home',W={},k=a.home,s=home?null:SETS[q.set]||SETS.street,w=home?ROOMS[k][0]:s.w||4.4,top=home?ROOMS[k][2]+(TWO.includes(k)?2.7:.3):s.h||3;
  now={fit:home?FIT[k]:w+1,top,car:0,old:0,kids:0,pet:'none',base:k==='base'};
  if(home){W.ground=[LANDS[k]||k==='river'?k+'1':k,()=>town(k,1)];W.slab=[['h',k],()=>plot(k,1)];W.home=[k,()=>roomOf(k)];if(w>3)W.nook=[k,()=>nook(k)]}
  else{W.ground=['x',()=>grp()];W.slab=[['s',q.set],()=>s.g?s.g():base(w+1.6,s.d||4.6,s.f)];W.set=[s.k?[q.set,me9%8]:q.set,()=>s.b(a)]}
  const van=home&&k==='van',[ox,oz,oy]=home?[0,van?1.55:.62,0]:s.o||[0,.9,0],L=q.cast,sum=L.reduce((x,n)=>x+WID(n),0),fit=Math.min(1,(w+(home?0:.9))/Math.max(.1,sum));let x=ox-sum*fit/2;
  L.forEach((n,i)=>{const d=WID(n)*fit;W[n]=[[n,a.me,AGE(a.y??30),i,L.length,q.set,a.mate,k,n[0]==='k'?(a.ages||[]).map(AGE):0,0],()=>at(castCut(n,a),0,0,0)];W[n].pos=[x+d/2,oy,oz+(i%2?-.12:.1)+(fit<.8?(i%3)*.25:0)];x+=d});

  if(L.length>4){const K=L.filter(n=>/^(kid|boy|cat|dog|both|turtle)/.test(n)),up=K.filter(n=>/^(kid|boy)/.test(n)).slice(0,Math.max(0,Math.ceil((K.length*2-L.length)/2))),fr0=K.filter(n=>!up.includes(n)),pt=fr0.filter(n=>!/^(kid|boy)/.test(n)),kd=fr0.filter(n=>/^(kid|boy)/.test(n)),hf=Math.ceil(kd.length/2),fr=[...kd.slice(0,hf),...pt,...kd.slice(hf)],bk=L.filter(n=>!fr.includes(n));for(const [R,z,gap] of [[bk,oz-.55,.74],[fr,oz+.5,.7]])R.forEach((n,i)=>W[n].pos=[ox+(i-(R.length-1)/2)*gap+(R.length===bk.length&&R.length===fr.length?(R===bk?-.2:.2):0),oy,z+(i%2)*.06])}

  const in9=x=>{const m=Math.max(.45,w/2-.6);return home&&!van&&w<4.4&&Math.abs(x)<2.2?Math.max(-m,Math.min(m,x)):x};if(home&&L.length===1&&(q.props||[]).length===1){const x0=q.props[0][1],d=x0-in9(x0);if(d)W[L[0]].pos[0]=in9(-Math.sign(x0)*Math.min(.8,.25+Math.abs(d)))}
  for(const [n,px0,pz,py] of q.props||[]){const px=in9(px0),dz=van?.95:0,id=n.replace(/=.*/,''),P=PROPS[id]||PROPS[id.replace(/\d+$/,'')];if(!P)continue;W['$'+n]=[[n,px,pz,py,q.set],()=>at(grp(P(n.split('=')[1])),px,py||oy,pz+dz)]}
  return W}


const raw=c=>{if(!T||!/^#/.test(c))return c;const k='r'+c;if(!MAT[k]){const q=new T.Color(c).convertLinearToSRGB();MAT[k]={color:'#'+q.multiplyScalar(.8).getHexString(T.LinearSRGBColorSpace),roughness:1}}return k};
const base=(w,d,c='#9db077',z=0)=>grp(B(w,.26,d,raw(c),0,-.27,z),B(w+.02,.135,d+.02,'r#b57f45',0,-.4,z));raw('#b57f45');
const plot=(k,ev)=>{const w=ROOMS[k][0],g=GROUND[k],c={felt:'#94ad69',sand:'#dfc48d',conc:'#a9b582',grey:'#bdb6a4',white:'#e6e4de',ice:'ice'}[g]||'#9db077',W=ev?w+1.4:({gang:21,river:17.6,city:13.6,pangyo:14.6,hanok:14.6}[k]||w+5.4),D=ev?5.6:9.4,z=ev?-.6:.9;
  if(k==='river')return ev?grp(base(W,D,'#a9835f',z),under(-W/2,W/2,z-D/2,z+D/2,3)):grp(B(15,.26,9.4,'white',0,-.4,.9),B(14.8,.13,9.2,'wood',0,-.14,.9),under(-7.5,7.5,-3.8,5.6,11),fence(-7.4,7.4,-3.7,5.5,.95,.4));
  if(k==='mind')return ev?grp(B(W,.26,D,raw('#d9d0ea'),0,-.27,z),B(W+.02,.1,D+.02,'#7fd0da',0,-.4,z)):grp(B(17.4,.3,9.6,raw('#d9d0ea'),0,-.32,.8),B(17.5,.1,9.7,'#7fd0da',0,-.45,.8),RG(18,i=>B(.05,.02,9.5,'#7fd0da',-8.5+i,-.015,.8)),RG(10,i=>B(17.3,.02,.05,'#7fd0da',0,-.012,-3.7+i)),RG(15,i=>{const s=.4+(i*5%3)*.2;return B(s,s,s,['#d9d0ea','#7fd0da','#f2a9c0'][i%3],-8.3+i*1.19,-.75-(i*7%5)*.42,5-(i%4)*.35)}));
  if(LANDS[k])return ev?base(W+1.4,D,k==='mars'?RED:'#dfc994',z):grp(base(21,19,k==='deep'?'#dfc994':RED,-.6),k==='mars'?C(8.5,8.5,.03,raw('#d29a76'),0,-.014,1.2,56):B(17,.03,12,raw('#efe2bd'),0,-.014,1.6));
  if(k==='base')return grp(base(W,D,c,z),[-1,1].map(s=>B((W-w)/2-.2,1.5,3.6,'#b98f63',s*(w/2+.15+(W-w)/4),-.02,-.7)),[-1,1].map(s=>B((W-w)/2-.2,.1,3.6,'#9db077',s*(w/2+.15+(W-w)/4),1.48,-.7)));
  if(k==='pent'&&!ev)return grp(B(W-2.6,.26,D,'conc',0,-.27,z),B(W-2.5,.5,.06,'glass',0,0,z+D/2-.05),Array.from({length:7},(_,i)=>[B(W-2.9,.82,D-.3,'black',0,-1.2-i*1.1,z),B(W-2.6,.2,D,'white',0,-1.4-i*1.1,z)]));
  if(k==='oktop')return roofTop(ev?W:11.6,ev?D:8.6,ev?z:.3,ev?1:5);
  if(k==='pent')return grp(base(W,D,c,z),Array.from({length:3},(_,i)=>[B(w+.2,1.1,4.4,'white',0,-1.55-i*1.25,-1.2),B(w-.4,.7,4.44,'dark',0,-1.35-i*1.25,-1.2),B(w+.5,.12,4.8,'white',0,-.55-i*1.25,-1.2)]));
  return grp(base(W,D,c,z),k==='jeju'?B(W-.04,.05,2,'#7fb0b8',0,-.02,z-D/2+.5):0,ev||['river','gang','pangyo'].includes(k)?0:[tree(-W/2+.9,-2.6,4,0,k==='hanok'?4:3),k==='hanok'||k==='mansion'?pine(W/2-.9,-2.4,4.2):tree(W/2-1,-2.8,3.6,0,2)],ev||['rent','gosi','parents','seoul','metro','jeonse','shoph','gang','river','city'].includes(k)===false?0:[B(W-.04,.03,1,'#e4dfd2',0,-.015,3.6)])};
function want(a,end){if(a.show)return stage(a);const on=k=>!a.on||a.on[k],two=isP(a)&&on('mate'),W={},ai=end==='ai',home=ai?'cube':a.home,has=!!(on('home')||a.fam&&!a.row);
  const land=end==='cryo'?'ice':has?home:'yard',w=has?ROOMS[home][0]:5.6,q=w/2,tight=has&&w<3,y0=a.axo||has&&home==='pent'?0:-.12,top=!has?2.2:home==='van'?3.3:tight?5.1:ROOMS[home][2]+(TWO.includes(home)?2.7:home==='hanok'?1.6:.2);
  W.ground=[land,()=>town(land)];if(a.axo)W.slab=[[land,has],()=>has?plot(land):base(9.5,9.4,'#9db077',.9)];const ax=!!a.axo;if(has)W.home=[[home,ax],()=>roomOf(home,ax)];

  const at0=a.at||'',PK=typeof PICKS==='undefined'||!ax?null:PICKS,plus=(L,id)=>{for(const n in L||{})W[n]=[L[n].length>1?[id,n,a.me|0,AGE(a.y??30),!!a.snap,!!a.huddle,a.at!=='home']:[id,n],()=>at(grp(L[n](q,a)),0,0,0)]};
  if(PK&&has){plus(PK.home[home]?.on,home);if(at0==='home')plus(PK.home[home]?.now,home)}
  const side=tight?3.8:Math.max(q,2.6),len={bike:1.8,used:3.2,sedan:4.6,sport:4.6,driver:5.6,yacht:5.4,jet:4.6,bus:at0==='car'?5.2:0}[a.car]||0;
  now={fit:has?FIT[home]:5.2,top,car:(a.car!=='bus'||at0==='car')&&!ai&&on('car')&&len?[side+.25,side+.25+len]:0,old:!ai&&on('old')?-side-2.5:0,kids:0,pet:a.pet,base:home==='base'};
  const hall=at0==='wed'&&on('wed')&&PK?.wed?.[a.wed]?.hide/* 호텔과 성은 우리 집 앞이 아니라 그곳에서 한다 */,wed=two&&!ai&&a.wed!=='paper'&&on('wed')&&!hall;
  const me=a.me|0,Y=a.y??30;
  if(a.row){W.me=[['row',me],()=>at(self(me,1),0,0,.75)];return W}
  if(on('par')&&a.on)W.par=[[Y<4,a.fam,a.pov,mom9(me,Y)],()=>a.pov?a.fam==='gran'?at(cut('gran'),0,0,2.2):grp(at(cut('dad'),-.85,0,2.1),at(cut(mom9(me,Y)),.25,0,2.15),at(cut('gran'),1.35,0,2.2)):a.fam==='gran'?at(cut('gran'),.35,0,2.2):grp(at(cut('dad'),-2,0,2.1),at(cut(mom9(me,Y)),.45,0,2.1),Y<4?at(cut('gran'),-3.2,0,2.2):0)];
  if(a.debt&&on('debt')&&a.on)W.debt=['d',()=>at(grp([[0,0,1],[.95,0,.8],[.3,1,.75]].map(([x,y,s])=>[B(s*.85,s*.8,s*.7,'#bd9566',x,y*.8,0),B(.24,.3,.02,'#c8392b',x,y*.8+.25,s*.35+.01)])),4.9,0,2.4,-.2)];
  if(a.clone===2)W.clone=[['me',AGE(Y),me],()=>at(self(me,Y,1),.1,y0,2.4)];
  if(a.clone===1)W.clone=['c',()=>grp([0,1,2].map(i=>at(cut('waiter'),1.5+i*.8,y0,1.9-i*.2)))];
  if(on('toy')&&a.on)W.toy=[AGE(Y),k=>TOY[k]()];
  const ME=hall?[-.42,0,.95]:at0==='job'&&on('job')?[q+.1,0,2.3]:at0==='car'&&now.car?a.car==='sedan'?[Math.max(.6,q-1.2)-1.1,0,5.3]:[Math.max(.6,q-1.2)+(a.car==='used'?len*.5+.45:-len*.5-.35),0,4.5]:at0==='old'&&now.old?[-Math.max(1.2,q-1.3)+2.5,0,4.5]:at0==='pet'&&a.pet!=='horse'&&a.pet!=='none'?[.5,0,1.9]:at0==='home'&&PK?.home[home]?.me||[-.6,has?0:y0,.75];
  if(!a.pov)W.me=[[me,end,AGE(Y),ME],()=>at(grp(self(me,Y),end==='cryo'?B(1.1,2.1,.8,'acryl'):0),...ME)];
  if(two)W.mate=[[a.mate,me,end,AGE(Y),!!hall],()=>at(a.mate==='landlord'?landlord(me):who(me+1,Y),hall?.46:.75,has?0:y0,hall?1:.7)];

  if(a.mate==='cyborg'&&on('mate'))W.mate=[['cy',me],()=>at(grp(C(.62,.55,.14,'dark',0,0,0,32),C(.5,.5,.03,'#7fc4d6',0,.14,0,32),at(who(me+1,30),0,.16,0),B(.16,1.5,.1,'grey',.62,0,-.25),B(.3,.42,.12,'dark',.62,1.3,-.25),B(.2,.1,.02,'#6fd08a',.62,1.52,-.18),limb([.62,.9,-.2],[.12,1.15,-.06],.025,.025,'#c8392b',6),glow(0,.5,.5,.6,2)),.9,has?0:y0,.6)];
  if(a.mate==='ai'&&on('mate'))W.mate=['ai',()=>at(cut('robot'),.8,has?0:y0,.6)];
  if(a.mate==='friends'&&on('mate'))W.mate=[['f',me,end,AGE(Y)],()=>grp(at(who(me+1,Y),.45,has?0:y0,.7),at(who(me+2,Y),1.4,tight?y0:has?0:y0,tight?1.5:.5))];
  if(wed)W.wed=[[a.wed,!!a.kids,y0],()=>{const front=(...g)=>at(grp(...g),.08,y0,.45);const row=(n,m)=>[-1,1].flatMap(s=>Array.from({length:n*m},(_,i)=>at(F.chair('white'),s*(1.95+(i%m)*.6),0,1.9+(i/m|0)*.6,Math.PI))),arch=c=>grp([-1,1].map(s=>B(.08,2.5,.08,'white',s*1.25,0,1.55)),B(2.6,.08,.08,'white',0,2.5,1.55),Array.from({length:c},(_,i)=>{const t=i/c;return S(.09+(i*7%5)*.018,['#efe6da','#c9877c','#8a9468','#f3ede4'][i%4],t<.3?-1.25+Math.sin(i)*.07:t<.7?-1.25+(t-.3)*6.25:1.25+Math.sin(i)*.07,t<.3?.9+t*5.6:t<.7?2.55+Math.sin(i*2)*.06:2.58-(t-.7)*5.6,1.58+Math.cos(i*3)*.06)})),
    cake=(n)=>at(grp(C(.42,.42,.7,'white',0,0,0,30),Array.from({length:n},(_,i)=>[C(.34-i*.07,.34-i*.07,.17,'#f6f0e6',0,.7+i*.17,0,30),C(.345-i*.07,.345-i*.07,.03,'#c9877c',0,.7+i*.17,0,30)]),at(grp(at(self(me,30),-.7,0,0),at(who(me+1,30),.7,0,0)),0,.7+n*.17,0,0,.3)),2.1,0,1.1);
    return a.wed==='hotel'||a.wed==='top'?front(arch(90),a.kids?0:row(3,3),cake(4),B(1.5,.02,1.9,'red',0,0,2.3),at(cut('dance'),-2.3,0,1.1)):a.wed==='avg'?front(arch(40),a.kids?0:row(2,2),cake(3)):front(cake(2))}];

  const G=a.ages||{1:[at0==='kids'?1:8],2:[9,3],3:[14,8,2],5:[17,14,8,8,2]}[a.kids]||[];
  if(G.length&&on('kids'))now.kids=G.length,W.kids=[[me,G.map(AGE)],()=>grp(G.map((y,i)=>at(who(me+[2,3,1,0,2][i],y,i%2),[1.75,-1.75,2.65,-2.6,.08][i],y0,[1.9,1.95,2.2,2.2,2.5][i])))];
  if(a.kids&&!end&&on('edu'))W.edu=[[a.edu,y0],()=>at(grp(EDU(a.edu)),3.4,y0,1.8)];
  const P=a.pet;if(P!=='none'&&on('pet'))W.pet=[P,()=>P==='cats'?grp([0,1,2,3,4].map(i=>at(cut('cat',[.62,.5,.7,.55,.6][i],i%2),-2.5+i*.62,y0,2.2+(i%2)*.25))):P==='both'?at(cut('both'),-1.2,y0,2.2):at(PET[P](),P==='horse'?-2.3:-1.15,y0,P==='horse'?1.6:2.2)];
  const lot=at0==='car'&&a.car==='sedan';if(now.car)W.car=[[a.car,home,has,ax,lot],()=>at(CAR[a.car](),ax?Math.max(.6,q-1.2):side+.25+len/2,y0+(a.car==='jet'?.78:0),lot?3.2:ax?4.3:2.4,lot?-Math.PI/2:0,a.car==='yacht'?.8:a.car==='jet'?.62:1)];
  if(now.car&&ax&&home==='river'&&!a.snap){const x=Math.max(.6,q-1.2);W.pad=[[a.car,lot],()=>lot?pad3(x,3.2,10.6,4.6):pad3(x+.2,4.3,5.6,2.3)]}

  if(PK&&at0&&on(at0)&&at0!=='home')plus(PK[at0]?.[a[at0]]?.now,at0+a[at0]);
  const jx={base:1.1,parents:1.35,rent:1.05,hanok:1.7,van:2.2}[home]||w*.24,job=!ai&&!end&&on('job')&&(a.on||a.job!=='work');
  if(job)W.job=[[a.job,home,has,ax],()=>at(JOB[a.job](),...(ax&&has?[q+1.35,y0,1.1]:!has?[2,y0,0]:tight||home==='van'?[2.35,y0,1.9]:[jx,0,-1.05]),-.12,ax?({land:.8,big:.9}[a.job]||1.05):{land:.58,big:.66,astro:.8}[a.job]||.86)];
  if(has&&(!job||tight||ax))W.nook=[home,()=>nook(home)];
  if(now.old)W.old=[[a.old,home,has,ax],()=>at(OLDP[a.old](),ax?-Math.max(1.2,q-1.3):now.old,y0,ax?4.2:now.base&&has?2.5:.7)];
  if(!ai&&on('ex'))for(const e of a.ex)W['x'+e]=[[e,home,has],()=>EXP[e](q,y0,top)];
  if(end)W.end=[end,()=>at(grp(END[end]()),0,y0,0)];if(a.snap)lineup(a,W,me,Y,G);if(a.huddle)huddle(a,W,me,Y,G,y0);

  if(a.huddle&&a.life&&home==='river'){const x=-4.95+(W.pet?({cats:1.1,horse:1.6}[a.pet]||.7)/2:0);for(const k of ['me','mate','kids','pet'])if(W[k]){const [s,f]=W[k];W[k]=[[s,'side',x],()=>grp(at(grp(f()),x,0,-.8))]}}
  return W}

function lockup(a,W,e,Z){const far=a.home;if(far==='river')W.front=[['lock',far],()=>grp(B(18,.26,7.9,'white',0,-.4,8.75),B(17.8,.13,7.7,'wood',0,-.14,8.75),fence(-8.9,8.9,4.9,12.6,.8),under(-9,9,4.8,12.7,3))];
  if(W.pet&&a.pet==='horse')W.pet=[['lock',e,Z],()=>at(grp(PET.horse()),-(e+.75),0,Z-1.1,0,.85)];
  if(W.car&&a.car!=='bus'){const c=a.car,x=Math.max(1.9,e+.75);W.car=[['lock',c,e,far],()=>c==='jet'?/* 낮은 집에서는 하늘을 날고, 높은 건물과 돔 앞에서는 마당에 세워 둔다. 건물 앞을 나는 그림은 만들지 않는다 */['yard','jeju','hanok','city','pangyo','pent','mansion'].includes(far)?at(CAR.jet(),2,7.4,Z-5.5,.35,.5):at(CAR.jet(),x+.3,.34,Z-2.6,-.95,.42):c==='yacht'?at(CAR.yacht(),x+.35,0,Z-2.5,-.95,.4):c==='bike'?at(CAR.bike(),x-.75,0,Z-1,-.75,.86):at(CAR[c](),x-.1,0,Z-2.7,-1.2,c==='driver'?.6:.7)]}}

function lineup(a,W,me,Y,G){const far=a.home,Z=far==='mansion'?10:far==='deep'||far==='mars'?6:8,fr=a.mate==='friends',M=[0],two=isP(a)||a.mate==='cyborg'||a.mate==='ai',n=G.length,big=G.map((y,i)=>[y,i]).filter(q=>q[0]>=9),wee=G.map((y,i)=>[y,i]).filter(q=>q[0]<9),line=[...(fr?['f1','me','f2']:two?['me','mate']:['me']),...big.map(q=>q[1])],d=.74,X=i=>(line.indexOf(i)-(line.length-1)/2)*d,wx=k=>(k-(wee.length-1)/2)*.62;
  for(const k of ['wed','edu','job','nook','old'])delete W[k];for(const k in W)if(/^x/.test(k))delete W[k];
  if(far==='river'){W.slab=[['snap','river'],()=>grp(B(11.3,.3,5.4,'white',-1.95,-.32,-.9),under(-7.6,3.7,-3.6,1.7,8))];W.front=[['snap','river'],()=>grp(B(18,.26,7.9,'white',8.1,-.4,8.75),B(17.8,.13,7.7,'wood',8.1,-.14,8.75),fence(-.8,17,4.9,12.6,.8),[3.6,5.2].map(x=>[B(1.3,.4,.45,'#a9835f',x,0,5.3),RG(3,j=>S(.24,j%2?'#7f9d5a':'#9db56f',x-.4+j*.4,.52,5.3))]),under(-.9,17.1,4.8,12.7,3))]}
  else if(far==='deep')W.front=[['snap',far],()=>B(30,.02,19,raw('#efe2bd'),3,.03,5)];
  else if(far==='mars')delete W.front;
  else W.front=[['snap',a.home],()=>B(30,.02,14,raw({jeju:'#dfc48d',hanok:'#dfc48d',mind:'#d9d0ea'}[a.home]||'#9db077'),0,-.03,Z+1)];
  W.me=[[me,'snap',AGE(Y),X('me'),Z],()=>at(self(me,Y),X('me'),0,Z)];
  if(fr)W.mate=[['f','snap',me,AGE(Y),Z],()=>grp(at(who(me+1,Y),X('f1'),0,Z),at(who(me+2,Y),X('f2'),0,Z))];
  else if(two)W.mate=[[a.mate,'snap',me,AGE(Y),X('mate'),Z],()=>at(a.mate==='ai'?cut('robot'):a.mate==='landlord'?landlord(me):who(me+1,a.mate==='cyborg'?30:Y),X('mate'),0,Z)];
  if(n)W.kids=[['snap',me,G.map(AGE),line.length,Z],()=>grp(G.map((y,i)=>{const k=wee.findIndex(q=>q[1]===i);return at(who(me+[2,3,1,0,2][i],y,i%2),k<0?X(i):wx(k),0,k<0?Z:Z+.75)}))];
  const e=line.length*d/2,P=a.pet;if(W.pet)W.pet=[['snap',P,e,Z],()=>P==='cats'?grp([0,1,2,3,4].map(i=>at(cut('cat',[.62,.5,.7,.55,.6][i],i%2),[-e-.3,-e-.75,e+.25,e+.7,-.35][i],0,Z+.7+(i%2)*.2))):P==='both'?at(cut('both'),-e-.45,0,Z+.5):at(PET[P](),P==='horse'?-e-.75:-e-.4,0,P==='horse'?Z-.7:Z+.6)];
  if(a.car!=='bus'&&W.car){const L={bike:1.8,used:3.2,sedan:4.6,sport:4.6,driver:5.6,yacht:5.4,jet:4.6}[a.car],s=a.car==='yacht'?.5:a.car==='jet'?.6:.86;W.car=[['snap',a.car,e,Z],()=>at(CAR[a.car](),e+.15+L*s*.3,a.car==='jet'?.5:0,Z-1.9,-.12,s)]}

  if(a.lock)lockup(a,W,e,Z);const X0=(a.lock?{mind:1}:{river:9.6,mind:1,deep:5.6})[far]||0;if(X0)for(const k of ['me','mate','kids','pet','car'])if(W[k]){const [s,f]=W[k];W[k]=[[s,far],()=>grp(at(grp(f(s)),X0,0,0))]}}

function huddle(a,W,me,Y,G,y0){const fr=a.mate==='friends',big=G.map((y,i)=>[y,i]).filter(q=>q[0]>=9),wee=G.map((y,i)=>[y,i]).filter(q=>q[0]<9),line=[...(fr?['f1','me','f2']:W.mate?['me','mate']:['me']),...big.map(q=>q[1])],X=i=>(line.indexOf(i)-(line.length-1)/2)*.7,wx=k=>(k-(wee.length-1)/2)*.6,Z=1.7,F=2.4,tag='h'+line.length+','+wee.length,half=Math.max(line.length*.7,wee.length*.6)/2;
  W.me=[[me,AGE(Y),tag],()=>at(self(me,Y),X('me'),y0,Z)];
  if(W.mate)W.mate=[[a.mate,me,AGE(Y),tag],()=>fr?grp(at(who(me+1,Y),X('f1'),y0,Z),at(who(me+2,Y),X('f2'),y0,Z)):at(a.mate==='ai'?cut('robot'):a.mate==='landlord'?landlord(me):who(me+1,a.mate==='cyborg'?30:Y),X('mate'),y0,Z)];
  if(W.kids)W.kids=[[me,G.map(AGE),tag],()=>grp(G.map((y,i)=>{const k=wee.findIndex(q=>q[1]===i);return at(who(me+[2,3,1,0,2][i],y,i%2),k<0?X(i):wx(k),y0,k<0?Z:F)}))];
  const P=a.pet;if(W.pet)W.pet=[[P,tag],()=>P==='cats'?grp([0,1,2,3,4].map(i=>at(cut('cat',[.62,.5,.7,.55,.6][i],i%2),[-1,1,-1,1,-1][i]*(half+.3+(i>>1)*.4),y0,F+(i%2)*.2))):P==='both'?at(cut('both'),-half-.45,y0,F):at(PET[P](),P==='horse'?-half-1:-half-.4,y0,P==='horse'?Z-.4:F)]}

const groupOf=k=>/^(slab|nook|o\d)$/.test(k)?'home':k==='edu'?'kids':k==='pad'?'car':/^v\d$/.test(k)?'view':k;
const END={
 ai:()=>grp([[-2.1,1.9,.6],[2.1,1.9,-.6],[3.3,1.6,-.5]].map(([x,z,r])=>at(cut('robot',2),x,0,z)),Array.from({length:14},(_,i)=>B(.6,.42,.45,'#bd9566',1.3+(i%4)*.66,(i/4|0)*.43,2.7)),Array.from({length:14},(_,i)=>B(.08,.425,.455,'#4f7a74',1.3+(i%4)*.66,(i/4|0)*.43,2.7)),[[-2.4,5.7],[.6,6.1],[2.6,5.5]].map(([x,y])=>grp(B(.5,.12,.3,'dark',x,y,.9),B(.3,.24,.26,'#bd9566',x,y-.26,.9),[-1,1].map(s=>C(.2,.2,.02,'grey',x+s*.35,y+.12,.9))))),
 lotto:()=>grp(Array.from({length:9},(_,i)=>Array.from({length:9-i},(_,j)=>B(.38,.16,.7,'gold',2.3+(j-(9-i)/2)*.4,i*.165,2.2))),Array.from({length:60},(_,i)=>{const m=C(.13,.13,.025,'gold',-4+(i*1.93%8),.01+(i%3)*.02,1.4+(i*.77%1.9));m.rotation.z=(i%5-2)*.05;return m})),
 cryo:()=>grp(Array.from({length:7},(_,i)=>at(grp(B(1.1,2.2,1,'acryl'),B(1.2,.12,1.1,'grey',0,-.06,0)),-5.2+i*1.5+(i>2?1.6:0),.06,1.9)),Array.from({length:4},(_,i)=>B(3+i*.6,.06,1.2,'ice',-5+i*3.4,.0,3.2-(i%2)*.4))),
 past:()=>grp(at(grp(C(.7,.8,.2,'white',0,0,0,30),B(.1,.5,.1,'dark',0,.2,0),rot(C(1.15,1.15,.16,'gold',0,1.75,0,48),1.5708,0,0),B(.13,1.1,.24,'white',-.24,1.28,0),[1.96,1.56].map(y=>rot(M(geo('b',()=>new T.TorusGeometry(.2,.055,8,20,3.7)),'white',.0,y,.1),0,0,-1.85))),1.8,0,2,-.25),[0,1].map(i=>at(B(.62,.07,.62,'#bd9566'),1,.04+i*.075,2.5,i*.2)))
};

function bake(g){g.updateMatrixWorld(true);const KM=new Map(),out=new T.Group(),p=V(),n=V(),N3=new T.Matrix3();g.traverse(o=>{if(o.isLight||o.userData.keep){const c=o.clone();o.matrixWorld.decompose(c.position,c.quaternion,c.scale);c.userData=o.userData;if(o.userData.cut){c.customDepthMaterial=MT.get(o.userData.cut);c.castShadow=true;c.receiveShadow=false;(out.userData.cuts=out.userData.cuts||[]).push(c)}out.add(c);return}if(!o.isMesh)return;if(!KM.has(o.material))KM.set(o.material,[[],[],[]]);const [P,Q,U]=KM.get(o.material),s=o.material.userData.s,ge=o.geometry,a=ge.attributes.position,b=ge.attributes.normal,ix=ge.index;N3.getNormalMatrix(o.matrixWorld);
   for(let i=0,L=ix?ix.count:a.count;i<L;i++){const j=ix?ix.getX(i):i;p.fromBufferAttribute(a,j).applyMatrix4(o.matrixWorld);n.fromBufferAttribute(b,j).applyMatrix3(N3).normalize();P.push(p.x,p.y,p.z);Q.push(n.x,n.y,n.z);const ax=Math.abs(n.x),ay=Math.abs(n.y),az=Math.abs(n.z);ay>.7?U.push(p.x*s,p.z*s):ax>az?U.push(p.z*s,p.y*s):U.push(p.x*s,p.y*s)}});
  for(const [m,[P,Q,U]] of KM){const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));ge.setAttribute('normal',new T.Float32BufferAttribute(Q,3));ge.setAttribute('uv',new T.Float32BufferAttribute(U,2));ge.computeBoundingSphere();const o=new T.Mesh(ge,m);o.castShadow=!m.transparent&&m!==MT.get('ceil')&&m!==MT.get('field');o.receiveShadow=true;if(m.transparent)o.renderOrder=2;out.add(o)}
  out.userData.box=new T.Box3().setFromObject(out);return out}

function stack(o){const out=new T.Group(),L=o.isMesh?[]:[...o.children],n=Math.min(9,L.length),cuts=[];
  if(n<3)out.add(bake(grp(o)));
  else{o.updateMatrixWorld(true);const low=new Map(L.map(c=>[c,Math.round(new T.Box3().setFromObject(c).min.y*4)]));L.sort((a,b)=>low.get(a)-low.get(b));for(let i=0;i<n;i++){const g=new T.Group();g.position.copy(o.position);g.quaternion.copy(o.quaternion);g.scale.copy(o.scale);for(const c of L.slice(Math.round(i*L.length/n),Math.round((i+1)*L.length/n)))g.add(c);out.add(bake(g))}}
  for(const g of out.children)cuts.push(...g.userData.cuts||[]);if(cuts.length)out.userData.cuts=cuts;out.userData.box=new T.Box3().setFromObject(out);return out}

const SUN=[-.62,.72,.8,.03,'#ffeed4',1.75],AIR=['#e9eff4',1.15],MAX=120;let dark=0;const BG={c0:{value:null},c1:{value:null},p0:{value:null},p1:{value:null},mist:{value:9}};let A,P1,P2,quad,qs,qc,mix,show,n=0,W0=0,H0=0,busy=0,view=null,goal=null,slow=0,last=0;
const ABS=Math.abs,hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=i/b|0}return r};
const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
function targets(w,h){for(const t of [A,P1,P2])t?.dispose();const o={type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter};A=new T.WebGLRenderTarget(w,h,{...o,depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType)});/* 깊이를 24비트로. 그냥 두면 16비트라 가까이 붙은 면이 번갈아 보이며 번쩍인다 */P1=new T.WebGLRenderTarget(w,h,{...o,depthBuffer:false});P2=new T.WebGLRenderTarget(w,h,{...o,depthBuffer:false});W0=w;H0=h}
function sample(i,frac){const isSun=i%5===0||i%5===3,a=hal(i+1,2),b=hal(i+1,3),d=V();
  if(isSun){const q=SUN,r=Math.sqrt(a)*q[3],t=b*6.2832;d.set(q[0]+Math.cos(t)*r,q[1]+Math.sin(t)*r*.6,q[2]+Math.sin(t)*r).normalize();sun.color.set(q[4]);sun.intensity=q[5]/frac*(dark?.42:1);if(dark)sun.color.set('#aebfe6')}
  else{const y=.06+.94*a,r=Math.sqrt(1-y*y),t=b*6.2832;d.set(Math.cos(t)*r,y,Math.sin(t)*r);sun.color.set(AIR[0]);sun.intensity=AIR[1]/(1-frac)*(dark?.45:1);if(dark)sun.color.set('#8c9fcf')}
  sun.position.copy(d).multiplyScalar(40);sun.shadow.needsUpdate=true;
  proj(hal(i+1,5)-.5,hal(i+1,7)-.5);ren.setRenderTarget(A);ren.clear();ren.render(scene,cam);
  mix.uniforms.a.value=A.texture;mix.uniforms.b.value=P1.texture;mix.uniforms.k.value=1/(n+1);quad.material=mix;ren.setRenderTarget(P2);ren.render(qs,qc);[P1,P2]=[P2,P1];n++}

let OLD=null;const XF={value:0};function ghost(){if(still||!A||!n||document.hidden)return;const {width:w,height:h}=A;if(!OLD||OLD.width!==w||OLD.height!==h){OLD?.dispose();OLD=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:false})}const g9=S1&&S1.width===w&&S1.height===h?S1:P1;mix.uniforms.a.value=g9.texture;mix.uniforms.b.value=g9.texture;mix.uniforms.k.value=1;quad.material=mix;ren.setRenderTarget(OLD);ren.render(qs,qc);ren.setRenderTarget(null);XF.value=1;busy=1}


let S1=null,S2=null,EA=1,ease=null;function present(e=1){const {width:w,height:h}=P1;if(!S1||S1.width!==w||S1.height!==h){S1?.dispose();S2?.dispose();const o={type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:false};S1=new T.WebGLRenderTarget(w,h,o);S2=new T.WebGLRenderTarget(w,h,o);e=1}
  ease.uniforms.a.value=P1.texture;ease.uniforms.b.value=S1.texture;ease.uniforms.k.value=e;quad.material=ease;ren.setRenderTarget(S2);ren.render(qs,qc);[S1,S2]=[S2,S1];show.uniforms.a.value=S1.texture;show.uniforms.o.value=(OLD||S1).texture;quad.material=show;ren.setRenderTarget(null);ren.render(qs,qc)}

let SW=5,lag=0,hot9=0;const cap9=[];let CAP=0;/* 아이폰 절전 모드는 초당 30장으로 묶는다. 겹치는 수를 줄여도 빨라지지 않으면 되돌리고 그대로 둔다 */const rate=dt=>{if(CAP)return;hot9=dt>21?hot9+1:Math.max(0,hot9-.34);if(hot9>8&&SW>2){SW=SW>3?3:2;hot9=0;cap9.length=0}if(SW<3){cap9.push(dt);if(cap9.length>24){const q=cap9.slice().sort((a,b)=>a-b)[12];if(q>30&&q<36){CAP=1;SW=5}cap9.length=0}}};// 멈춘 뒤에는 다섯 장(해 둘, 하늘빛 셋)이 한 묶음이다. 묶음 가운데에서 보여 주면 밝기가 오르내린다
let N0=0;function draw(first){if(first){n=0;N0=slow?2:SW;for(let i=0;i<N0;i++)sample(i,N0<3?.5:N0<5?1/3:.4)}else{for(let i=0;i<(slow?1:2)&&n<MAX;i++){sample(5+n-N0,.4);if((n-N0)%5===0)present(EA)}return}present(EA)}

const FIT={gosi:6.7,base:6,parents:5.8,rent:7,local:6.8,yard:7.2,metro:6.6,jeju:6.8,seoul:6.6,jeonse:6.6,shoph:6.6,city:7,river:7,pangyo:7.8,gang:6.6,hanok:7.4,pent:7.6,mansion:8.6,van:7.4,cube:6.7,deep:7,mind:8,mars:7};

Object.assign(ROOMS,{share:[5.8,3.8,2.5,1.6,1.2,'mine'],oktop:[3.8,3,2.3,1.2,1,'mine'],house:[6.2,3.8,2.5,2.2,1.4,'wood']});
Object.assign(FIT,{share:6.8,oktop:7,house:7.2});Object.assign(GROUND,{share:'conc',oktop:'conc',house:'sand'});TWO.push('share');

const roofTop=(w,d,z,n)=>grp(B(w,.26,d,raw('#5f9a78'),0,-.27,z),[-1,1].map(s=>B(.16,.54,d,'white',s*(w/2-.08),-.01,z)),B(w,.54,.16,'white',0,-.01,z-d/2+.08),B(w+.1,.2,d+.1,'white',0,-.5,z),RG(n,i=>[B(w-.3,2.3,d-.3,'brick',0,-2.75-i*2.3,z),RG(4,j=>[B(w*.15,1.05,.08,'white',w*(j-1.5)*.23,-2.05-i*2.3,z+d/2-.14),B(w*.13,.9,.1,'black',w*(j-1.5)*.23,-1.97-i*2.3,z+d/2-.13)])]));
UP.share=y=>[-1,1].map(s=>B(.1,2.4,3.5,'white',s*.97,y,-.85)).concat([-1.95,0,1.95].map((x,i)=>[at(F.bed(['#c98a3a','#7fa0a8','#a86a5a'][i],.95),x-.25,y,-1.5),B(.5,.8,.4,['#7f9160','#d9a93f','#46566b'][i],x+.6,y,-2.3),B(1.8,2.3,.04,['#e6c79a','#b9cdd0','#dcb3a6'][i],x,y+.02,-2.55),B(.6,.42,.03,['#d9a93f','#a83a2a','#7f9160'][i],x-.2,y+1.5,-2.5)]));
Object.assign(INSIDE,{

 share:()=>[B(1.05,2,.75,'#d8e0df',-2.2,0,-2.2),B(1.07,.03,.77,'grey',-2.2,1.2,-2.2),RG(6,i=>B(.24,.2,.02,['#e3b95f','#a83a2a','#4f7a74'][i%3],-2.5+(i%3)*.3,.75+(i/3|0)*.75,-1.81)),at(F.kitchen(1.3),-.8,0,-2.2,0,.95),at(F.table(1.5,.8),-1.3,0,-.7),[-1.8,-.9].map(x=>at(F.chair(),x,0,-.15,PI1)),B(1.5,2.4,.1,'#a9c4c4',2.1,0,-1.5),B(.8,2,.14,'#4f7a74',2.1,.02,-1.48),S(.05,'gold',1.8,1,-1.38)],
 oktop:()=>[at(F.bed('#4f7a74',1.1),-1.2,0,-1.05),B(.7,1.5,.5,'#d8e0df',1.45,0,-1.52),B(.7,.55,.5,'walnut',.5,0,-1.55),at(tv(.6),.5,.55,-1.55),C(.2,.2,.1,'white',.75,0,-.5,16)],

 house:()=>[at(F.sofa('#7a5f4a'),-1.9,0,-1.9,0,1.1),at(tv(1.3),-.1,0,-2.4),B(.75,1.1,.4,'white',2.35,1,-2.4),B(.4,.14,.03,'#a83a2a',2.35,1.7,-2.18),[2.15,2.5].map(x=>C(.035,.035,1,'brass',x,0,-2.35,8)),C(.42,.3,.24,'#4f86a8',.95,0,-.8,24),C(.38,.38,.02,'#a9d0e0',.95,.2,-.8,24),RG(3,i=>S(.05,'#6fa6c4',.95,.75+i*.6,-.8,[1,1.5,1])),B(.9,.02,.7,'#b9a98a',.95,2.47,-.8)]});
const OLD9=(t,x,y,z,f)=>at(who(t,75,f),x,y,z);
Object.assign(OLDP,{

 choir:()=>grp(OLD9(2,1.5,0,1.35),B(3.9,.3,.8,'walnut',-.2,0,.1),B(3.9,.6,.8,'walnut',-.2,0,-.7),RG(5,i=>OLD9(i+1,-1.75+i*.78,.3,.15,i%2)),RG(4,i=>OLD9(i+2,-1.4+i*.8,.6,-.65,i%2)),B(4.6,2.9,.08,'#8a3a2c',-.2,0,-1.25),RG(8,i=>C(.12,.12,2.95,'#a54a38',-2.3+i*.6,0,-1.18,8))),

 camper:()=>grp(OLD9(1,1.75,0,1.35),at(grp(van(),B(5.8,.22,.05,'#c98a3a',0,.75,.78),B(5.76,.06,1.7,'#c98a3a',-.1,3,1.45),[-2.8,2.6].map(x=>C(.03,.03,3,'grey',x,0,2.2,6))),-.2,0,-.4,0,.68),at(F.table(.8,.5),.2,0,1.5,0,.7),[-.6,.95].map(x=>at(F.chair('red'),x,0,1.35,x<0?.6:-.6,.9)),S(.1,'lamp',.2,.6,1.5)),

 space:()=>grp(OLD9(1,1.75,.55,1.35),S(1.35,'#5f97c4',-.4,.1,-.2,[1,.62,1]),S(.6,'#7fa56b',-.9,.55,.45,[1.2,.5,.7]),S(.4,'white',.3,.7,.4,[1.7,.3,.6]),at(grp(rot(C(.62,.62,2.6,'white',0,-1.3,0,26),0,0,PI1/2),RG(4,i=>rot(C(.24,.24,.08,'black',-.9+i*.6,0,.6,20),PI1/2,0,0)),rot(M(geo('ring9',()=>new T.TorusGeometry(1.25,.17,12,44)),'grey'),0,PI1/2,0),RG(6,i=>limb([0,0,0],[0,Math.sin(i*1.047)*1.2,Math.cos(i*1.047)*1.2],.05,.05,'white',6)),[-1,1].map(s=>[B(1.25,.05,1.6,'#3f5f86',s*2.05,0,0),B(.05,.07,1.7,'white',s*2.05,0,0),C(.05,.05,.1,'grey',s*1.35,0,0,6)]),B(.5,.16,.02,'red',.85,.28,.6),B(.16,.5,.02,'red',.85,.11,.6)),-.4,2.75,0,.25),limb([.4,2.4,.4],[1.6,1.6,1.3],.02,.02,'#d9a93f',6))
});
let zone='home',heard=null;

function span(k){const {fit,top,car,old,kids,pet}=now,f=fit/2,c=car||[f-1,f],o=old||-f,wide=Math.max(f,kids>2?3.5:kids||pet==='horse'||pet==='cats'?3.15:0),px=pet==='horse'?-2.3:-1.15;
  return {none:[-2.9,2.3,2.2],menu:[-3.35,1.85,2.2],kids:[-Math.max(f,kids?3.6:0),Math.max(f,kids?3.9:0),top],life:[-wide,wide,top],car:[-1.3,c[1]+.9,top],old:[o-2.6,1.2,Math.max(top,3.7)],ex:[-f-1.1,f+1.1,top+.9],all:[Math.min(-wide,old?o-2.4:0),Math.max(wide,car?c[1]+.7:0),top],
    f_us:[-1.75,1.9,2.6],f_kids:[kids>1?-2.9:-1.2,2.9,2.2],f_pet:[px-1.9,px+1.9,2.2],f_car:[c[0]-.2,c[1]+.9,2.2],f_old:[o-2.5,o+2.5,3.7]}[k]||[-f,f,top]}
let PT=0,PB=0;function pad(t,b){if(Math.abs(t-PT)+Math.abs(b-PB)>.004){PT=t;PB=b;busy=1}}
const rgb=h=>{const c=new T.Color(h).convertLinearToSRGB();return new T.Vector3(c.r,c.g,c.b)};
const SKY1={};function air(c0,c1,p0,p1){const to=(k,c)=>{const v=rgb(c);if(!BG[k].value||still)BG[k].value=v;SKY1[k]=v};to('c0',c0);to('c1',c1);if(p0){to('p0',p0);to('p1',p1||p0)}busy=1}
function drift(dt){const k=1-Math.exp(-dt/260);for(const n in SKY1){const v=BG[n].value,g=SKY1[n];if(v.distanceTo(g)<.004)v.copy(g),delete SKY1[n];else v.lerp(g,k);busy=1}}


let LK=null,quake=0,HID='';function look(q,cut){LK=q;const h=(q?.hide||[]).join();if(h!==HID){HID=h;ghost()}for(const k in parts)if(!/^(ground|slab)$/.test(k))parts[k].g.visible=!q?.hide?.includes(k);yaw=vel=yaw9=0;busy=1}
const boxes=on=>{const b=new T.Box3();for(const k of on||Object.keys(parts))if(parts[k]&&(on||!/^(ground|slab)$/.test(k))&&!parts[k].g.userData.box.isEmpty()){const q=parts[k].g.userData.box;b.union(q);if(parts[k].lie){const x=(q.min.x+q.max.x)/2+parts[k].lie;b.min.x=Math.min(b.min.x,x);b.max.x=Math.max(b.max.x,x)}}return b};

function aim(w,h){const fr=Math.max(.12,1-PT-PB);
  if(LK){const b=LK.box?new T.Box3(V(...LK.box.slice(0,3)),V(...LK.box.slice(3))):boxes(LK.on),Y=(LK.yaw??-.5)*(LK.m?1:0)+yaw,pi=LK.m?LK.pi??.4:0;if(b.isEmpty())b.set(V(-1.5,0,0),V(1.5,1.8,1));const gap=LK.gap??.35;
    if(!LK.m){const x0=b.min.x-gap,x1=b.max.x+gap,y0=Math.min(b.min.y,0)-.1,H=Math.max((x1-x0)*h/w,(b.max.y+gap-y0)/fr);const spare=Math.max(0,fr*H-(b.max.y+gap-y0))*.36;return {c:V((x0+x1)/2,y0+H/2-PB*H-spare,1.1),D:H/2,Y,pi:0,F:FAR}}
    const d=V(Math.sin(Y)*Math.cos(pi),Math.sin(pi),Math.cos(Y)*Math.cos(pi)),r=V(Math.cos(Y),0,-Math.sin(Y)),u=V().crossVectors(d,r),q=V();let x0=99,x1=-99,y0=99,y1=-99;
    for(let i=0;i<8;i++){q.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z);const X=q.dot(r),Z=q.dot(u);x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Z);y1=Math.max(y1,Z)}
    const H=Math.max((x1-x0+gap*2)*h/w*(LK.k||1),(y1-y0+gap*2)/fr,LK.min||0),m=b.getCenter(V()).dot(d);return {c:V().addScaledVector(r,(x0+x1)/2).addScaledVector(u,(y0+y1)/2-(PB+fr/2-.5)*H).addScaledVector(d,m),D:H/2,Y,pi,F:LK.F||26}}
  const [x0,x1,top]=span(zone),H=Math.max((x1-x0)*h/w,(top+.15)/fr);return {c:V((x0+x1)/2,H/2-PB*H,1.1),D:H/2,Y:yaw,pi:0,F:FAR}}
const EYE=1.45,FAR=9.5,NEAR=.4;let SH=0,CW=[1,1],fogFar=95;
function proj(jx,jy){if(!view)return;const {D,F}=view,[w,h]=CW,k=NEAR/F,r=D*w/h,ox=jx*2*r/w,oy=jy*2*D/h;cam.projectionMatrix.makePerspective((-r+ox)*k,(r+ox)*k,(D-SH+oy)*k,(-D-SH+oy)*k,NEAR,900);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}

let SP={c:null,D:0,Y:0,pi:0,F:0},yaw9=0,HOLD=0;
function glideCam(dt){const w=LK?.w??(LK?.slow?2.6:5.4),e=Math.exp(-w*dt),go=(x,g,v)=>{const d=x-g,t=(v+w*d)*dt;return [g+(d+t)*e,(v-w*t)*e]};view.Y+=yaw-yaw9;let v9=0;for(const k of ['x','y','z']){const [x,v]=go(view.c[k],goal.c[k],SP.c[k]);view.c[k]=x;SP.c[k]=v;v9+=ABS(v)}for(const k of ['D','Y','pi','F']){const [x,v]=go(view[k],goal[k],SP[k]);view[k]=x;SP[k]=v;v9+=ABS(v)}
  if(v9<.02&&view.c.distanceTo(goal.c)+ABS(view.D-goal.D)+ABS(view.F-goal.F)+ABS(view.Y-goal.Y)*4+ABS(view.pi-goal.pi)*4<.012){view={...goal,c:goal.c.clone()};SP={c:V(),D:0,Y:0,pi:0,F:0}}}
const stand9=()=>{const {Y,c,pi,F}=view,d=V(Math.sin(Y)*Math.cos(pi),Math.sin(pi),Math.cos(Y)*Math.cos(pi));SH=(EYE-c.y)*(1-Math.min(1,pi*5));cam.position.copy(c).addScaledVector(d,F);cam.position.y+=SH;cam.lookAt(cam.position.clone().sub(d))};

const HOP9={jump:.5,hop:.3,march:.13,float:.16};let REST9=0,plays=0,PEAK9={};
const goal9=()=>{const g=goal||view;return g?[g.c.x,g.c.y,g.c.z,g.D,g.Y,g.pi].map(v=>v.toFixed(2)).join()+','+plays+Object.keys(parts).filter(k=>parts[k].g.userData.cuts).map(k=>k+parts[k].g.id).join():''};
function rest9(f){if(!view)return f();const v0=view,sv=[],bz=busy;view=performance.now()<HOLD?view:aim(...CW);stand9();PEAK9={};REST9=1;for(const k in AN){const p=parts[k],a=AN[k];if(!p||/^(out|outl|fly|blow|pass|passl)$/.test(a.kind))continue;sv.push([p.g,p.g.matrix.clone(),p.g.matrixAutoUpdate]);const [q,L]=ACT[a.kind];put3(p,HOP9[a.kind]?{}:q(L));if(HOP9[a.kind])PEAK9[k]=HOP9[a.kind]}
  try{return f()}finally{REST9=0;busy=bz;view=v0;stand9();cam.updateMatrixWorld();proj(0,0);for(const [g,m,au] of sv){g.matrix.copy(m);g.matrixAutoUpdate=au;g.matrixWorldNeedsUpdate=true}}}
function place(w,h,ease){if(!(w>0&&h>0))return 0;if(view&&!isFinite(view.D+view.c.x+view.c.y+view.Y))view=null;if(ease&&performance.now()<HOLD)goal=view||aim(w,h);else goal=aim(w,h);if(!view||!ease){view={...goal,c:goal.c.clone()};SP={c:V(),D:0,Y:0,pi:0,F:0}}else if(goal!==view)glideCam(ease);yaw9=yaw
  const {Y,D,c,pi,F}=view;stand9();FO.value=F-FAR;scene.fog.near=18+FO.value;scene.fog.far=fogFar+FO.value;
  const qk=(performance.now()-quake)/1000;if(qk<.5&&!still){const a=.09*(1-qk*2);cam.position.x+=Math.sin(qk*70)*a;cam.position.y+=Math.cos(qk*83)*a;busy=1}
  CW=[w,h];proj(0,0);for(const g of [...Object.values(parts),...DIE])for(const o of g.g.userData.cuts||[])o.rotation.y=Y;heard?.();
  return performance.now()<HOLD?1:c.distanceTo(goal.c)+Math.abs(D-goal.D)+Math.abs(F-goal.F)+Math.abs(Y-goal.Y)*4+Math.abs(pi-goal.pi)*4}


function rect(){if(!LK?.box||!view)return null;const [a,b,c,d,e,f]=LK.box,v=V(),r=[9,9,-9,-9];cam.updateMatrixWorld();proj(0,0);for(let i=0;i<8;i++){v.set(i&1?d:a,i&2?e:b,i&4?f:c).project(cam);const x=(v.x+1)/2,y=(1-v.y)/2;r[0]=Math.min(r[0],x);r[1]=Math.min(r[1],y);r[2]=Math.max(r[2],x);r[3]=Math.max(r[3],y)}return r}
function spots(){const o={};if(!view)return o;cam.updateMatrixWorld();proj(0,0);const v=V();for(const k in parts){const b=parts[k].g.userData.box;if(k==='ground'||k==='end'||b.isEmpty())continue;v.set((b.min.x+b.max.x)/2,k==='home'?b.min.y+(b.max.y-b.min.y)*.5:b.max.y,(b.min.z+b.max.z)/2).project(cam);o[k]=[(v.x+1)/2,(1-v.y)/2]}
  const heads=[];for(const k in parts)for(const c of parts[k].g.userData.cuts||[]){v.copy(c.position);v.y+=c.scale.y*.9+c.parent.position.y;v.project(cam);heads.push([(v.x+1)/2,(1-v.y)/2])}return {o,heads}}

function people(){const L=[];if(!view)return L;cam.updateMatrixWorld();proj(0,0);const v=V(),c9=Math.cos(view.Y),s9=Math.sin(view.Y);for(const k in parts){const p=parts[k];if(!p.g.visible||!p.g.userData.cuts)continue;p.g.matrixAutoUpdate&&p.g.updateMatrix();
  for(const c of p.g.userData.cuts){if(!c.visible&&!REST9||ABS(c.rotation.z)>.5/* 누운 사람 */)continue;const w=c.scale.x,h=c.scale.y,pet=w>h*.62&&!/^kid/.test(k),kid=/^kid/.test(k)&&h<.95,hx=(c.userData.hx||0)*w,hh=pet?h*.42:kid?h*.42:h*.155,hw=pet?Math.min(w*.4,h*.5)/2:kid?w*.3:h*.058;
    const box=(x0,x1,y0,y1)=>{const r=[9,9,-9,-9];for(let i=0;i<4;i++){const x=i&1?x1:x0,y=i&2?y1:y0;v.copy(c.position);v.x+=x*c9;v.z-=x*s9;v.y+=y;v.applyMatrix4(p.g.matrix).project(cam);const X=(v.x+1)/2,Y=(1-v.y)/2;r[0]=Math.min(r[0],X);r[1]=Math.min(r[1],Y);r[2]=Math.max(r[2],X);r[3]=Math.max(r[3],Y)}return r};
    const f=box(hx-hw,hx+hw,h-hh,h),up9=REST9&&PEAK9[k]?box(hx-hw,hx+hw,h,h+PEAK9[k]):0,b=box(-w*.36,w*.36,0,h);if(b[2]>0&&b[0]<1&&b[3]>0&&b[1]<1)L.push({n:k,f,b,up9})}}return L}

function plates(){const L=[];if(!view)return L;const v=V();for(const k in parts){const g=parts[k].g;if(!g.visible||!g.userData.plates)continue;for(const o of g.userData.plates){if(!o.visible||!o.parent.visible)continue;o.updateWorldMatrix(true,false);const r=[9,9,-9,-9];for(let i=0;i<4;i++){v.set(i&1?.5:-.5,i&2?.5:-.5,0).applyMatrix4(o.matrixWorld).project(cam);const X=(v.x+1)/2,Y=(1-v.y)/2;r[0]=Math.min(r[0],X);r[1]=Math.min(r[1],Y);r[2]=Math.max(r[2],X);r[3]=Math.max(r[3],Y)}r[4]=k[0]==='$'?1:0;if(r[2]>0&&r[0]<1&&r[3]>0&&r[1]<1)L.push(r)}}return L}
const BO=x=>x<.3636?7.5625*x*x:x<.7273?7.5625*(x-=.5455)*x+.75:x<.9091?7.5625*(x-=.8182)*x+.9375:7.5625*(x-=.9546)*x+.9844;

const ALIAS={kid:'kids',f:'mate',co:'co',pal:'pal'};
function head(k){if(!view)return null;let n=0,p=parts[k];if(!p){const b=k.replace(/\d+$/,'');n=+(k.match(/\d+$/)||[1])[0]-1;p=parts[b]||parts[ALIAS[k]]||parts[ALIAS[b]]||parts['$'+k]||parts[Object.keys(parts).find(x=>x.startsWith('$'+k))]}if(!p)return null;
  const v=V(),L=p.g.userData.cuts,c=L?.[Math.min(n,L.length-1)],b=p.g.userData.box;if(c){c.geometry.boundingBox;v.copy(c.position);v.y+=c.scale.y*.97;const hx=(c.userData.hx||0)*c.scale.x;v.x+=hx*Math.cos(view.Y);v.z-=hx*Math.sin(view.Y)}else if(b.isEmpty())return null;else v.set((b.min.x+b.max.x)/2,b.max.y,(b.min.z+b.max.z)/2);
  p.g.updateMatrix&&p.g.matrixAutoUpdate&&p.g.updateMatrix();const m=v.clone();if(c)m.y-=c.scale.y*(c.scale.x>c.scale.y*.62?.2:.092);v.applyMatrix4(p.g.matrix);m.applyMatrix4(p.g.matrix);cam.updateMatrixWorld();proj(0,0);v.project(cam);m.project(cam);/* [가로, 머리 꼭대기, 입] */return [(v.x+1)/2,(1-v.y)/2,(1-m.y)/2]}

const ez=x=>1-(1-Math.min(1,Math.max(0,x)))**3,SIN=Math.sin;
const ACT={

 openl:[t=>({h:-1,w:-2.7*sm(Math.min(1,t/2.2))}),2.2],openr:[t=>({h:1,w:2.7*sm(Math.min(1,t/2.2))}),2.2],fold:[t=>({sy:1-.995*sm(Math.min(1,t/.9))}),.9],sashl:[t=>({h:-1,sx:1-.93*sm(Math.min(1,t/2))}),2],sashr:[t=>({h:1,sx:1-.93*sm(Math.min(1,t/2))}),2],lift:[t=>({y:6.5*(.5-.5*Math.cos(t*2.1))}),6],lid:[t=>({r:-.05*ABS(SIN(t*5))*Math.max(0,1-t/2.6),y:.35*ABS(SIN(t*5))*Math.max(0,1-t/2.6)}),2.6],arrive:[t=>({x:(ez(t/1.3)-1)*12,r:t>1.15?.03*SIN((t-1.15)*18)*Math.max(0,1-(t-1.15)/.5):-.02}),1.7],zoom:[t=>({x:(ez(t/.55)-1)*14,r:-.07*ez(t/.5)*Math.max(0,1-(t-.5)/.35)}),.9],land:[t=>({x:(ez(t/1.5)-1)*10,y:(1-ez(t/1.5))*6.5,r:.2*(1-ez(t/1.5))}),1.5],
 closel:[t=>({x:(ez(t/1.5)-1)*3.4}),1.5],closer:[t=>({x:(1-ez(t/1.5))*3.4}),1.5],slim:[t=>({sx:1-.42*ez((t-.7)/.6)+.42*ez((t-2.6)/.4),sy:1+.06*ez((t-.7)/.6)-.06*ez((t-2.6)/.4)}),3.1],trek:[t=>({z:-9*Math.min(1,t/3.4),y:ABS(SIN(t*11))*.12*(t<3.4)}),3.4],stroll:[t=>({x:-2.2+(Math.min(t,6.59)%2.2)*2,y:ABS(SIN(t*8))*.07}),6.6],heave:[t=>({y:-9*(1-ez(t/1.1))}),1.1],jump:[t=>({y:ABS(SIN(t*7.6))*.8*Math.max(0,1-t/1.6)}),1.6],hop:[t=>({y:ABS(SIN(t*8))*.3*Math.max(0,1-t/.9)}),.9],shake:[t=>({r:SIN(t*24)*.17*Math.max(0,1-t)}),1],tremble:[t=>({x:SIN(t*70)*.025}),2.4],
 fall:[t=>({r:-1.45*BO(Math.min(1,t/.7)),y:.16*ez(t/.7)}),.8],faint:[t=>({r:1.45*BO(Math.min(1,t/.7)),y:.16*ez(t/.7)}),.8],fly:[t=>({y:t*t*6,x:t*1.6,r:-t*6}),1.7],blow:[t=>({x:t*t*7,y:ABS(SIN(t*4))*.9,r:-t*7}),1.4],
 sink:[t=>({y:-1.25*ez(t/1.6)}),1.6],shrink:[t=>({s:1-.6*ez(t/.7)}),.7],grow:[t=>({s:1+.55*BO(Math.min(1,t/.9))}),.9],pop:[t=>({s:Math.max(.02,1+2.7*(Math.min(1,t/.42)-1)**3+1.7*(Math.min(1,t/.42)-1)**2)}),.42],
 drop:[t=>({y:(1-BO(Math.min(1,t/.85)))*5.5}),.85],in:[t=>({x:(1-ez(t/.8))*6,y:ABS(SIN(t*13))*.13*(1-ez(t/.8))}),.8],inl:[t=>({x:(ez(t/.8)-1)*6,y:ABS(SIN(t*13))*.13*(1-ez(t/.8))}),.8],
 out:[t=>({x:t*t*4.5,y:ABS(SIN(t*13))*.14}),1.8],outl:[t=>({x:-t*t*4.5,y:ABS(SIN(t*13))*.14}),1.8],spin:[t=>({w:18.85*ez(t/1.5)}),1.5],squash:[t=>({sy:1-.55*ez(t/.25),sx:1+.35*ez(t/.25)}),.3],
 float:[t=>({y:.16*SIN(t*2.6),r:.04*SIN(t*1.9)}),4.8],march:[t=>({y:ABS(SIN(t*9))*.13,r:.05*SIN(t*9)}),2.8],nod:[t=>({r:.1*SIN(t*9)*Math.max(0,1-t/1.6)}),1.6],rise:[t=>({y:-2.6*(1-BO(Math.min(1,t/1.1)))}),1.1],bow:[t=>({r:-.6*SIN(3.1416*Math.min(1,t/1.2))}),1.2],
 pass:[t=>({x:-9+t*8.5}),2.2],passl:[t=>({x:9-t*8.5}),2.2],tip:[t=>({r:-.34*BO(Math.min(1,t/.6))}),.6],swing:[t=>({r:.2*SIN(t*5)}),3],puff:[t=>({s:1+.12*ABS(SIN(t*6))}),2.4],run:[t=>({x:SIN(t*5)*.45,y:ABS(SIN(t*16))*.14}),2.5],up:[t=>({y:1.5*ez(t/1.1)}),1.1],swap:[t=>({w:3.1416*ez(t/.7)}),.7]};
let AN={};const MX=()=>new T.Matrix4();

function put3(p,q){const b=p.g.userData.box,P=p.pos||[0,0,0],g=p.g;if(b.isEmpty())return;const px=(b.min.x+b.max.x)/2+(q.h||0)*(b.max.x-b.min.x)/2,py=b.min.y,pz=(b.min.z+b.max.z)/2,Y=view?.Y||0,s=q.s??1;
  g.matrixAutoUpdate=false;g.matrix.copy(MX().makeTranslation(px+(q.x||0)*Math.cos(Y),py+(q.y||0),pz+(q.z||0)-(q.x||0)*Math.sin(Y))).multiply(MX().makeRotationAxis(V(Math.sin(Y),0,Math.cos(Y)),q.r||0)).multiply(MX().makeRotationY(q.w||0)).multiply(MX().makeScale(s*(q.sx||1),s*(q.sy||1),s)).multiply(MX().makeTranslation(-px,-py,-pz));g.matrixWorldNeedsUpdate=true;busy=1}
function play(k,kind,wait=0){const p=parts[k]?k:parts['$'+k]?'$'+k:Object.keys(parts).find(x=>x.startsWith('$'+k))||(parts[ALIAS[k]]?ALIAS[k]:0);if(!p||!ACT[kind])return false;AN[p]={kind,t0:performance.now()+wait};if(parts[p].g.userData.cuts)plays++;if(/^(fall|faint|fly|blow|sink|shrink|grow|squash|out|outl|pass|passl|tip|up|trek|swap)$/.test(kind))parts[p].moved=1;parts[p].lie=kind==='fall'?1.75:kind==='faint'?-1.75:0;if(/^(in|inl|drop|rise|pop|pass|passl|arrive|zoom|land|closel|closer|stroll|heave)$/.test(kind))put3(parts[p],ACT[kind][0](0));if(still)AN[p].t0=-1e6;busy=1;return true}
function moves(ms){for(const k in AN){const a=AN[k],p=parts[k];if(!p){delete AN[k];continue}const t=(ms-a.t0)/1000,[f,L]=ACT[a.kind];if(t<0){busy=1;continue}put3(p,f(Math.min(t,L)));if(t>L)delete AN[k]}}
function calmDown(){AN={};for(const k in parts)parts[k].lie=parts[k].moved=0;for(const k in parts)if(!parts[k].g.matrixAutoUpdate)put3(parts[k],{})}


let MODE=0;const slabOn=()=>!!parts.slab&&(!!MODE||!parts.home&&!!parts.set),back1=x=>1+2.2*(x-1)**3+1.2*(x-1)**2,sm=x=>x*x*(3-2*x);
function pose(t){let mv=false;if(!DIE.length&&MODE!==+!!LK?.m){MODE=+!!LK?.m;mv=true}for(const k in parts){const p9=parts[k];if(/^(ground|slab)$/.test(k)&&LK?.hide?.includes(k)){p9.g.visible=false;continue}if(k==='ground'||k==='slab'){p9.g.visible=(k==='slab'?slabOn():!slabOn())&&(still||t>=p9.t0);continue}
  const G9=p9.glide,gq=G9?1-sm(Math.min(1,Math.max(0,(t-G9.t0)/.6))):0;if(G9){mv=true;if(!gq)p9.glide=0}
  p9.g.children.forEach((g,i)=>{const p=still?1:Math.max(0,Math.min(1,(t-p9.t0-i*(p9.up?.045:p9.fast?.012:.1))/(p9.up?.42:.45)));g.visible=p>0;if(p9.up){const q=p<1?Math.max(.004,back1(p)):1;g.scale.y=q;g.position.y=p9.y0*(1-q)}else g.position.y=(1-p)**3*1.1;g.position.x=G9?G9.x*gq:0;g.position.z=G9?G9.z*gq:0;if(p<1)mv=true})}return mv}

let ink=0,want1=0;const lights=()=>{let i=0;for(const k in parts){const p=parts[k];if(!p.g.visible||performance.now()/1000<p.t0)continue;p.g.traverse(o=>{if(o.userData.I&&i<BULB.length){const b=BULB[i++];o.getWorldPosition(b.position);b.distance=o.userData.d;b.intensity=ink?o.userData.I*.75:0}})}for(;i<BULB.length;i++)BULB[i].intensity=0};
function tint(v,run){want1=v;if(!run||still||!v)ink=v;wipe(0)}
function wipe(dt){if(ink!==want1)ink=Math.min(1,ink+dt/1800);const r=ink>=1?1e6:ink<=0?-1:ink*ink*(3-2*ink)*W0;if(r!==RV.value){RV.value=r;lights();busy=1}
  for(const g in INKS){const w=PINK[g]||0,v=INKS[g].value;if(v===w)continue;INKS[g].value=still||Math.abs(w-v)<.01?w:v+Math.sign(w-v)*Math.min(Math.abs(w-v),(w>v?dt/420:dt/700));busy=1}}

function dye(k,done,white){for(const g of ['home','job','mate','wed','kids','pet','car','old','me'])PINK[g]=g===k&&done[g]?1:done[g]?LEFT:0;PINK.view=done.home?k==='home'?1:.8:0;/* 집 밖의 한강, 바다, 화성은 다음 질문에서도 알아보게 */for(const p in parts)if(/^p\d/.test(p))PINK[p]=k&&!white?1:0;busy=1}
const act=k=>{if(k)play('me',k);else calmDown()};
let was=false,COLD=1,envOf=null;function loop(ms){requestAnimationFrame(loop);if(COLD||!seen||document.hidden||!W0)return;const dt=ms-last;last=ms;wipe(Math.min(dt,250));drift(Math.min(dt,100));const t=ms/1000;falling(ms);const mv=pose(t);moves(ms);if(mv)lights();soak();if(XF.value>0){XF.value=Math.max(0,XF.value-Math.min(dt,60)/420);busy=1}if(!drag&&Math.abs(vel)>.0004){yaw=lim(yaw+vel);vel*=.9;busy=1}
  const far=place(W0,H0,still?0:Math.min(dt,50)/1000);EA=far>.012||drag||ABS(vel)>.0004?.75:.2;const go=mv||drag||busy||far>.012;if(go&&was&&dt<400)rate(dt);if(go||was){was=go;busy=0;lag=dt>55&&dt<4000?lag+(dt>400?4:1):0;if(!slow&&lag>7){slow=1;sun.shadow.map?.dispose();sun.shadow.map=null;sun.shadow.mapSize.set(1024,1024);size(host.clientWidth||W0,host.clientHeight||H0)}draw(true)}else if(n<MAX)draw(false);EA=1}
const lim=y=>Math.max(-.3,Math.min(.3,y));
function size(w,h){const p=Math.min(devicePixelRatio||1,slow?1.25:2);ren.setSize(w*p,h*p,false);targets(Math.round(w*p),Math.round(h*p));if(view&&LK)place(W0,H0,1e-4);else place(W0,H0);n=0;busy=1}
let lost9=false,ongl=null;function init(el){if(!T)return false;try{ren=new T.WebGLRenderer({antialias:false,alpha:true,preserveDrawingBuffer:true});if(!ren.capabilities.isWebGL2)return false}catch{return false}
  host=el;still=matchMedia('(prefers-reduced-motion:reduce)').matches;ren.setPixelRatio(1);ren.debug.checkShaderErrors=false;/* 셰이더마다 다 될 때까지 화면을 붙들고 묻는다. 셰이더를 고칠 때만 켠다 */ren.outputEncoding=T.LinearEncoding;ren.toneMapping=T.NoToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;ren.setClearColor(0,0);envOf=ask9=>{const pm=new T.PMREMGenerator(ren),es=new T.Scene();es.background=new T.Color('#8f8c86');for(const [x,y,z,w,h,i] of [[0,9,0,8,8,7],[-9,4,3,5,6,3],[9,3,-4,4,6,2]]){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i*.96),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)}ren.extensions.get('EXT_color_buffer_float');ren.extensions.get('EXT_color_buffer_half_float');if(ask9){pm._setSize(256);pm._allocateTargets().dispose();return [es.children[0].material,new T.MeshBasicMaterial({side:T.BackSide,depthWrite:false,depthTest:false}),pm._blurMaterial]}return pm.fromScene(es,.03).texture};
  scene=new T.Scene();scene.fog=new T.Fog('#d4d8d8',18,95);cam=new T.PerspectiveCamera(30,1,1,900);root=new T.Group();scene.add(root);
  amb=new T.HemisphereLight('#ffffff','#f3efe8',.4);scene.add(amb);sun=new T.DirectionalLight('#fff',1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-24,right:24,top:20,bottom:-24,near:1,far:110});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;scene.add(sun);for(let i=0;i<2;i++){const b=new T.PointLight('#fff0d8',0,6,1.6);BULB.push(b);scene.add(b)}
  qs=new T.Scene();qc=new T.Camera();quad=new T.Mesh(new T.PlaneGeometry(2,2));quad.frustumCulled=false;qs.add(quad);const o={vertexShader:vs,depthTest:false,depthWrite:false,blending:T.NoBlending,toneMapped:false};
  mix=new T.ShaderMaterial({...o,uniforms:{a:{},b:{},k:{value:1}},fragmentShader:'varying vec2 u;uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(b,u),texture2D(a,u),k);}'});
  ease=new T.ShaderMaterial({...o,uniforms:{a:{},b:{},k:{value:1}},fragmentShader:'varying vec2 u;uniform sampler2D a,b;uniform float k;void main(){vec4 p=texture2D(a,u),q=texture2D(b,u),d=abs(p-q)/(max(p,q)+.02);gl_FragColor=mix(q,p,mix(k,1.,smoothstep(.2,.4,max(max(d.r,d.g),max(d.b,d.a)))));}'});
  air('#f0f2f1','#c2dae7','#e9ebed','#e9ebed');show=new T.ShaderMaterial({...o,uniforms:{a:{},o:{},XF,RV,...BG},fragmentShader:`varying vec2 u;uniform sampler2D a,o;uniform float RV,XF;uniform vec3 c0,c1,p0,p1;uniform float mist;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   vec3 sr(vec3 v){return mix(v*12.92,1.055*pow(max(v,1e-5),vec3(.41667))-.055,step(.0031,v));}
   void main(){vec4 c=texture2D(a,u);if(XF>0.)c=mix(c,texture2D(o,u),XF*XF*(3.-2.*XF));c.a=min(c.a,1.);vec3 v=max(c.rgb/max(c.a,1e-4),0.);
   v*=.92;v=mix(v,1.-exp(-(v-.55)/.45)*.45,step(.55,v));v=sr(v);
   vec3 bg=RV>float(textureSize(a,0).x)*u.x?mix(c0,c1,smoothstep(.2,1.,u.y)):mix(p0,p1,smoothstep(.1,1.,u.y));
   v=mix(bg,v,c.a*(1.-.9*smoothstep(mist-.045,mist+.035,u.y)));
   v+=(h(gl_FragCoord.xy)-.5)*.006;
   gl_FragColor=vec4(clamp(v,0.,1.),1.);}`});
  const c=ren.domElement;c.style.cssText='display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab';el.append(c);

  c.addEventListener('webglcontextlost',()=>{lost9=true;ongl?.(false)});c.addEventListener('webglcontextrestored',()=>{lost9=false;scene.environment=envOf();OLD=S1=S2=null;XF.value=0;n=0;busy=1;ongl?.(true)});
  c.addEventListener('pointerdown',e=>{drag={x:e.clientX};c.setPointerCapture(e.pointerId);c.style.cursor='grabbing'});
  c.addEventListener('pointermove',e=>{if(!drag)return;const d=-(e.clientX-drag.x)*.007;yaw=lim(yaw+d);vel=d;drag.x=e.clientX});
  for(const k of ['pointerup','pointercancel'])c.addEventListener(k,()=>{drag=null;c.style.cursor='grab'});
  new ResizeObserver(()=>{if(el.clientWidth&&el.clientHeight){size(el.clientWidth,el.clientHeight);if(parts.ground){pose(performance.now()/1000);draw(true);for(let i=0;i<4;i++)draw(false)}}}).observe(el);new IntersectionObserver(e=>seen=e.at(-1).isIntersecting).observe(el);
  size(el.clientWidth||640,el.clientHeight||400);requestAnimationFrame(loop);return true}
function drop(k){root.remove(parts[k].g);parts[k].g.traverse(o=>{if(!o.userData.keep)o.geometry?.dispose()});delete parts[k]}


const FALL=.4,SWAP=.44,FOLK=.34;let DIE=[],SID='',SHOW='',READY=0,dark1=0,swapAt=0;
const toss=g=>{root.remove(g);g.traverse(o=>{if(!o.userData.keep)o.geometry?.dispose()})},bury=()=>{for(const d of DIE)toss(d.g);DIE=[]};
function die(k,t0,flat){const p=parts[k],g=p.g;g.matrixAutoUpdate&&g.updateMatrix();g.matrixAutoUpdate=false;DIE.push({g,m:g.matrix.clone(),t0,y:flat?null:p.y0||0});delete parts[k];delete AN[k]}
function falling(ms){if(swapAt&&ms>=swapAt){swapAt=0;ghost();for(const d of DIE)if(d.y===null)d.end=1;dark=dark1;lights();busy=1}if(!DIE.length)return;busy=1;DIE=DIE.filter(d=>{const p=Math.max(0,(ms-d.t0)/1000/FALL);if(d.y===null?d.end:p>=1){toss(d.g);return false}if(d.y!==null){const k=Math.max(.004,1-sm(p));d.g.matrix.copy(d.m).premultiply(MX().makeScale(1,k,1).setPosition(0,d.y*(1-k),0));d.g.matrixWorldNeedsUpdate=true}return true})}

const PRE=new Map(),soaking=[],keyOf=(a,k,sig)=>(a.axo?'x':'s')+k+sig,dress=(a,k,g)=>{if(a.axo)g.traverse(m=>{if(m.isMesh&&(m.material.userData.leaf||!m.userData.keep))m.material=own(m.material,groupOf(k))});return g},frame1=()=>new Promise(r=>{const t=setTimeout(r,60);requestAnimationFrame(()=>{clearTimeout(t);setTimeout(r)})});
function make(a,k,w){MISS.clear();const o=w[1](w[0]),miss=[...MISS];if(w.pos)o.position.set(...w.pos);const g=stack(o),L=[];g.traverse(m=>{if(m.isMesh&&m.userData.keep&&!m.userData.cut)L.push(m)});if(L.length)g.userData.plates=L;g.userData.miss=miss;return dress(a,k,g)}
async function prep(a,end){if(!parts.ground)return;const was=now,W=want(a,end),mine=now;now=was;let t=performance.now();for(const k in W){const sig=JSON.stringify(W[k][0]),id=keyOf(a,k,sig);if(parts[k]?.sig===sig||PRE.has(id))continue;if(performance.now()-t>3){await frame1();t=performance.now()}const build=()=>{const w0=now;now=mine;const g=make(a,k,W[k]);now=w0;return g};let g9=build();if(g9.userData.miss.length){await Promise.all(g9.userData.miss.map(load1));toss(g9);g9=build()}PRE.set(id,g9);PRE.get(id).traverse(o=>{const m=o.material?.map;if(m&&!soaking.includes(m))soaking.push(m)})}while(soaking.length){soak(1);await frame1()}}

const WET=new WeakSet();function soak(force){if(!force&&(DIE.length||performance.now()<READY))return;while(soaking.length){const m=soaking.shift();if(WET.has(m))continue;WET.add(m);ren.initTexture(m);if(!force)return}}





const KEEP=[];async function ahead(L,D=[],Q=[]){const gl=ren.getContext(),K=gl.getExtension('KHR_parallel_shader_compile');if(!K)return;const was=new Set(ren.info.programs),g=new T.Group(),sh=new T.Group(),bare=new T.Scene(),pl=quad.geometry,re=m=>{const c=m.clone();c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey;KEEP.push(c);return c};
  for(const o of L)o.traverse(m=>{if(!m.isMesh)return;const c=new T.Mesh(m.geometry,re(m.material));c.receiveShadow=true;g.add(c);if(m.userData.cut)D.push(MT.get(m.userData.cut))});for(const m of D)sh.add(new T.Mesh(pl,re(m)));for(const m of Q)bare.add(new T.Mesh(pl,re(m)));
  const fog=scene.fog;gl.getProgramParameter=()=>0;try{if(L.length){scene.add(g);ren.compile(scene,cam);scene.remove(g)}if(D.length){scene.fog=null;scene.add(sh);ren.compile(scene,cam)}if(Q.length)ren.compile(bare,cam)}finally{delete gl.getProgramParameter;scene.remove(g,sh);scene.fog=fog}
  const P=ren.info.programs.filter(p=>!was.has(p));for(let i=0;i<400&&P.some(p=>!gl.getProgramParameter(p.program,K.COMPLETION_STATUS_KHR));i++)await nap9(16);
  for(const p of P){const u=p.getUniforms(),r=new u.constructor(gl,p.program);u.seq=r.seq;u.map=r.map}await frame1()}
const nap9=ms=>new Promise(r=>setTimeout(r,ms));
async function warm(){await frame1();await ahead([],[new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.BackSide})],[...envOf(1),mix,ease,show]);scene.environment=envOf();await frame1();const L=[B(1,1,1,'white'),B(1,1,1,'wood'),B(1,1,1,'field'),B(1,1,1,'glass'),B(1,1,1,'acryl'),B(1,1,1,'gold'),B(1,1,1,'lamp'),B(1,1,1,'brick'),cut('p1y'),cut('tree'),cut('divi')];if(typeof PROPS!=='undefined')L.push(PROPS.ad());L.push(new T.Mesh(quad.geometry,new T.MeshLambertMaterial({map:PIC.p1y.t,emissive:'#fff',emissiveMap:PIC.p1y.t}))/* 간판과 창문 */);await ahead(L);for(const o9 of L){const g=grp(o9);g.position.y=-40;g.traverse(o=>{o.frustumCulled=false;if(o.userData.cut)o.customDepthMaterial=MT.get(o.userData.cut);if(o.isMesh)o.castShadow=o.receiveShadow=true});scene.add(g);sample(0,.4);scene.remove(g);await frame1()}present();n=0;view=null;await frame1();for(const k in PIC)soaking.push(PIC[k].t)}
function update(a,end){const W=want(a,end),flow=!!(a.show||a.life),sid=a.show?a.show.set+(a.show.set==='home'?a.home:''):'axo'+(a.at===undefined||a.at===''&&!a.axo),first=!parts.ground,soft9=!first&&!still&&!a.now,turn=soft9&&SID!==sid&&!!(a.show||a.axo),ms=performance.now(),t=ms/1000,say=a.show?JSON.stringify(a.show):'',news=say!==SHOW,from={};SID=sid;SHOW=say;
  if(turn){bury();READY=ms+(SWAP+FOLK+.42)*1000;HOLD=ms+140;swapAt=ms+SWAP*1000;dark1=a.night?1:0}else{if(news)READY=ms+450;dark1=a.night?1:0;if(!swapAt)dark=dark1}
  {const g=W.ground[0].replace(/1$/,'');fogFar={pent:68,river:430,mars:150,deep:62,mind:110}[g]||95;scene.fog.color.set({mars:'#e0ab86',deep:'#7fb4c2',mind:'#ded2ea'}[g]||'#d4d8d8')}const sigs={};for(const k in W)sigs[k]=JSON.stringify(W[k][0]);
  for(const k in parts){const p=parts[k],c=p.g.userData.cuts;if(W[k]&&p.sig===sigs[k]&&!(flow&&news&&p.moved))continue;const land=/^(ground|slab)$/.test(k);if(!soft9||!flow&&!turn&&!(c&&W[k])||land&&!turn){drop(k);continue}
    if(land)die(k,ms,1);else if(!turn&&c&&W[k]&&!p.moved){from[k]=c[0].position.clone();drop(k)}else die(k,ms)}
  for(const k in W){const sig=sigs[k];if(parts[k])continue;const id=keyOf(a,k,sig),g=PRE.get(id)||make(a,k,W[k]);PRE.delete(id);const c=g.userData.cuts,folk1=!!c||k[0]==='$',land=/^(ground|slab)$/.test(k),was=from[k],up=flow&&!land,q=parts[k]={g,sig,miss:g.userData.miss,up,fast:!!a.show||/^p\d|^car$/.test(k)||k==='me',y0:folk1?Math.max(0,g.userData.box.min.y||0):0,t0:first||a.now||was?t-9:turn?t+SWAP+(folk1?FOLK:0):flow?t+(folk1?.12:0):t};if(!isFinite(q.y0))q.y0=0;
    if(was&&c){const d=was.sub(c[0].position);if(d.length()>.02)q.glide={x:d.x,z:d.z,t0:t}}if(t<q.t0)land?g.visible=false:g.children.forEach(c=>c.visible=false);root.add(g);delete AN[k]}
  for(const g of PRE.values())toss(g);PRE.clear();if(first||still){MODE=+!!LK?.m;dark=dark1}
  lights();busy=1;if(first){view=null;place(W0,H0);pose(t);draw(true);for(let i=0;i<12;i++)draw(false)}return turn}


function fade(a,aim9,cut){if(still||!parts.ground){update({...a,now:1},'');aim9?.();return snap()}ghost();update({...a,now:1},'');aim9?.();const x=XF.value,sky={...SKY1};bury();swapAt=HOLD=READY=0;dark=dark1;MODE=+!!LK?.m;view=null;pose(performance.now()/1000);place(W0,H0);draw(true);for(let i=0;i<(slow?2:4);i++)draw(false);XF.value=cut?0:x;if(cut)for(const k in sky)BG[k].value=sky[k];else Object.assign(SKY1,sky);if(cut)present();busy=0;was=false}

function shot(w,h,z='home',N=26,g=.14,raw){bury();swapAt=0;dark=dark1;XF.value=0;MODE=0;for(const k in parts)parts[k].glide=0;const lk=LK;LK=null;const k=[yaw,zone,heard,PT,PB],pv=[ink,want1],vis=(p,v)=>{if(parts[p])parts[p].g.visible=v};zone=z;yaw=0;heard=null;ink=want1=raw?0:1;RV.value=raw?-1:1e6;lights();PT=.05;PB=g;vis('wed',z==='f_us');vis('car',z==='f_car'||z==='all');vis('old',z==='f_old'||z==='all');
  for(const p in parts)parts[p].t0=-9;pose(1);ren.setSize(w,h,false);targets(w,h);view=null;place(w,h);n=0;for(let i=0;i<N;i++)sample(i,.4);present();const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(ren.domElement,0,0);
  for(const p of ['wed','car','old'])vis(p,true);[yaw,zone,heard,PT,PB]=k;LK=lk;[ink,want1]=pv;RV.value=2e6;wipe(0);view=null;size(host.clientWidth||w,host.clientHeight||h);draw(true);for(let i=0;i<16;i++)draw(false);return c}


const BESTT={fall:.13,faint:.13,jump:.2,hop:.2,march:.17,shake:.06,tremble:.02,nod:.17,bow:.12,float:.6,swing:.3,run:.3,puff:.26,lift:1.5,stroll:3.2,lid:.2,trek:0,slim:1.6,out:.35,outl:.35,fly:.35,blow:.35,pass:1.05,passl:1.05};
function photo(a,o,{w,h,on,air:sky,top,low,side=[0,1],N=30,cam:cam9,toys:toy9=1}){update({...a,now:1});bury();swapAt=0;AN={};XF.value=0;const sv=[LK,yaw,heard,PT,PB,ink,want1,BG.c0.value,BG.c1.value,BG.mist.value,dark];for(const k in parts){parts[k].t0=-9;parts[k].glide=0;parts[k].lie=0;put3(parts[k],{})}
  for(const [n,k] of o.acts){const p=parts[n]?n:parts['$'+n]?'$'+n:0;if(!p||!ACT[k]||k==='sink'&&o.cast.includes(n))continue;const [f,L]=ACT[k],q=f(BESTT[k]??L);if(q.y&&/^(jump|hop|march)$/.test(k))q.y*=.35;put3(parts[p],q)}
  const hid=o.cast.filter(n=>!on.includes(n)),box=boxes(on),near=k=>{const b=parts[k].g.userData.box;return b.min.x<box.max.x+1.1&&b.max.x>box.min.x-1.1},P=Object.keys(parts).filter(k=>k[0]==='$'&&!parts[k].g.userData.box.isEmpty()&&near(k)&&parts[k].g.userData.box.max.y-parts[k].g.userData.box.min.y<2.2);
  LK={m:SETS[o.set]?.m===0||o.set==='home'?0:1,yaw:.34,pi:.2,on:[...on],gap:.1};{const talk9=o.bubs.map(b=>b.match(/^[a-z]+/)[0]),q=k=>parts[k].g.userData.box,wide=L=>{const b=boxes(L);return b.max.x-b.min.x};for(const k of P.sort((a,b)=>talk9.some(t=>b.startsWith('$'+t))-talk9.some(t=>a.startsWith('$'+t))))if(talk9.some(t=>k.startsWith('$'+t))||wide([...LK.on,k])<(/^\$(sign|bigsign|screen|ad|banner)/.test(k)?3.3:2.35))LK.on.push(k)}Object.assign(LK,cam9);MODE=LK.m;heard=null;yaw=0;ink=want1=1;RV.value=1e6;BG.c0.value=rgb(sky[0]);BG.c1.value=rgb(sky[1]);BG.mist.value=9;dark=0;lights();PT=top;PB=low;pose(1);for(const n of hid)if(parts[n])parts[n].g.visible=false;
  ren.setSize(w,h,false);targets(w,h);view=null;place(w,h);const sh=(side[0]+side[1]-1)/2;if(sh){const r=V(Math.cos(view.Y),0,-Math.sin(view.Y));view.c.addScaledVector(r,-sh*view.D*2*w/h);goal=view;cam.position.addScaledVector(r,-sh*view.D*2*w/h)}
  cam.updateMatrixWorld();proj(0,0);const back9=[];for(const k in parts)for(const q of parts[k].g.userData.plates||[]){const v=V();q.getWorldPosition(v).project(cam);if((1-v.y)/2<top){q.visible=false;back9.push(q)}}/* 큰 글자 뒤에 겹치는 가게 간판은 잠깐 끈다 */
  const toys=toy9&&h>w?toysOf(a,o,box):[];for(const g of toys)scene.add(g);
  n=0;for(let i=0;i<N;i++)sample(i,.4);present();for(const q of back9)q.visible=true;for(const g of toys){scene.remove(g);g.traverse(o=>{if(!o.userData.keep)o.geometry?.dispose()})}const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(ren.domElement,0,0);
  const H={};for(const b of o.bubs){const n=b.match(/^[a-z]+\d*/)[0],q=n==='off'?null:head(n);if(q&&isFinite(q[0]+q[1])&&q[0]>-.02&&q[0]<1.02)H[n]=[q[0]*w,q[1]*h]}const R=r=>[r[0]*w,r[1]*h,r[2]*w,r[3]*h],F=people().filter(p=>!hid.includes(p.n)),out={c,head:n=>H[n],faces:F.map(p=>R(p.f)),bodies:F.map(p=>R(p.b)),who:F.map(p=>p.n),plates:plates().map(R)};
  [LK,yaw,heard,PT,PB,ink,want1,BG.c0.value,BG.c1.value,BG.mist.value,dark]=sv;for(const n of hid)if(parts[n])parts[n].g.visible=true;RV.value=2e6;wipe(0);view=null;size(host.clientWidth||w,host.clientHeight||h);return out}

function thing(name,w,h,{yaw:Y=.5,pi=.2,N=20}={}){const [k,v]=name.split(':'),p0=name.split('=')[0],g=k==='home'?roomOf(v,1):k==='car'?CAR[v]?.():k==='chair'?F.chair('red'):PROPS[p0]?.(name.split('=')[1]);if(!g)return null;
  bury();swapAt=0;XF.value=0;const sv=[LK,yaw,heard,PT,PB,ink,want1,BG.c0.value,BG.c1.value,BG.mist.value,dark,MODE],f=bake(grp(g)),b=new T.Box3().setFromObject(f);for(const c of f.userData.cuts||[])c.visible=false;f.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});
  LK={m:1,yaw:Y,pi,box:[...b.min.toArray(),...b.max.toArray()],gap:.04};MODE=1;heard=null;yaw=0;ink=want1=1;RV.value=1e6;BG.mist.value=9;dark=0;lights();PT=PB=.02;const on=root.visible;root.visible=false;scene.add(f);
  ren.setSize(w,h,false);targets(w,h);view=null;place(w,h);cam.updateMatrixWorld();n=0;for(let i=0;i<N;i++)sample(i,.4);const grab=q=>{BG.c0.value=BG.c1.value=rgb(q);present();const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(ren.domElement,0,0);return [c,x,x.getImageData(0,0,w,h)]};
  const [c,x,K]=grab('#000000'),[,,W]=grab('#ffffff'),d=K.data,e=W.data;for(let i=0;i<d.length;i+=4){let a=255-Math.max(0,(e[i]-d[i]+e[i+1]-d[i+1]+e[i+2]-d[i+2])/3);if(a<10)a=0;if(a>247)a=255;for(let j=0;j<3;j++)d[i+j]=a?Math.min(255,d[i+j]*255/a):0;d[i+3]=a}x.putImageData(K,0,0);
  scene.remove(f);f.traverse(o=>{if(!o.userData.keep)o.geometry?.dispose()});root.visible=on;[LK,yaw,heard,PT,PB,ink,want1,BG.c0.value,BG.c1.value,BG.mist.value,dark,MODE]=sv;RV.value=2e6;wipe(0);view=null;size(host.clientWidth||w,host.clientHeight||h);return c}

function toysOf(a,o,b){const L=[],y=b.min.y,z=b.max.z,put=(g,x,dz,ry,w,h)=>{const q=new T.Box3().setFromObject(g),k=Math.min(w/(q.max.x-q.min.x),h/(q.max.y-q.min.y)),r=grp(at(g,-(q.min.x+q.max.x)/2,-q.min.y,-(q.min.z+q.max.z)/2)),e=grp(at(r,x,Math.max(0,y),z+dz,ry,k)),f=bake(e);for(const c of f.userData.cuts||[])c.visible=false;L.push(f)};
  if(o.set!=='home'&&a.home!=='van')put(grp(roomOf(a.home,1)),b.min.x+(b.max.x-b.min.x>2.6?.5:b.max.x-b.min.x>1.5?.25:-.05),.62,.35,.72,.5);if(a.car!=='bus')put(grp(CAR[a.car]()),b.max.x-b.min.x>1.5?(b.min.x+b.max.x)/2+.25:b.max.x+.12,.7,-.35,.8,.42);return L}
function focus(k){if(LK){LK=null;yaw=yaw9=0;if(still)view=null;busy=1}if(k!==zone){zone=k;yaw=vel=0;busy=1}}

function snap(){bury();swapAt=HOLD=READY=0;XF.value=0;dark=dark1;MODE=+!!LK?.m;const t=performance.now()/1000;for(const k in parts){parts[k].t0=t-9;parts[k].glide=0}for(const n in SKY1){BG[n].value.copy(SKY1[n]);delete SKY1[n]}view=null;pose(t);lights();place(W0,H0);busy=1}
return {thing,one:load1,rest,goal9,rest9,onpic:f=>onpic=f,ongl:f=>ongl=f,lost:()=>lost9,photo,prep,snap,fade,/* 새 무대에 사람까지 다 나올 때까지 남은 시간(밀리초) */until:()=>Math.max(0,READY-performance.now()),eye:()=>view&&[cam.position.x,cam.position.y,cam.position.z,view.D],dying:()=>DIE.length,standing:()=>Object.entries(parts).filter(([k,p])=>/^(set|home)$/.test(k)&&p.g.children.some(g=>g.visible)).map(x=>x[0]),/* 제목 뒤로는 집이 하늘에 녹는다. y: 화면 위에서부터의 몫, 0이면 끔 */mist:y=>{const v=y?1-y:9;if(v!==BG.mist.value){BG.mist.value=v;busy=1}},half:k=>ROOMS[k][0]/2,dye,rect,plates,people,alias:o=>Object.assign(ALIAS,o),ink:k=>INKS[k]?.value||0,box:k=>parts[k]?.g.userData.box,kit:{T,B,C,S,E,M,V,geo,limb,grp,at,rot,raw,cut:(...a)=>cut(...a),who:(...a)=>who(...a),self:(...a)=>self(...a),LAND,RG,bow3,fence,F,CAR,JOB,OLDP,van,tree,pine,mass,wheel,mat,MT,glow,base,row:n=>PIC[n]},tint,pad,act,play,look,air,head,shakeCam:()=>{quake=performance.now();busy=1},has:k=>!!parts[k],load,pic:k=>PIC[k],init,update,focus,shot,spots,watch:f=>heard=f,stats:()=>{const t=performance.now();for(let i=0;i<20;i++)sample(i,.4);const px=new Uint8Array(4),g=ren.getContext();present();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);busy=1;return {ms:(performance.now()-t)/20,tris:ren.info.render.triangles,n}}};
})();

;


const [SETS,PROPS]=(()=>{if(!window.THREE)return [{},{}];const K=Scene3D.kit;K.raw('#dcbf85');const {T,B,C,S,E,M,limb,grp,at,rot,cut,who,F,CAR,JOB,OLDP,tree,pine,geo,MT}=K,PI=Math.PI,N=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const TEAL=['#eaf0e8','#8fbcbc'],MUST=['#f8edca','#e3b95f'],CORAL=['#fbe6d8','#e39f87'],SAGE=['#f0f2dc','#afc08b'],NIGHT=['#56688c','#1a2338'],SAND=['#f8ecd6','#d8b489'],PLUM=['#efe4ea','#b697b2'],SKYB=['#f1f5f4','#8dbfd6'],PAPER=['#f7f4ec','#e3dccb'],GREY=['#e4e6e3','#a4b0b2'];

const sign=(t,w=1.6,h=.5,bg='#f4efe2',fg='#b03a2e')=>{const k='sg'+t+bg+w;if(!MT.has(k)){const c=document.createElement('canvas'),R=Math.min(512,Math.round(220*w));c.width=R;c.height=Math.round(R*h/w);const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,R,c.height);x.fillStyle=fg;const L=t.split('/');const f=c.height/L.length*.72,put=n=>x.font=`700 ${n}px "Pretendard Variable","Apple SD Gothic Neo",sans-serif`;put(40);/* 크기를 줄여 가며 여러 번 재면 멈칫한다. 40px로 한 번만 잰다 */put(Math.max(8,Math.min(f,40*R*.9/Math.max(1,...L.map(s=>x.measureText(s).width)))));x.textAlign='center';x.textBaseline='middle';L.forEach((s,i)=>x.fillText(s,R/2,c.height*(i+.54)/L.length));
  const q=new T.CanvasTexture(c);q.encoding=T.sRGBEncoding;q.anisotropy=8;const m=new T.MeshLambertMaterial({map:q,side:T.DoubleSide,emissive:'#ffffff',emissiveMap:q,emissiveIntensity:.25});m.userData={s:1};MT.set(k,m)}
  const m=new T.Mesh(geo('sgp',()=>new T.PlaneGeometry(1,1)),MT.get(k));m.scale.set(w,h,1);m.position.y=h/2;m.userData={keep:1};return grp(m)};
K.sign=sign;const signAt=(t,x,y,z,w,h,bg,fg)=>at(sign(t,w,h,bg,fg),x,y,z);
const wall=(w,h,c='white',z=-1.2,x=0)=>B(w,h,.12,c,x,0,z),room=(w,h,c='white',z=-1.2)=>grp(wall(w,h,c,z),B(.12,h,2.1,c,-w/2,0,z+1),B(w-.03,.03,3.4,'mine',0,0,z+1.7));
const win=(x,y,z,w=1.1,h=1.1,c='dark')=>grp(B(w,h,.04,c,x,y,z),B(w+.1,.07,.1,'white',x,y-.05,z+.02),B(.05,h,.07,'white',x,y,z+.02));
const lampPost=(x,z)=>grp(C(.05,.035,3,'dark',x,0,z,8),B(.6,.05,.08,'dark',x+.25,2.95,z),S(.13,'lamp',x+.5,2.9,z));
const shopFront=(x,z,w,c,h=2.8)=>grp(B(w,h,1.2,'white',x,0,z),B(w*.8,1.4,.05,'dark',x,.25,z+.62),N(6,i=>rot(B(w/6.4,.04,.7,i%2?'white':c,x-w*.42+i*w/6,1.95,z+.85),.35,0,0)),B(w*.7,.3,.06,c,x,2.3,z+.62));

const D=(r,c,x=0,y=0,z=0,k=[1,1,1])=>{const m=M(geo("sph9",()=>new T.SphereGeometry(1,9,6)),c,x,y,z);m.scale.set(r*k[0],r*k[1],r*k[2]);return m};
const coinG=(r=.5)=>rot(C(r,r,r*.22,'gold',0,r,0,30),PI/2,0,0);
const gold=(n=6)=>grp(N(n,i=>N(n-i,j=>B(.38,.16,.62,'gold',(j-(n-i)/2+.5)*.4,i*.165,0))));
const cloud=(x,y,z,s=1)=>grp([[0,0,1],[.8,-.1,.7],[-.8,-.12,.75],[.3,.35,.7]].map(([a,b,r])=>S(r*s*.62,'white',x+a*s*.8,y+b*s,z,[1.2,.8,.8])));
const car=(c='#8fa3a8',x=0,z=0,s=.62)=>at(grp(B(2.6,.6,1.3,c,0,.3,0),B(1.5,.55,1.15,'dark',-.1,.9,0),B(1.4,.1,1.1,c,-.1,1.42,0),[-.8,.8].flatMap(q=>[-.6,.6].map(k=>rot(C(.3,.3,.16,'black',q,.17,k,14),PI/2,0,0)))),x,0,z,0,s);
const SEA=(w=6.6,d=5.2,c='#6fa3ad')=>()=>grp(B(w,.3,d,K.raw(c),0,-.32,0),B(w+.02,.085,d+.02,'r#b57f45',0,-.4,0),N(9,i=>B(.7,.02,.05,'#d9e8e6',-w*.4+(i*1.9)%(w*.8),-.015,-d*.4+(i*1.37)%(d*.8))));
const phoneG=()=>grp(B(1.05,2.1,.14,'black'),B(.93,1.86,.03,'#cfe3e6',0,.12,.07),B(.7,.2,.02,'white',-.06,1.5,.1),B(.55,.2,.02,'#f2c14e',.12,1.2,.1),B(.7,.2,.02,'white',-.06,.9,.1));
const board9=(x,z)=>grp(B(1,.06,.8,'wood',x,.62,z),[-.4,.4].map(q=>B(.07,.62,.6,'wood',x+q,0,z)),N(9,i=>C(.06,.06,.05,i%2?'#a83a2a':'#3f7f6a',x-.3+(i%3)*.3,.68,z-.25+(i/3|0)*.24,8)));
const lettuce=(s=1)=>at(grp(N(14,i=>{const m=S(.42,i%2?'#7f9d5a':'#9db56f',Math.cos(i*2.4)*.28,.35+i*.07,Math.sin(i*2.4)*.26,[1,1.1,.45]);m.rotation.set(-.5,i*2.4,0);return m}),S(.3,'#c4d29a',0,1.15,0)),0,0,0,0,s);
const chair=c=>F.chair(c);

const litWall=(w,h,s)=>{const k='lw'+s+w+h;if(!MT.has(k)){const c=document.createElement('canvas');c.width=Math.round(w*64);c.height=Math.round(h*64);const x=c.getContext('2d');let q=s*7919+13;const r=()=>(q=(q*1103515245+12345)&2147483647)/2147483647;x.fillStyle=['#2b3854','#33415f','#26324c','#3a4560'][s%4];x.fillRect(0,0,c.width,c.height);for(let y=22;y<c.height-24;y+=44)for(let i=12;i<c.width-24;i+=36){const on=r()<.52;x.fillStyle=on?['#ffd98a','#ffe9b8','#f7b765','#cfe3e6'][r()*3.3|0]:'#18223a';x.fillRect(i,y,22,26);if(on&&r()<.3){x.fillStyle='#8a5a3a';x.beginPath();x.arc(i+11,y+13,4,0,7);x.fill();x.fillRect(i+5,y+17,12,9)}x.fillStyle='#1a233866';x.fillRect(i+10,y,2,26)}
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const m=new T.MeshLambertMaterial({map:t,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.75});m.userData={s:1};MT.set(k,m)}const m=new T.Mesh(geo('sgp',()=>new T.PlaneGeometry(1,1)),MT.get(k));m.scale.set(w,h,1);m.position.y=h/2;m.userData={keep:1};return grp(m)};
const town=L=>grp(L.map(([x,z,w,h,s])=>grp(B(w-.3,h,1.1,'#2a3550',x,-3.2,z),B(w+.08,.08,1.48,'#34425f',x,h-3.22,z),at(litWall(w,h,s),x,-3.2,z+.7),at(rot(litWall(1.4,h,s+3),0,PI/2,0),x+w/2,-3.2,z),s%2?B(w*.3,.35,.5,'#38455f',x+w*.2,h-3.2,z):C(.02,.02,.8,'dark',x-w*.25,h-3.2,z,5))));
const SE={
peak:{w:4.8,h:3.2,c:['#f3c391','#5b6f92'],f:'#8d8f7c',b:()=>grp([[-2.6,-2.6,1.5],[-.6,-3.1,1.1],[1.4,-2.9,1.3],[3,-2.4,1.6]].map(([x,z,r])=>S(r,'#7d8b93',x,-.35,z,[1.25,.9,.6])),[[-1.9,-.9],[2,-1.1]].map(([x,z])=>S(.45,'#a7a59a',x,.05,z,[1.2,.7,1])),pine(-2.3,-1.4,2.6),N(6,i=>C(.03,.03,.7,'wood',-2.3+i*.92,0,-1.35,6)),B(4.7,.04,.04,'wood',0,.55,-1.35))},
snow:{w:4.6,h:3,c:['#eef3f5','#9fb9c9'],f:'#eef1f2',b:()=>grp(shopFront(-1.3,-1.7,2.1,'#a83a2a'),B(2.3,.14,1.5,'white',-1.3,2.82,-1.6),pine(1.9,-1.4,3),lampPost(.5,-1.5),N(7,i=>S(.28,'white',-2.2+i*.74,.02,-1+(i%3)*.25,[1.5,.45,1])))},
office:{w:4.6,h:2.8,c:MUST,b:()=>grp(room(4.8,2.7),[-1.4,.1,1.6].map(x=>win(x,1.1,-1.12,1.1,1.1,'#8fb7c4')),[-1.5,1.5].map(x=>at(F.desk(),x,0,-.5,0,1)),B(.6,1.3,.5,'grey',0,0,-.85),at(F.plant(),2.1,0,-.8))},
officeN:{w:4.6,h:2.8,c:NIGHT,n:1,b:()=>grp(room(4.8,2.7,'grey'),[-1.4,.1,1.6].map(x=>win(x,1.1,-1.12,1.1,1.1,'#31486b')),[-1.5,1.5].map(x=>at(F.desk(),x,0,-.5,0,1)),K.glow(-1.5,1.2,.2,1.6,4),N(6,i=>B(.35,.05,.26,'white',1.2+(i%2)*.03,.77+i*.05,-.35)))},
roof:{w:4.6,h:2.2,c:NIGHT,n:1,f:'#8d8f93',b:()=>grp([-2.4,2.4].map(x=>B(.1,.42,3.4,'conc',x,0,0)),B(4.8,.42,.1,'conc',0,0,-1.7),/* 난간 */N(13,i=>B(.04,.5,.04,'dark',-2.4+i*.4,.42,-1.7)),B(4.86,.06,.07,'dark',0,.92,-1.7),[-2.4,2.4].map(x=>grp(N(8,i=>B(.04,.5,.04,'dark',x,.42,-1.3+i*.4)),B(.07,.06,3.4,'dark',x,.92,0))),/* 전봇대와 전깃줄 */C(.06,.05,4.4,'dark',2.95,-1.2,-2.3,8),B(1,.06,.07,'dark',2.95,2.75,-2.3),B(.7,.06,.07,'dark',2.95,2.45,-2.3),N(4,j=>N(12,i=>{const f=t=>2.9-j*.16-Math.sin(t*PI)*(.34+j*.05),a=i/12,b=(i+1)/12;return limb([2.95-a*7.4,f(a),-2.3-a*.9],[2.95-b*7.4,f(b),-2.3-b*.9],.014,.014,'dark',4)})),town([[-3.6,-4.4,1.9,2.35,1],[-1.6,-5,1.7,3.25,2],[.3,-4.6,1.8,2.05,3],[2.2,-5.2,1.9,3.65,4],[4.2,-4.5,1.8,2.55,5],[-5.6,-5.6,2,3.85,6],[6.3,-5.6,2,3.35,7],[-2.8,-7.4,2,5.0,8],[.9,-7.6,2.1,4.6,9],[4,-7.6,2,5.4,10]]),C(.36,.36,.62,'#4f7f94',-1.9,.5,-1.2),C(.38,.38,.05,'#3f6a7d',-1.9,1.12,-1.2),[-2.15,-1.65].map(x=>B(.06,.5,.06,'dark',x,0,-1.05)),at(F.chair('red'),1.6,0,-.4,-.3),K.glow(1,2.6,1.4,1.4,6))},
street:{w:4.6,h:3,c:TEAL,f:'#b9b4a4',b:()=>grp(shopFront(-1.4,-1.6,1.9,'#4f7a74'),shopFront(.7,-1.6,1.9,'#c98a3a',3.4),B(5.6,.02,1.2,'dark',0,-.005,1.75),N(5,i=>B(.5,.025,.09,'white',-2.2+i*1.1,0,1.75)),lampPost(2.2,-.3))},
cross:{w:4.8,h:2.6,c:SKYB,f:'#77797a',o:[0,.4,0],b:()=>grp(N(7,i=>B(.42,.03,3.6,'white',-2.4+i*.8,0,.3)),lampPost(-2.6,-1.6),[1.9].map(x=>grp(C(.05,.05,2.3,'dark',x,0,-1.7,8),B(.28,.7,.2,'dark',x,2.2,-1.7),S(.1,'red',x,2.72,-1.6),S(.1,'#6fae7a',x,2.4,-1.6))),car('#c98a3a',-1.5,-1.2),car('#8a4434',.6,-1.2))},
bank:{w:4.6,h:2.8,c:SAGE,b:()=>grp(room(4.8,2.7),B(3.4,1.05,.55,'wood',-.3,0,-.4),B(3.5,.06,.7,'white',-.3,1.05,-.4),rot(C(.75,.75,.2,'grey',1.6,1.1,-1.05,30),PI/2,0,0),rot(C(.2,.2,.3,'gold',1.6,1.35,-1.02,20),PI/2,0,0),signAt('은행',-.9,1.95,-1.1,1.5,.5,'#2f5d50','#f4efe2'),at(gold(3),-1.2,1.1,-.4,0,.6))},
gu:{w:4.6,h:2.8,c:SAGE,b:()=>grp(room(4.8,2.7),B(3.4,1.05,.55,'wood',-.3,0,-.4),B(3.5,.06,.7,'white',-.3,1.05,-.4),rot(C(.75,.75,.2,'grey',1.6,1.1,-1.05,30),PI/2,0,0),rot(C(.2,.2,.3,'gold',1.6,1.35,-1.02,20),PI/2,0,0),signAt('구청',-.9,1.95,-1.1,1.5,.5,'#2f5d50','#f4efe2'))},
ward:{w:4.6,h:2.6,c:TEAL,b:()=>grp(room(4.8,2.5),at(F.bed('#dfe8e6',1.1),-1.1,0,-.2,PI/2),B(.6,.18,.05,'red',1.4,1.75,-1.12),B(.18,.6,.05,'red',1.4,1.54,-1.12),C(.02,.02,1.9,'grey',.4,0,-.7,6),B(.2,.3,.08,'#bfd3da',.4,1.75,-.7),B(.5,.8,.4,'white',2,0,-.7))},
club:{w:4.6,h:3,c:PLUM,n:1,o:[0,.6,.35],b:()=>grp(B(4.6,.35,2.6,'walnut',0,0,.2),N(16,i=>C(.16,.16,2.6,i%2?'#a83a2a':'#8f2f24',-2.25+i*.3,.35,-1,8)),B(4.9,.3,.2,'#7a2a20',0,2.8,-.95),[-1.7,1.7].map(x=>grp(B(.55,1.1,.45,'black',x,.35,-.5),rot(C(.17,.17,.06,'grey',x,.75,-.27,16),PI/2,0,0),rot(C(.2,.2,.06,'grey',x,1.15,-.27,16),PI/2,0,0))),K.glow(0,2.7,1.2,2.2,6))},
classr:{w:4.6,h:2.8,c:MUST,b:()=>grp(room(4.8,2.7),B(3.2,1.3,.05,'#3d5c4c',-.2,1,-1.12),B(3.3,.06,.12,'wood',-.2,.95,-1.08),[-1.5,1.4].map(x=>grp(at(F.table(.8,.5),x,0,-.3,0,.8),at(chair(),x,0,-.75,0,.8))))},
lift:{w:2.4,h:2.6,m:0,c:GREY,o:[0,.5,0],b:()=>grp(B(2.5,.1,2,'dark',0,-.1,.2),B(2.5,2.6,.08,'grey',0,0,-.85),B(.08,2.6,2,'grey',-1.25,0,.1),B(.08,2.6,2,'grey',1.25,0,.1),B(2.5,.1,2,'white',0,2.6,.1),B(2.3,.05,.06,'brass',0,1,-.78),B(.22,.7,.03,'brass',1.18,1,.5),N(3,i=>C(.12,.12,.04,'lamp',-.7+i*.7,2.55,.1,16)),K.glow(0,2.3,.8,.7,4))},
plane:{w:4.6,h:2.5,m:0,c:SKYB,o:[0,.95,0],b:()=>grp(B(5,.12,2.4,'#6f7f92',0,-.12,.2),B(5,2.4,.1,'white',0,0,-.9),N(5,i=>B(.36,.5,.04,'#a9d0e0',-2+i,1.15,-.83)),B(5,.35,.7,'grey',0,2.05,-.55),N(5,i=>grp(B(.62,.95,.16,'#46566b',-2+i,.25,-.35),B(.62,.16,.6,'#46566b',-2+i,.35,-.1),B(.36,.18,.1,'white',-2+i,1.05,-.27))))},
air:{w:5,h:3,c:SKYB,g:()=>grp(),o:[0,1.6,1.3],b:()=>grp(at(CAR.jet(),0,1.3,0,.25,.62),cloud(-2.2,.2,1,.9),cloud(2.2,.5,.6,1.1),cloud(0,-.3,1.7,1.2),cloud(-1.4,3,-1.4,.8))},
sea:{w:5.2,h:4.2,c:SKYB,g:SEA(),o:[-.2,1.1,.52],b:()=>at(CAR.yacht(),0,-.1,0,0,.85)},
isle:{w:4.4,h:3.2,c:SKYB,g:SEA(6,5.4),o:[0,.9,.24],b:()=>grp(S(1,'r#dcbf85',0,-.25,.3,[2.5,.5,1.9]),at(cut('divi',2.8),1.1,.1,-.5),B(.5,.35,.35,'#8f6a3c',-1.5,.15,.2),B(.52,.1,.37,'brass',-1.5,.45,.2))},
ice:{w:5,h:3,c:['#eef4f5','#a9cbd8'],f:'ice',o:[.6,1.3,.02],b:()=>grp([[-2,-1,1.4],[1.8,-1.3,1.9],[.2,-1.6,1]].map(([x,z,s])=>rot(B(1.2*s,1.1*s,.9*s,'ice',x,0,z),0,x,0)),at(OLDP.cruise(),-1.9,0,-.7,.3,.62))},
dinner:{w:4.4,h:2.6,m:0,c:CORAL,b:()=>grp(room(4.6,2.5,'white',-1.6),win(-1.2,1,-1.52,1.2,1),at(F.table(3.2,.8),0,0,-.45,0,.95),[-1.2,-.4,.4,1.2].map(x=>grp(C(.17,.13,.05,'white',x,.72,-.4,18),S(.1,['#c9873a','#7f9d5a','#b8493a','#e0c078'][(x*2.5+3)|0],x,.78,-.4,[1,.6,1]))),C(.02,.02,.6,'dark',0,2,-.4,6),C(.32,.14,.24,'lamp',0,1.8,-.4),K.glow(0,1.6,.3,.9,4))},
court:{w:5,h:2.6,c:SAND,b:()=>grp(room(5.2,2.5),B(4.4,.75,.8,'walnut',0,0,-.35),B(4.6,.06,.95,'walnut',0,.75,-.35),N(6,i=>grp(B(.3,.02,.22,'white',-1.9+i*.76,.82,-.25),B(.42,1.15,.08,'dark',-1.9+i*.76,.1,-.95))),B(1.1,.75,.04,'brass',0,1.45,-1.12),B(1,.65,.05,'#8a4434',0,1.5,-1.11))},
studio:{w:4.4,h:3,c:PAPER,f:'#e9e4d8',b:()=>grp(B(3.8,2.9,.05,'white',0,0,-1.1),B(3.8,.03,3.3,'white',0,0,.5),[-2,2].map(x=>grp(limb([x,0,1.2],[x,2.2,1],.03,.03,'dark',6),at(rot(C(.55,.05,.3,'white',0,0,0,8),1.1,0,x>0?.5:-.5),x*.93,2.25,1.1))),K.glow(-1.6,2.4,1.6,.8,5))},
bath:{w:3.6,h:2.8,c:TEAL,f:'#cfd9d8',b:()=>grp(B(3.8,2.7,.12,'#a9c4c4',0,0,-1.2),N(4,i=>B(3.8,.02,.13,'white',0,.5+i*.55,-1.19)),N(6,i=>B(.02,2.7,.13,'white',-1.6+i*.64,0,-1.19)),at(grp(C(.34,.42,.5,'white',0,0,0,26),C(.5,.62,.3,'white',0,.5,.05,30),C(.45,.45,.04,'#8fbccb',0,.76,.05,26),B(1.1,1,.4,'white',0,.55,-.6),rot(B(.95,1,.08,'white',0,.85,-.32),-.12,0,0)),.95,0,-.35))},
camp:{w:4.8,h:2.6,c:SAGE,f:'#8aa35c',b:()=>grp([[-1.6,-.6,'#c9743a'],[.2,-1.1,'#4f7a74'],[1.8,-.6,'#c9743a']].map(([x,z,c],i)=>at(E('tent',[[-.85,0],[.85,0],[0,1.3]],1.3,c),x,0,z,.25*(i-1))),limb([-.2,.05,.2],[.3,.12,.3],.05,.05,'walnut'),limb([.25,.05,.1],[-.15,.12,.4],.05,.05,'walnut'),S(.14,'#e08a3a',.05,.25,.25,[1,1.7,1]),tree(-2.5,-1.4,3.6),pine(2.5,-1.5,3.6))},
bus:{w:4.8,h:2.7,c:MUST,f:'#b9b4a4',b:()=>grp(B(4.4,1.75,1.3,'#4f7a74',0,.35,-.8),B(4.4,.12,1.3,'white',0,2.1,-.8),N(5,i=>B(.66,.7,.04,i%2?'#a9c9d0':'#c4dade',-1.7+i*.8,1.15,-.13)),B(4.42,.12,1.32,'#e9d9a8',0,.85,-.8),[-1.4,1.4].map(x=>rot(C(.36,.36,.2,'black',x,.26,-.15,20),PI/2,0,0)),C(.04,.04,2.2,'dark',2.35,0,.3,8),B(.5,.5,.05,'#e3b95f',2.35,2.1,.3))},
hill:{w:5,h:3.4,c:CORAL,f:'#8aa35c',o:[1.1,1.5,.02],b:()=>grp(E('ramp',[[-2.7,0],[2.7,0],[2.7,1.9]],1.7,'#8f8d86',0,0,-.6),N(4,i=>B(.4,.02,.08,'white',-1.9+i*1.2,.33+i*.42,-.6)),at(rot(grp(car('#c9a94a',0,0,.62)),0,0,.34),1.1,1.36,-.6),N(4,i=>at(rot(grp(car(['#8a4434','#46566b','#e6e6e2','#6d7a5f'][i],0,0,.42)),0,0,.34),.05-i*.75,.97-i*.265,-.6)))},
garden:{w:4.6,h:2.6,c:SAGE,f:'#8aa35c',b:()=>grp([-.9,0].map((z,r)=>[B(4.2,.2,.55,'#7a5a3f',0,0,z),N(8,i=>S(.16,i%2?'#7f9d5a':'#9db56f',-1.8+i*.52,.27,z,[1,.8,1]))]),N(9,i=>B(.08,.7,.06,'white',-2.2+i*.55,0,-1.5)),B(4.6,.07,.05,'white',0,.45,-1.48),tree(2.3,-1.4,3.4))},
wed:{w:4.8,h:3,c:CORAL,f:'#9db077',b:()=>grp([-1,1].map(s=>B(.08,2.5,.08,'white',s*1.35,0,-.3)),B(2.8,.08,.08,'white',0,2.5,-.3),N(70,i=>{const t=i/70;return S(.1+(i*7%5)*.02,['#f4ebdd','#d58878','#8fa36a','#f6e3b0'][i%4],t<.3?-1.35+Math.sin(i)*.08:t<.7?-1.35+(t-.3)*6.75:1.35+Math.sin(i)*.08,t<.3?.4+t*7.2:t<.7?2.55+Math.sin(i*2)*.07:2.55-(t-.7)*7.2,-.26+Math.cos(i*3)*.08)}),B(1.5,.03,3.2,K.raw('#b23a2d'),0,0,.6),[-1,1].flatMap(s=>N(4,i=>at(chair('white'),s*(1.7+(i%2)*.55),0,.4+(i/2|0)*.7,PI))),[-.1,.1].map(x=>0))},

hotel:{w:6,h:4.6,d:6.4,c:['#f7ead2','#c9a272'],f:'#9a5a4a',k:1,cam:{yaw:.14,pi:.17,gap:.1,box:[-1.95,0,-1,1.95,4.1,1.4]},b:()=>grp(
  grp(B(7.4,4.5,.12,'#f3e3c3',0,0,-2.9),[-3.1,-1.85,1.85,3.1].map(x=>grp(B(.26,4.3,.16,'gold',x,0,-2.8),B(.4,.2,.24,'gold',x,4.1,-2.8))),[-2.48,2.48].map(x=>grp(B(.95,3.1,.05,'#fff6dc',x,.6,-2.8),[-1,1].map(s=>B(.3,3.5,.12,'#a8493c',x+s*.42,.35,-2.74)),B(1.25,.35,.16,'#a8493c',x,3.7,-2.72))),B(7.4,.18,1.5,'white',0,4.5,-2.2),B(7.4,.1,.12,'gold',0,4.44,-1.42),
   B(3.1,3.3,.1,'#f6efe2',0,.1,-2.76),N(64,i=>{const t=i/63,a=PI*t;return D(.17+(i*7%5)*.025,['#f7f1e6','#e7b3a6','#f7f1e6','#d58878','#9db07f'][i%5],Math.cos(a)*1.45+Math.sin(i*5)*.09,.55+Math.sin(a)*2.75+Math.cos(i*3)*.08,-2.62+(i%3)*.07)})),
  grp(B(1.5,.03,5.6,'#fffaf0',0,.0,.1),[-1,1].flatMap(s=>[-1.7,-.35].map(z=>grp(C(.13,.08,1.05,'gold',s*1.02,0,z,14),N(9,i=>D(.15,['#f7f1e6','#e7b3a6','#d58878','#f7f1e6','#9db07f'][i%5],s*1.02+Math.cos(i*2.4)*.17,1.16+(i%3)*.12,z+Math.sin(i*2.4)*.17))))),
   [[-2.35,-1.2],[2.35,-1.2],[-2.2,.95],[2.2,.95]].map(([x,z])=>grp(C(.78,.7,.72,'white',x,0,z,30),C(.72,.72,.03,'#fffaf0',x,.72,z,30),N(5,i=>C(.12,.12,.02,'gold',x+Math.cos(i*1.257)*.48,.75,z+Math.sin(i*1.257)*.48,14)),C(.05,.05,.34,'gold',x,.75,z,8),N(6,i=>D(.11,['#e7b3a6','#f7f1e6','#d58878'][i%3],x+Math.cos(i)*.12,1.14+(i%2)*.09,z+Math.sin(i)*.12)),N(5,i=>{const a=i*1.257+.6;return at(chair('white'),x+Math.cos(a)*1.0,0,z+Math.sin(a)*1.0,PI/2-a+PI,.86)})))),

  grp([[0,3.05,-.75,1],[-2.45,3.35,-1.7,.55],[2.45,3.35,-1.7,.55]].map(([x,y,z,s])=>at(grp(C(.025,.025,.62,'gold',0,.75,0,6),[[.95,0,14],[.62,.36,10],[.3,.68,6]].map(([r,h,n])=>grp(rot(M(geo('chr'+r,()=>new T.TorusGeometry(r,.035,5,28)),'gold',0,h,0),PI/2,0,0),N(n,i=>{const a=i/n*2*PI;return grp(C(.035,.035,.13,'white',Math.cos(a)*r,h,Math.sin(a)*r,8),D(.075,'lamp',Math.cos(a)*r,h+.19,Math.sin(a)*r,[1,1.35,1]))}),N(n,i=>{const a=(i+.5)/n*2*PI;return C(.004,.045,.24,'acryl',Math.cos(a)*r,h-.27,Math.sin(a)*r,6)}))),S(.13,'gold',0,-.2,0),C(.004,.09,.3,'acryl',0,-.55,0,8)),x,y,z,0,s)),K.glow(0,2.7,-.2,1.5,6)))},

castle:{w:7.6,h:7,d:10.5,c:['#e4efec','#7fb2cf'],f:'#8aa35c',k:1,cam:{yaw:.08,pi:.13,gap:.1,box:[-2.7,0,-2,2.7,6.5,1.5]},b:a=>grp(
  grp(B(4.4,2.7,1.5,'#e8dcc2',0,0,-4.1),B(4.6,.14,1.7,'white',0,2.7,-4.1),E('csr',[[-2.25,0],[2.25,0],[1.7,.95],[-1.7,.95]],1.5,'#5a6675',0,2.84,-4.1),N(5,i=>B(.3,.62,.06,'black',-1.7+i*.85,1.72,-3.34)),[-1.7,-.95,.95,1.7].map(x=>B(.32,.75,.06,'black',x,.5,-3.34)),
   B(1.15,1.5,.3,'white',0,0,-3.3),B(.8,1.1,.34,'walnut',0,0,-3.28),rot(C(.4,.4,.34,'walnut',0,.93,-3.28,24),PI/2,0,0),E('csp',[[-.75,0],[.75,0],[0,.5]],.36,'white',0,1.5,-3.3),
   [[-2.45,-3.6,.62,3.7,1.7],[2.45,-3.6,.62,3.7,1.7],[-1.05,-4.7,.46,5.1,1.75],[1.05,-4.7,.46,5.1,1.75],[0,-4.9,.6,5.9,2.1]].map(([x,z,r,h,t])=>grp(C(r,r,h,'#efe5cf',x,0,z,24),C(r*1.18,r*1.18,.16,'white',x,h-.1,z,24),C(r*1.3,.02,t,'#5a6675',x,h+.06,z,24),[.36,.62,.84].map(q=>B(.2,.42,.05,'black',x,h*q,z+r)),S(.07,'gold',x,h+t+.08,z),C(.02,.02,.5,'gold',x,h+t,z,5),B(.42,.22,.02,'#b5402f',x+.22,h+t+.27,z))),
   B(1.7,.03,6.4,'#efe4cb',0,-.005,.2),[-1,1].flatMap(s=>[-2.5,-1.55].map(z=>grp(C(.28,.02,1.25,'#5f8049',s*1.2,.2,z,14),C(.2,.17,.24,'white',s*1.2,0,z,14))))),

  grp(N(3,i=>at(grp(CAR.limo(),[-.66,.66].map(z=>B(.06,.17,.42,'lamp',2.79,.56,z)),B(.06,.17,.6,'white',2.79,.36,0),rot(B(.05,.7,1.45,'#a9c3cf',1.04,.93,0),0,0,.955),[-.93,.93].map(z=>B(1.7,.27,.03,'#a9c3cf',-.35,1.08,z))),-2.75+i*.05,0,1.5-i*1.75,-PI/2+.62,.54)),
   at(grp(S(.62,'#2f4f63',0,0,0,[1.35,.95,.9]),S(.5,'black',.42,.06,0,[1,.8,.86]),limb([-.6,.12,0],[-2.05,.34,0],.17,.06,'#2f4f63',10),E('hct',[[-.2,0],[.14,0],[-.08,.52],[-.3,.52]],.06,'#b5402f',-2.0,.34,0),B(1.2,.09,1.12,'#f1e6c8',0,-.16,0),C(.05,.05,.32,'dark',0,.55,0,8),B(3.5,.035,.15,'dark',0,.86,0),B(.15,.035,3.5,'dark',0,.86,0),[-1,1].map(s=>grp(limb([-.62,-.82,s*.42],[.75,-.82,s*.42],.035,.035,'dark',6),[-.35,.35].map(x=>limb([x,-.4,s*.3],[x,-.82,s*.42],.025,.025,'dark',5))))),-1.75,4.55,-1.7,-.25,.82)),

  grp(N(6,i=>{const x=1.75+(i%3)*.82,y=i>2?1.55:0,z=-1.35-(i>2?.35:0);return grp([-1,1].map(s=>limb([x+s*.26,0,z+.05],[x+s*.05,y+1.1,z-.05],.022,.022,'walnut',5)),rot(C(.4,.4,.1,'#5f8049',x,y+1.02,z,22),PI/2,0,0),N(9,k=>D(.115,[['#d58878','#f7f1e6'],['#e3b95f','#f7f1e6'],['#c9576a','#f3cfc4']][i%3][k%2],x+Math.cos(k*.7)*.29,y+1.02+Math.sin(k*.7)*.29,z+.08,[1,1,.6])),S(.17,'#f7f1e6',x,y+1.02,z+.08,[1,1,.6]),[-1,1].map(s=>B(.1,.72,.02,'#fffaf0',x+s*.1,y+.12,z+.12)))}),
   at(grp(C(.78,.78,.12,'gold',0,0,0,30),N(8,i=>{const r=.68-i*.075,y=.12+i*.36;return grp(C(r,r,.33,i%2?'#f9efe4':'white',0,y,0,30),C(r+.025,r+.025,.05,'gold',0,y+.31,0,30),N(7,k=>D(.055,k%2?'#d58878':'#f7f1e6',Math.cos(k*.9+i)*(r+.02),y+.05,Math.sin(k*.9+i)*(r+.02))))}),S(.14,'#c9576a',0,3.16,0)),1.5,0,.15),

   [[-1.35,-.35],[-.72,-2.2]].map(([x,z],i)=>at(cut([1,2,5].includes((a?.me|0)%8)?'p1y':'p3y',0,!!i),x,0,z))))},
truck:{w:4.8,h:2.8,c:MUST,f:'#b9b4a4',b:()=>grp(B(2.9,1.9,1.5,'white',-.7,.45,-.9),B(1.2,1.4,1.5,'#4f7a74',1.4,.4,-.9),B(.7,.55,1.52,'dark',1.5,1.1,-.9),[-1.5,.1,1.5].map(x=>rot(C(.33,.33,.2,'black',x,.22,-.15,20),PI/2,0,0)),signAt('이사',-.7,1.05,-.13,1.5,.6,'#f4efe2','#3d6a62'),at(F.boxes(),-1.9,0,.3,.2,.9))},
server:{w:4.4,h:2.8,m:0,c:NIGHT,n:1,b:()=>grp(B(4.6,.12,3,'dark',0,-.12,.2),B(4.6,2.8,.1,'dark',0,0,-1.2),N(5,i=>grp(B(.7,2.3,.6,'black',-1.8+i*.9,0,-.8),N(8,j=>B(.5,.05,.02,(i*j)%3?'#7fc4a6':'#e0a04a',-1.8+i*.9,.3+j*.25,-.49)))),K.glow(0,2,.8,1.6,5))},
shop:{w:4.6,h:3,c:SAND,f:'#b9b4a4',b:()=>grp(shopFront(0,-1.2,4,'#a83a2a',3),at(F.table(1.3,.6),1.5,0,0,0,.9),N(5,i=>S(.12,'#d09a55',1.1+i*.2,.75,0,[1.3,.8,1])))},
mart:{w:4.6,h:2.8,c:MUST,b:()=>grp(room(4.8,2.6),at(JOB.alba(),1,0,-.2,0,.95),at(F.shelf(1.5,1.8),-1.4,0,-.9),B(4.84,.34,.1,'#3f7f6a',0,2.35,-1.1),B(4.87,.08,.12,'#e3b95f',0,2.27,-1.1))},
atelier:{w:4.6,h:2.8,c:SAND,b:()=>grp(room(4.8,2.7),win(-1.5,1,-1.12,1.2,1.2,'#a9c9d0'),at(JOB.paint(),1.2,0,-.3,-.15,.95),[[-.35,1.55,.7,.5,'#8fb0b8'],[.45,1.75,.5,.6,'#c98a3a']].map(([x,y,w,h,c])=>grp(B(w,h,.05,'walnut',x,y,-1.12),B(w-.1,h-.1,.03,c,x,y+.05,-1.08))),at(rot(B(.8,1,.05,'white'),-.2,0,0),-1.7,0,-.75))},
comic:{w:4.6,h:2.8,c:MUST,b:()=>grp(room(4.8,2.7),win(-1.4,1.05,-1.12,1.2,1.1,'#8fb7c4'),at(JOB.toon(),.9,0,-.15,0,1),at(F.shelf(1.1,1.8),-1.5,0,-.85))},
orbit:{w:4.6,h:2.8,c:['#dfe6ec','#7f94ad'],b:()=>grp(B(4.8,2.7,.12,'white',0,0,-1.2),B(4.77,.03,3.4,'grey',0,0,.5),rot(C(.98,.98,.08,'grey',0,1.5,-1.13,40),PI/2,0,0),rot(C(.86,.86,.08,'#1f2b40',0,1.5,-1.11,40),PI/2,0,0),rot(C(.62,.62,.03,'#4f86a8',.12,1.36,-1.05,40),PI/2,0,0),[[-.12,1.55,.2],[.28,1.3,.24],[.02,1.12,.14]].map(([x,y,r])=>rot(C(r,r,.02,'#8fa36a',x,y,-1.03,18),PI/2,0,0)),[-1.75,1.75].map(x=>grp(B(.8,1.9,.25,'grey',x,.35,-1),N(5,i=>B(.62,.24,.04,['white','#8fb7c4','white','#e3b95f','white'][i],x,.48+i*.34,-.86)))),B(4.84,.1,.12,'#c8762f',0,2.45,-1.1))},
tv:{w:4.6,h:2.8,c:PLUM,b:()=>grp(room(4.8,2.7,'#8fa3a8'),at(F.sofa('#c98a3a'),-.2,0,-.5),at(JOB.tuber(),1.9,0,.3,-.7),[-1.6,1.7].map(x=>grp(C(.03,.03,2.4,'dark',x,0,-.8,6),B(.4,.3,.3,'dark',x,2.3,-.7),B(.32,.22,.04,'lamp',x,2.34,-.54))))},
news:{w:4.4,h:2.8,m:0,c:['#dbe3e6','#5f7f92'],b:()=>grp(B(4.6,.12,3,'dark',0,-.12,.1),B(4.6,2.7,.1,'#3f5f78',0,0,-1.2),N(3,i=>B(1.2,.8,.05,'#8fb7c4',-1.5+i*1.5,1.4,-1.12)),B(2.4,.85,.6,'white',0,0,-.25),B(2.5,.08,.7,'red',0,.85,-.25),signAt('뉴스',-1.6,.25,.3,.8,.35,'#a83a2a','#fff'))},
park:{w:4.6,h:3,c:SAGE,f:'#8aa35c',b:()=>grp(tree(-1.9,-1,4.2),tree(2,-1.3,3.6,0,2),board9(0,.15),B(1.3,.4,.4,'wood',-1.7,0,.1),B(1.3,.06,.44,'walnut',-1.7,.4,.1))},
kiosk:{w:4.8,h:2.8,c:CORAL,b:()=>grp(room(5,2.7),B(5,.5,.1,'#a83a2a',0,2.1,-1.1),N(4,i=>B(.9,.5,.04,['#e3b95f','#f4ebdd','#c98a3a','#f4ebdd'][i],-1.8+i*1.2,1.5,-1.1)),B(1,2.1,.35,'white',-1.9,0,-.2),B(.82,1.4,.04,'#cfe3e6',-1.9,.55,0),N(6,i=>B(.32,.3,.02,['#c98a3a','#a83a2a','#e3b95f'][i%3],-2.08+(i%2)*.36,.62+(i/2|0)*.42,.03)))},
vault:{w:4.6,h:2.7,c:['#fbf0cc','#d9a93f'],f:'#a98764',b:()=>grp(at(gold(7),-.9,0,-.8),at(gold(5),1.4,0,-.6),N(34,i=>rot(C(.14,.14,.04,'gold',-2.2+(i*1.93%4.4),.01+(i%3)*.03,-.1+(i*.77%1.9),12),0,0,(i%5-2)*.12)))},
hall:{w:4.6,h:2.5,m:0,c:SAND,b:()=>grp(room(4.8,2.4,'white',-1.4),win(1.3,1,-1.32,1.2,.9),B(1.5,.3,.9,'walnut',-.9,0,-.5),N(10,i=>B(.12,.02,.18,i%2?'#a83a2a':'#f4ebdd',-1.4+(i%5)*.24,.31,-.7+(i/5|0)*.3)),B(1,.7,.5,'dark',1.6,0,-.9),B(.9,.55,.04,'#8fb7c4',1.6,.75,-.8),signAt('경로당',-.9,1.6,-1.32,1.3,.45,'#7a5a3f','#f4ebdd'))},
lab:{w:4.6,h:2.8,c:['#e6f0ee','#8fb5b0'],b:()=>grp(room(4.8,2.6),[-1.7,1.7].map(x=>grp(C(.45,.45,.3,'dark',x,0,-.5,24),C(.4,.4,1.5,'acryl',x,.3,-.5,24),C(.45,.45,.2,'dark',x,1.8,-.5,24),S(.24,x<0?'#e8b3a4':'#c9dcb0',x,1,-.5,[1.2,1,1]))),B(1.7,1,.06,'dark',0,1.2,-1.1),N(5,i=>B(.12,.1+i*.13,.03,'#7fc4a6',-.6+i*.28,1.3,-1.05)))},
door:{w:3.8,h:2.9,c:TEAL,b:()=>grp(B(1.3,2.5,.16,'white',.95,0,-.5),B(1,2.2,.2,'#a83a2a',.95,.02,-.48),S(.05,'gold',.58,1.05,-.34),B(1.6,.12,.9,'conc',.95,0,-.2),B(1.7,.1,.7,'tile',.95,2.55,-.35),B(.24,.4,.2,'#e3b95f',-.35,.85,-.5),C(.03,.03,.85,'dark',-.35,0,-.5,6),at(F.plant(),2.05,0,-.4,0,1.2),B(1.4,.03,1.8,'#b98a35',.95,0,1))},
beach:{w:4.8,h:2.4,c:SKYB,f:'#e3cf9f',b:()=>grp(B(6.2,.04,1.7,'#7fb0b8',0,0,-1.6),N(4,i=>B(1.2,.05,.08,'white',-2.2+i*1.5,.02,-.72)),at(cut('divi',2.8),2,0,-.6),limb([-1.8,0,-.2],[-1.8,1.9,-.3],.03,.03,'wood'),C(1,.05,.4,'#c9743a',-1.8,1.7,-.3,10))},
patch:{w:5,h:2.6,c:SAGE,f:'#8aa35c',b:()=>grp(N(28,i=>S(.23,i%2?'#9db56f':'#b9cb8c',-2.3+(i%7)*.76,.13,-1.6+(i/7|0)*.75,[1,.75,1])),at(rot(CAR.jet(),.1,.35,-.28),-.1,.55,-.5,0,.55))},
lake:{w:5,h:2.8,c:TEAL,g:SEA(6.2,5,'#7da6a0'),o:[1.3,1.6,.02],b:()=>grp(at(rot(CAR.jet(),0,.3,.75),-.6,.15,-.3,0,.6),B(2,.08,1.1,'wood',1.4,-.06,1.6),N(5,i=>limb([2.6-i*.13,0,-1.6],[2.7-i*.13,1+i%3*.3,-1.6],.02,.02,'#7f9d5a',5)))},
alley:{w:4,h:3,c:SAND,f:'#bdb8aa',b:()=>grp(B(1.1,2.7,3.2,'brick',-2,0,-.6),B(1.1,3.2,3.2,'brick',2,0,-.6),B(.6,.4,.05,'dark',-1.42,.1,.6),lampPost(1.2,-1.6),limb([-1.4,2.3,-.4],[1.4,2.4,-.4],.01,.01,'dark',4),N(5,i=>B(.32,.42,.02,['#a83a2a','#f4ebdd','#4f7a74','#e3b95f','#f4ebdd'][i],-1+i*.5,1.9,-.4)))},
line:{w:5,h:2.8,c:SAND,f:'#b9b4a4',b:()=>grp(shopFront(-1.3,-1.4,2.2,'#a83a2a'),N(7,i=>at(who(i,[31,45,52,70,33,48,18][i]),-.6+i*.52,0,-.5+(i%2)*.22)))},
crowd:{w:4.8,h:2.6,c:MUST,f:'#9db077',b:()=>grp(N(13,i=>at(i===2?cut('dad'):i===5?cut('farm'):who(i+(i/4|0),[31,45,52,72,33,48,18,60,28][i%9],i%2),-2.3+(i%7)*.77+(i>6?.35:0),i>6?.35:0,i>6?-1.3:-.65)),B(5,.35,.7,'wood',0,0,-1.3))},
moon:{w:4.4,h:3,c:['#e9e2ee','#9a88ad'],f:'#d8d2de',b:()=>grp(N(5,i=>B(.02,3,3,'white',-2+i,0,-1.4)),rot(M(geo('ring',()=>new T.TorusGeometry(1.15,.09,10,48)),'#b697b2',0,1.4,-1),0,0,0))},
taxi:{w:4.6,h:2.4,c:TEAL,f:'#b9b4a4',b:()=>grp(at(CAR.sedan(),0,0,-.7,0,.85),B(5.4,.02,2,'dark',0,-.005,-.7),lampPost(2.3,-1.7))}
};

Object.assign(SE,{
chorus:{w:4.8,h:2.9,c:SAGE,b:()=>grp(room(5,2.8),B(4.4,.22,.9,'walnut',-.2,0,-.65),[[-1.95,2],[-.02,3],[1.15,1]].map(([x,t],i)=>at(who(t,75,i%2),x,.22,-.6)),[-1.35,.6].map(x=>grp(C(.02,.02,1,'dark',x,.22,-.3,6),at(rot(B(.42,.3,.03,'dark'),-.4,0,0),x,1.2,-.3),at(rot(B(.34,.24,.02,'white'),-.4,0,0),x,1.24,-.28))),at(grp(B(1.05,1.15,.5,'dark'),B(1.01,.08,.34,'white',0,.68,.36),B(1.05,.09,.4,'dark',0,.58,.36)),2.05,.0,.05,-.6),

 B(2.6,.85,.05,'#3d5c4c',-.6,1.85,-1.12),N(5,i=>B(2.4,.015,.02,'white',-.6,2.1+i*.09,-1.08)),N(7,i=>[S(.05,'white',-1.6+i*.33,2.1+(i*3%5)*.09,-1.07,[1.3,1,.4]),B(.015,.25,.02,'white',-1.55+i*.33,2.1+(i*3%5)*.09,-1.07)]))},
camper:{w:5,h:2.9,c:SKYB,f:'#a9b86f',b:()=>grp(B(6.5,.05,1.5,'#6fa3ad',0,-.02,-1.9),N(4,i=>B(1.1,.02,.06,'white',-2.2+i*1.4,.04,-1.7)),at(grp(Scene3D.kit.van(),B(5.8,.22,.05,'#c98a3a',0,.75,.78),B(5.76,.06,1.7,'#c98a3a',-.1,3,1.45),[-2.8,2.6].map(x=>C(.03,.03,3,'grey',x,0,2.2,6))),.05,0,-1,0,.6),at(F.table(.8,.5),1.75,0,.35,0,.75),at(F.chair('red'),2.35,0,.3,-.7,.9),S(.09,'lamp',1.75,.6,.35),pine(-2.5,-1.5,3.2))},
spaceward:{w:4.8,h:2.9,c:['#e3ecee','#93b3bf'],b:()=>grp(B(5,2.8,.12,'white',0,0,-1.2),B(4.97,.03,3.4,'#cfd9d8',0,0,.5),B(2.3,1.35,.06,'grey',.1,1.05,-1.12),B(2.1,1.15,.07,'#1f2b40',.1,1.15,-1.1),rot(C(.85,.85,.03,'#4f86a8',.1,1.2,-1.06,40),PI/2,0,0),[[-.2,1.4,.24],[.4,1.15,.28]].map(([x,y,r])=>rot(C(r,r,.02,'#8fa36a',x,y,-1.03,18),PI/2,0,0)),B(2.2,1,.09,'white',.1,.1,-1.07),

 [-1.85,2].map((x,i)=>grp(B(.95,2.1,.18,i?'#8fb7c4':'#c98a3a',x,.3,-1),B(.6,.4,.14,'white',x,1.85,-.86),[.75,1.3].map(y=>B(1.02,.1,.22,'dark',x,y,-.98)))),B(.4,.13,.03,'red',.1,2.55,-1.1),B(.13,.4,.03,'red',.1,2.415,-1.1),

 rot(C(.2,.12,.14,'white',-.75,2.3,.1,20),.3,0,.4),S(.15,'#f6efdd',-.68,2.42,.12,[1,.6,1]),rot(C(.18,.12,.12,'#a83a2a',.2,2.5,.2,20),0,0,-.5),N(3,i=>S(.06+i*.02,'#c98a3a',.48+i*.16,2.55-i*.12,.2)),rot(limb([-.2,2.75,.1],[.05,2.62,.1],.018,.018,'grey',6),0,0,0),S(.05,'grey',.08,2.61,.1,[1.5,.5,1]),at(rot(B(.2,.07,.1,'#d98a8a'),0,0,.3),1.05,2.35,.2),at(rot(B(.18,.04,.1,'white'),0,0,.3),1.03,2.42,.2))}
});
const deer=()=>grp(at(rot(C(.32,.28,1,'#a9713f',0,0,0,16),0,0,PI/2),0,.95,0),[[-.38,-.14],[-.38,.14],[.38,-.14],[.38,.14]].map(([x,z])=>limb([x,.85,z],[x,0,z],.05,.035,'#8f5c30',6)),limb([.45,1,0],[.72,1.5,0],.13,.1,'#a9713f'),S(.19,'#a9713f',.82,1.6,0,[1.4,.9,.8]),S(.045,'black',1.06,1.62,0),[-.1,.1].map(z=>[S(.04,'black',.88,1.68,z*1.5),S(.1,'#8f5c30',.66,1.78,z*1.7,[.5,1.2,.4])]),S(.08,'white',-.52,1.05,0));
const P={sun:()=>S(.85,'#e8743a',0,.85,0),snowman:()=>grp(S(.42,'white',0,.38,0),S(.3,'white',0,.98,0),[-.1,.1].map(x=>S(.035,'black',x,1.06,.27)),limb([0,.98,.28],[0,.96,.5],.035,.008,'#d9793a',8),rot(M(geo('scarf',()=>new T.TorusGeometry(.24,.06,8,22)),'red',0,.76,0),PI/2,0,0),B(.11,.34,.05,'red',.16,.44,.36),[-1,1].map(s=>limb([s*.36,.55,0],[s*.72,.86,.05],.022,.014,'walnut',5))),
 tteok:()=>grp(C(.3,.52,.36,'white',0,0,0,28),C(.48,.48,.03,'#f3e9cf',0,.34,0,28),N(9,i=>rot(C(.12,.12,.035,'white',Math.cos(i*2.4)*.27,.36+(i%3)*.012,Math.sin(i*2.4)*.27,16),.12*(i%3-1),0,.1)),N(5,i=>B(.13,.015,.05,i%2?'#6f8f4e':'#f0c04a',Math.cos(i*1.9)*.17,.41,Math.sin(i*1.9)*.17))),dumpling:()=>grp(C(.62,.62,.12,'wood',0,0,0,28),N(8,i=>S(.15,'#f3e6cc',Math.cos(i*.785)*.36,.18,Math.sin(i*.785)*.36,[1.25,.8,.8])),S(.16,'#f3e6cc',0,.2,0)),
 book:()=>grp(B(1,1.25,.2,'#a83a2a'),B(.94,1.19,.17,'white',.05,.03,.01),B(.6,.3,.02,'#fff6e4',0,.72,.105)),phone:phoneG,coin:()=>grp(coinG(.55)),gold:()=>gold(5),
 envelope:()=>grp(B(1.1,.72,.06,'#f1e6c8'),limb([-.53,.7,.04],[0,.32,.04],.015,.015,'#b98f63',5),limb([.53,.7,.04],[0,.32,.04],.015,.015,'#b98f63',5),S(.09,'red',0,.33,.05,[1,1,.4])),
 paper:()=>grp(B(.95,1.3,.03,'white'),N(6,i=>B(.7,.04,.02,'grey',0,.25+i*.15,.025))),sign:t=>grp(at(sign(t,1.7,.75),0,.85,0),[-.7,.7].map(x=>B(.07,.95,.07,'wood',x,0,-.04))),
 banner:t=>grp(at(sign(t,3,.55,'#a83a2a','#fff6e4'),0,2.35,0),[-1.5,1.5].map(x=>C(.04,.04,2.95,'wood',x,0,0,8))),
 bigsign:t=>sign(t,1.5,1.5,'#fffaf0','#b03a2e'),screen:t=>grp(B(2.1,1.3,.1,'black',0,.5,0),at(sign(t,1.9,1.1,'#25405c','#fff6e4'),0,.6,.06),B(.1,.5,.1,'dark')),
 seat:()=>rot(at(F.chair(),0,0,0,0,1.1),0,-.5,0),box:()=>grp(B(.8,.65,.65,'#c79a66'),B(.12,.66,.66,'#e3cf9f')),boxes:()=>F.boxes(),gift:()=>grp(B(.75,.6,.6,'#c98a3a'),B(.13,.62,.62,'red'),B(.77,.13,.62,'red',0,.25,0),S(.12,'red',-.12,.66,0,[1.4,.7,1]),S(.12,'red',.12,.66,0,[1.4,.7,1])),
 bottle:()=>rot(grp(C(.16,.16,.6,'glass',0,0,0,18),C(.16,.06,.18,'glass',0,.6,0,18),C(.06,.06,.12,'wood',0,.78,0,10),C(.06,.06,.4,'white',0,.08,0,10)),0,0,.5),

 loaf:()=>grp(N(7,i=>E('loaf',[[-.42,0],[.42,0],[.42,.5],[.52,.66],[.42,.86],[.2,.94],[-.2,.94],[-.42,.86],[-.52,.66],[-.42,.5]],.15,i%6?'#f3dfb4':'#b9752f',0,0,-.55+i*.18,.03)).map(m=>grp(m)),B(.9,.34,1.32,'#e9eef0',0,.02,0),C(.05,.2,.24,'#e9eef0',0,.4,.86,10)),
 doodle:()=>grp(B(1.7,2,.07,'#f6efdd'),rot(C(.52,.52,.03,'#c4503c',.12,1.32,.05,28),PI/2,0,0),rot(C(.47,.47,.04,'#f6efdd',.12,1.32,.05,28),PI/2,0,0),[-.06,.3].map(x=>S(.055,'black',x,1.4,.09,[1,1.2,.4])),limb([-.1,1.16,.09],[.12,1.08,.09],.025,.025,'#c4503c',5),limb([.12,1.08,.09],[.36,1.18,.09],.025,.025,'#c4503c',5),[[[.12,.84],[.12,.42]],[[.12,.7],[-.2,.86]],[[.12,.7],[.46,.82]],[[.12,.42],[-.06,.12]],[[.12,.42],[.32,.12]]].map(([a,b])=>limb([...a,.07],[...b,.07],.028,.028,'#c4503c',5)),[[[-.72,.1],[-.72,.38]],[[-.4,.1],[-.4,.38]],[[-.76,.38],[-.56,.58]],[[-.56,.58],[-.36,.38]],[[-.72,.1],[-.4,.1]]].map(([a,b])=>limb([...a,.07],[...b,.07],.022,.022,'#4f7a74',5))),

 bread:()=>{const P=[[-.4,0],[.4,0],[.42,.46],[.5,.56],[.5,.72],[.42,.84],[.28,.89],[.13,.86],[0,.77],[-.13,.86],[-.28,.89],[-.42,.84],[-.5,.72],[-.5,.56],[-.42,.46]],one=(x,y,z,r=0)=>at(grp(E('bread',P,1,'#9a5524',0,0,0,.05),E('crumb',P.map(([a,b])=>[a*.84,.06+b*.86]),.04,'#f7e6bd',0,0,.56)),x,y,z,r,.4),L=[];for(const z of [.12,-.34])for(let r=0;r<5;r++)for(let i=0;i<5-r;i++)L.push(one(-.86+r*.215+i*.43,.02+r*.365,z));return at(grp(L,one(-1.2,.02,.55,.35)),.1,0,0,0,.88)},bun:()=>at(grp(E('bun',[[-.7,.3],[-.45,.1],[.1,0],[.55,.15],[.75,.35],[.55,.58],[.1,.7],[-.4,.55],[-.7,.75],[-.95,.85],[-.85,.5],[-.98,.15]],.22,'#c98f45',0,0,0,.05),S(.05,'black',.5,.42,.16)),0,.1,0),
 lotto:()=>grp(B(1.3,.8,.04,'#f6e3b0'),B(1.2,.2,.02,'red',0,.55,.03),N(6,i=>rot(C(.08,.08,.02,i%2?'#4f7a74':'#c98a3a',-.45+i*.18,.25,.04,16),PI/2,0,0))),
 chicken:()=>grp(C(.32,.42,.6,'white',0,0,0,24),C(.38,.43,.14,'red',0,.45,0,24),N(6,i=>S(.16,'#b9752f',Math.cos(i)*.22,.66,Math.sin(i)*.22,[1.2,.8,.9]))),
 trophy:()=>grp(B(.4,.2,.4,'walnut'),C(.06,.06,.25,'gold',0,.2,0),C(.12,.32,.42,'gold',0,.42,0,24),[-1,1].map(s=>M(geo('hd',()=>new T.TorusGeometry(.14,.03,8,16)),'gold',s*.33,.66,0))),cup:()=>P.trophy(),
 cake:()=>grp(C(.55,.55,.35,'white',0,0,0,30),C(.38,.38,.3,'#f0d5c4',0,.35,0,30),C(.4,.4,.05,'red',0,.63,0,30),C(.03,.03,.25,'red',0,.66,0,8),S(.05,'lamp',0,.96,0)),
 lettuce:()=>lettuce(1.45),lettuces:()=>grp(N(5,i=>at(lettuce(.45),-1+i*.5,0,0))),hair:()=>grp(S(.75,'#3b3733',0,-.35,0,[1.3,.5,.8]),N(5,i=>limb([Math.sin(i*1.3)*.08,.35*i-.05,0],[Math.sin((i+1)*1.3)*.08,.35*(i+1),0],.05-i*.008,.045-i*.008,'white',8))),
 brain:()=>grp(C(.5,.5,.12,'dark',0,0,0,28),C(.44,.44,.95,'acryl',0,.12,0,28),C(.5,.5,.12,'dark',0,1.07,0,28),N(9,i=>S(.15,'#e0a59a',Math.cos(i*2.4)*.16,.5+(i%3)*.13,Math.sin(i*2.4)*.16))),
 ramen:()=>grp(C(.42,.5,.4,'#d9b24a',0,.05,0,28),C(.46,.46,.03,'#c9663a',0,.43,0,26),N(7,i=>rot(M(geo('nd',()=>new T.TorusGeometry(.14,.022,6,18)),'#f2dc9a',Math.cos(i)*.2,.47,Math.sin(i)*.2),PI/2,0,0)),[-1,1].map(s=>limb([s*.5,.32,0],[s*.75,.34,0],.04,.04,'dark')),limb([.1,.45,0],[.75,1.3,.1],.02,.02,'walnut'),limb([.2,.45,0],[.88,1.24,.1],.02,.02,'walnut')),
 ramens:()=>grp(N(20,i=>B(.4,.12,.3,i%3?'#c9743a':'#a83a2a',-.45+(i%3)*.44,(i/3|0)*.13,0))),laptop:()=>grp(B(1.1,.06,.75,'grey'),rot(B(1.1,.75,.05,'dark',0,.05,-.4),-.25,0,0),B(1,.62,.02,'#cfe3e6',0,.14,-.36)),
 mic:()=>grp(C(.22,.22,.05,'dark'),C(.025,.025,1.3,'grey',0,.05,0,8),S(.1,'black',0,1.42,0,[1,1.3,1])),guitar:()=>at(grp(S(.4,'#a83a2a',0,.4,0,[1,1,.3]),S(.3,'#a83a2a',0,.85,0,[1,1,.35]),B(.1,1.1,.06,'walnut',0,.95,.05),B(.18,.25,.07,'dark',0,2,.05)),0,0,0),
 deer,ticket:()=>P.lotto(),drone:()=>B(.3,.2,.3,'dark'),cat2:()=>cut('cat'),tree:()=>tree(0,0,3),fire:()=>S(.3,'#e08a3a',0,.3,0,[1,1.6,1]),
 truck:()=>car('#8f8d86',0,0,.9),car:()=>car('#8a4434',0,0,.95),burger:()=>P.meal(),dog:()=>cut('dog'),sedan:()=>at(CAR.sedan(),0,0,0,0,.62),used:()=>at(CAR.used(),0,0,0,0,.9),sport:()=>at(CAR.sport(),0,0,0,0,.85),jet:()=>at(CAR.jet(),0,.75,0,0,.6),scooter:()=>JOB.rider(),bill:()=>grp(B(1.15,2.4,.05,'white'),N(11,i=>B(.85,.05,.02,i===10?'red':'grey',0,.25+i*.18,.035))),
 mirror:()=>grp(B(1,1.9,.08,'walnut'),B(.84,1.72,.03,'#c4dade',0,.09,.05)),suitcase:()=>grp(B(.75,.95,.34,'#46566b'),B(.32,.16,.06,'dark',0,.95,0),B(.77,.08,.36,'brass',0,.45,0)),shoes:()=>grp([-.17,.17].map(x=>grp(B(.24,.2,.62,'#8a5a32',x,0,0),B(.22,.24,.26,'#8a5a32',x,.16,-.16)))),
 bigshoe:()=>at(grp(B(.4,.14,1.1,'walnut'),B(.38,.26,1.02,'#9a6536',0,.13,0),B(.36,.4,.45,'#9a6536',0,.3,-.26)),0,0,0,-1.2),flowers:()=>grp(C(.05,.24,.55,'#f4ebdd',0,0,0,12),N(12,i=>S(.12,['#d58878','#e3b95f','#f4ebdd'][i%3],Math.cos(i*2.4)*.2,.62+(i%3)*.1,Math.sin(i*2.4)*.2))),
 battery:()=>grp(B(1.6,.8,.1,'dark'),B(1.44,.64,.04,'white',0,.08,.05),B(.28,.52,.04,'red',-.52,.14,.08),B(.1,.32,.1,'dark',.86,.24,0)),bar:()=>grp(B(3,.42,.1,'dark'),B(2.84,.28,.04,'white',0,.07,.05),B(1.05,.24,.04,'#4f9a62',-.88,.09,.08)),
 ad:()=>sign('광고',2,1.1,'#e3b95f','#23211f'),calendar:()=>grp(B(.9,1.1,.05,'white'),B(.9,.28,.07,'red',0,.82,0),N(12,i=>B(.12,.1,.02,'grey',-.27+(i%4)*.18,.12+(i/4|0)*.2,.035))),
 counter:()=>grp(B(1,.8,.6,'grey'),B(.8,.25,.03,'#25405c',0,.45,.31),N(6,i=>B(.55,.04,.3,'#8fb07f',0,.82+i*.05,0))),library:()=>grp(B(2.6,.2,1.3,'conc'),B(2.2,1.5,1,'white',0,.2,0),N(5,i=>C(.09,.09,1.5,'white',-1+i*.5,.2,.6,12)),E('ped',[[-1.35,0],[1.35,0],[0,.6]],1.3,'tile',0,1.7,.05)),
 pan:()=>grp(C(.7,.75,.5,'grey',0,0,0,30),C(.72,.72,.03,'#c9663a',0,.48,0,28),[-1,1].map(s=>B(.25,.08,.2,'dark',s*.85,.35,0))),fish:()=>P.bun(),glasses:()=>grp([-.3,.3].map(x=>rot(M(geo('gl',()=>new T.TorusGeometry(.24,.04,8,26)),'black',x,.3,0),0,0,0)),B(.14,.05,.05,'black',0,.28,0)),
 meal:()=>grp(C(.35,.45,.25,'white',0,0,0,24),S(.36,'#d9663a',0,.24,0,[1,.4,1]),S(.16,'#f2c14e',0,.4,0,[1,.5,1])),crown:()=>grp(C(.35,.38,.25,'gold',0,0,0,8),N(6,i=>S(.06,'red',Math.cos(i*1.05)*.36,.32,Math.sin(i*1.05)*.36))),remote:()=>grp(B(.35,1.1,.12,'black'),N(9,i=>B(.07,.07,.04,'#e6e6e2',-.1+(i%3)*.1,.25+(i/3|0)*.18,.06)),S(.05,'red',0,.95,.07)),
 toyhouse:()=>grp(B(1,.7,.8,'white'),E('th',[[-.62,0],[.62,0],[0,.5]],.95,'#a83a2a',0,.7,0),B(.2,.4,.05,'walnut',0,0,.4)),towel:()=>grp(B(1,.75,.06,'#8fb7c4'),B(1,.12,.07,'white',0,.12,0)),bell:()=>S(.4,'gold',0,.4,0),cane:()=>grp(C(.03,.03,1.2,'walnut',0,0,0,8),rot(M(geo('cn',()=>new T.TorusGeometry(.12,.03,8,14,PI)),'walnut',.12,1.2,0),0,0,0)),
 potty:()=>grp(C(.2,.3,.4,'#a86a44',0,0,0,20),N(9,i=>limb([0,.4,0],[Math.cos(i*2.4)*.35,.9+i%3*.2,Math.sin(i*2.4)*.35],.02,.05,'#7f9d5a',5))),knee:()=>grp(C(.12,.14,.7,'grey',0,0,0,14),S(.22,'#4f9a62',0,.8,0),C(.14,.16,.7,'grey',0,.9,0,14))};
SE.space=SE.moon;return [SE,P]})();

;


const PICKS=(()=>{if(!window.THREE)return {};const {T,B,C,S,E,M,limb,grp,at,rot,geo,cut,who,F,CAR,JOB,tree,pine,raw,glow,sign,self,LAND,RG,bow3}=Scene3D.kit,PI=Math.PI,N=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const signAt=(t,x,y,z,w,h,bg,fg)=>at(sign(t,w,h,bg,fg),x,y,z);
const G='#94ad69',SOIL='#a3805a',win=(x,y,z,w=.9,h=.8)=>grp(B(w+.14,h+.14,.05,'white',x,y-.07,z),B(w,h,.09,'black',x,y,z));
const cloud=(x,y,z,s=1)=>grp([[0,0,1],[.8,-.1,.7],[-.8,-.12,.75],[.3,.35,.7]].map(([a,b,r])=>S(r*s*.62,'white',x+a*s*.8,y+b*s,z,[1.2,.8,.8])));

const tower=(w,n,d,x,z,c='#d9d3c4',s=.62,no='')=>at(grp(B(w,n*1.5+.3,d,c),N(n,i=>[-.32,0,.32].map(k=>B(w*.24,.8,.06,'black',w*k,i*1.5+.55,d/2))),N(n,i=>B(w*.98,.12,.3,'white',0,i*1.5+.38,d/2+.12)),B(w*.4,.9,d*.5,'white',0,n*1.5+.3,0),no?signAt(no,0,n*1.5-.75,d/2+.3,w*.5,.75,c,'#4b5a5c'):0),x,0,z,0,s);
const parked=(c,x,z,s=.8)=>at(CAR.used(),x,0,z,PI/2,s);

const cells=(s,k,n)=>grp(N(n,j=>j+k).map(i=>grp(B(2.4,.12,3,'grey',0,i*2.6-.12,-.4),B(.12,2.5,3,'white',s*1.2,i*2.6,-.4),B(2.4,2.5,.12,'white',0,i*2.6,-1.95),at(F.bed(['#7d8a92','#8a4434','#b98a35'][i],.8),-.5,i*2.6,-.9),at(F.desk(),.6,i*2.6,-1.4,0,.8))),B(2.5,.14,3.1,'grey',0,(n+k)*2.6-.1,-.4));
const legs=(c,s)=>grp([-.19,.19].map((x,i)=>grp(B(.23,1.5,.24,c,x*1.7,.1,0),B(.5,.17,.26,s,x*1.7-.1,0,0))));
const cloth=(x,y,z,c,w=.6,h=.8)=>B(w,h,.03,c,x,y-h,z);
const gable=(k,w,h,d,c,y,z)=>E('gb'+k,[[-w/2,0],[w/2,0],[0,h]],d,c,0,y,z);
const wave=(x,z,w=1.4)=>B(w,.06,.1,'white',x,.03,z);
const stones=(x,z,n,s=1)=>grp(N(n*2,i=>S(.27,i%3?'#6d6f70':'#85878a',x+(i%n)*.42*s,.17+(i/n|0)*.34,z+(i%2)*.06,[1,.75,.8])));

const leaf=(s,w,h,c,o,y=0,z=1.2)=>grp(B(w/2,h,.12,c,s*w/4,y,z),o?o(s*w/4):0);

const balc=(s,w,c,hs=[.0,2.62],z=1.2)=>grp(B(w/2,5.3,.1,c,s*w/4,0,z),hs.map(y=>[B(w/2-.35,1.75,.09,'white',s*w/4,y+.45,z+.03),[-1,1].map(k=>B(w/4-.27,1.6,.1,'black',s*w/4+k*(w/8-.07),y+.52,z+.05)),B(w/2-.2,.09,.3,'white',s*w/4,y+.36,z+.14),B(w/2-.2,.06,.06,'grey',s*w/4,y+1.0,z+.27),N(5,i=>B(.03,.6,.03,'grey',s*w/4+(i-2)*(w/2-.4)/4,y+.42,z+.27))]));

const OPEN=a=>a.at!=='home';// 다음 질문들, 살아 보기, 견적
const water=(w,d,z)=>grp(B(w,.06,d,raw('#7fb0b8'),0,-.05,z),N(9,i=>wave(-w*.42+i*w*.105,z-d*.3+(i%3)*d*.28)));
const home={
gosi:{on:{o1:()=>at(cells(-1,0,1),-2.45,0,-.02),o2:()=>at(cells(1,0,1),2.45,0,-.02),o3:()=>grp(at(cells(-1,1,2),-2.45,0,-.04),at(cells(1,1,2),2.45,0,-.04),N(2,i=>grp(B(2.4,2.5,.12,'white',0,(i+1)*2.6,-1.95),B(2.4,.1,3,'grey',0,(i+1)*2.6-.1,-.44),at(F.bed('#dddddd',.8),-.5,(i+1)*2.6,-.9))),B(2.5,.14,3.1,'grey',0,7.7,-.4),C(.75,.75,1.2,'#d9a93f',-2.2,8.15,-.8),B(1.9,.35,1.7,'grey',-2.2,7.8,-.8)),o4:()=>grp(signAt('고/시/원',4.05,3.4,1.16,.8,3.1,'#f4ebdd','#a83a2a'),B(.3,.1,.1,'dark',3.75,5,1.07))},
 go:[['o1','closel',500],['o2','closer',500],['me','slim',500],['o3','pop',2150],['o4','pop',2500]],cam:[[[-2.6,0,-1,2.6,2.6,1.2],-.12,.12,0],[[-3.8,0,-1.9,4.4,9,1.1],-.3,.16,2300]]},
base:{on:{o1:()=>grp(B(13,1.46,1.7,raw(SOIL),0,0,-3.2),B(13,.05,1.7,'#b9b4a4',0,1.46,-3.2)),o2:()=>grp(B(4.9,2.3,3.6,'brick',0,2.64,-.7),win(-1.3,3.4,1.1,1,.9),win(1.3,3.4,1.1,1,.9),B(.8,1.7,.08,'#4f7a74',0,2.7,1.11),B(5.4,.16,4.2,'white',0,4.94,-.7),gable('ba',5.4,1.1,4,'tile',5.1,-.7),B(.5,.9,.5,'brick',1.5,5.3,-1)),o3:()=>grp(N(5,i=>B(.75,.3,.42,'conc',2.62,i*.29,1.0-i*.4+.3)))},
 now:{p1:()=>at(legs('#46566b','#8a5a32'),0,1.52,-2.75),p2:()=>at(legs('#8a4434','#5b6063'),.03,1.49,-2.98)},
 go:[['p1','stroll',400],['p2','stroll',1500],['o2','pop',3500]],cam:[[[-2.1,0,-2.3,2.1,2.4,1.1],-.1,.05,0],[[-3.4,0,-2,3.4,6.1,1.1],-.3,.12,3400]]},
parents:{on:{o1:()=>grp(B(.14,2.5,3.5,'brick',-2.62,0,-.7),B(.14,2.5,3.5,'brick',2.62,0,-.7),B(5.6,.95,3.8,'brick',0,2.55,-.7),B(5.8,.1,4,raw('#6f9a78'),0,3.5,-.7),B(5.8,.42,.12,'brick',0,3.55,1.25),[-2.85,2.85].map(x=>B(.12,.42,4,'brick',x,3.55,-.7))),
  o2:()=>grp([-2.3,1.1].map(x=>C(.035,.035,1.9,'dark',x,3.6,.2,8)),limb([-2.3,5.4,.2],[1.1,5.4,.2],.012,.012,'dark',4),cloth(-1.8,5.38,.2,'#f4ebdd',.7,.9),cloth(-1,5.38,.2,'#c98a3a',.6,.7),cloth(-.3,5.38,.2,'#8a4434',.5,1),cloth(.45,5.38,.2,'#46566b',.75,.8),C(.62,.62,1.05,'#d9a93f',2,4,-1.4,24),B(1.5,.4,1.5,'conc',2,3.6,-1.4)),
  o3:()=>grp(N(5,i=>grp(S(.3,'#7a4a30',2.95+(i%3)*.55,.3,.9+(i/3|0)*.6,[1,1.05,1]),C(.2,.2,.07,'#5f3823',2.95+(i%3)*.55,.58,.9+(i/3|0)*.6,16))))},
 now:{p1:(q,a)=>at(cut(mom9(a.me,a.y??30)),.9,0,1.6),p2:(q,a)=>at(cut(dad9(a.me,a.y??30)),1.9,0,1.3)},go:[['p1','inl',500],['p2','pop',900],['o1','pop',1850],['o2','pop',2150],['o2','swing',2600]],say:{mom:'p1'},cam:[[[-2.2,0,-1,2.6,2.4,1.6],-.2,.12,0],[[-3,0,-1.9,3.6,5.6,1.8],-.34,.2,2000]]},
rent:{on:{o1:()=>grp(B(4.3,2.4,3.4,'#d9b894',0,5.35,-.6),win(-1,6.1,1.1,1.1,1),win(1,6.1,1.1,1.1,1),B(4.5,.16,3.6,'white',0,7.75,-.6),B(.9,.5,.4,'grey',1.2,5.45,1.3)),o2:()=>grp(N(3,k=>N(7,i=>B(.85,.07,.3,'dark',(k%2?2.6+i*.28:4.3-i*.28),k*2.55+i*.36,.2))),N(2,i=>C(.05,.05,7.6,'dark',2.5+i*2,0,.5,8)),N(3,k=>B(2.2,.08,.9,'grey',3.5,(k+1)*2.55-.02,.2))),o3:()=>signAt('원룸',-2.75,5.2,1.0,1.1,2,'#a83a2a','#fff6e4')},
 now:{p1:()=>at(grp(B(.95,2,.75,'#d8e0df'),B(.97,.03,.77,'grey',0,1.25,0),B(.05,.5,.06,'dark',-.36,.65,.4),B(.05,.35,.06,'dark',-.36,1.4,.4)),.85,0,-.1)},go:[['p1','tremble',700],['o1','pop',1800],['o2','pop',2050],['o3','pop',2300]],cam:[[[-2,0,-1,2,5.3,1.2],-.15,.1,0],[[-3.2,0,-2.2,4.4,7.9,1.2],-.3,.16,1900]]},
local:{on:{o1:()=>grp(B(4.6,5.3,3.6,'#d8cfbb',-5.6,0,-.9),N(2,i=>[-1,1].map(k=>[win(-5.6+k*1.05,i*2.65+.9,.9,1.4,1.1),B(1.7,.5,.2,'white',-5.6+k*1.05,i*2.65+.4,1.05)])),B(16,.22,4,'white',-1.2,5.42,-.8),signAt('101동',-5.6,4.95,.98,1.4,.5,'#4f7a74','#fff6e4')),o2:()=>grp(B(3.2,5.3,3.6,'#d8cfbb',4.9,0,-.9),N(2,i=>win(4.9,i*2.65+.9,.9,1.8,1.1)))},
 now:{p1:()=>grp(B(17,.03,3.4,'#8d8f93',-1,0,4),N(8,i=>B(.07,.035,2.7,'white',-8.4+i*2.1,.01,4)),parked(0,-7.4,4),parked(0,-5.2,4),parked(0,5.3,4)),p2:()=>at(CAR.sedan(),-.9,0,4,-PI/2,.75)},go:[['p2','drop',900],['me','jump',1500]],cam:[[[-3.2,0,-2,3.2,5.4,1.1],-.3,.14,0],[[-7.9,0,-1.5,6.6,5.8,5.6],-.24,.26,1300]]},
yard:{on:{o1:()=>grp(gable('ya',7.9,3.1,4.6,'#8a6a4c',2.98,-1.0),gable('yb',6.7,2.55,4.72,'#e9dfca',3.02,-1.0),[-1,1].map(s=>limb([s*4.15,2.75,1.45],[0,6.2,1.45],.1,.1,'#5f4a38',6)),B(2.3,1.15,.08,'black',0,3.35,1.4),E('ytr',[[-1.1,0],[1.1,0],[0,.95]],.08,'black',0,4.55,1.4),B(.07,1.92,.12,'white',0,3.33,1.42)),
  o2:()=>grp(B(8.4,.12,1.5,'wood',0,-.02,2.1),N(3,r=>[B(.8,.16,2.6,raw('#7a5a3f'),4.7+r*1.0,-.02,3.3),N(5,i=>S(.27,i%2?'#7f9d5a':'#9db56f',4.7+r*1.0,.25,2.3+i*.5,[1,.9,1]))]),N(13,i=>B(.12,.75,.06,'white',-6+i*.62,0,5.3)),B(7.7,.08,.05,'white',-2.3,.45,5.3)),
  o3:()=>grp(tree(-5.4,-.5,5,0,3),pine(-6.3,-2.6,5),B(.75,1.9,.75,'brick',-2.6,4.2,-1.8),at(grp(C(.42,.3,.35,'#3f4346',0,.55,0,18),[0,2.1,4.2].map(a=>limb([Math.cos(a)*.2,.55,Math.sin(a)*.2],[Math.cos(a)*.35,0,Math.sin(a)*.35],.02,.02,'dark',5))),-4.6,0,3.1))},
 now:{p1:()=>at(PROPS.deer(),3.6,0,3.1,PI),p8:()=>leaf(-1,7.1,2.95,'#e9dfca',x=>[win(x-.3,1.1,1.25,1.9,1.3),B(.5,.06,.25,'wood',x-.3,.8,1.35)]),p9:()=>leaf(1,7.1,2.95,'#e9dfca',x=>[B(1,2.1,.1,'walnut',x-1.1,.05,1.26),win(x+.7,1.1,1.25,1.3,1.3)])},say:{deer:'p1'},
 go:[['p1','inl',900],['p8','openl',2300],['p9','openr',2300]],cam:[[[-5.6,0,-2,6.6,6.6,4.6],-.36,.24,0],[[-3.5,0,-2.4,3.5,3.4,1.1],-.14,.1,2500,1.7]]},
metro:{on:{o1:()=>grp(B(6.4,2.5,3.8,'#dfe3e1',0,5.34,-.9),[-1.9,0,1.9].map(x=>win(x,6.1,1.02,1.4,1)),B(6.4,2.5,3.8,'#dfe3e1',0,7.9,-.9),[-1.9,0,1.9].map(x=>win(x,8.7,1.02,1.4,1)),B(6.5,.5,3.9,'#7f9aa6',0,10.4,-.9),B(3,1.3,2.2,'#7f9aa6',0,10.9,-.9)),
  o2:()=>grp(tower(6.4,12,3,-6.4,-2.8,'#dfe3e1',.62,'102'),tower(6.4,15,3,-10.6,-5.2,'#cdd8d8',.58,'103')),o3:()=>tower(6.4,14,3,6.4,-2.8,'#dfe3e1',.62,'105'),
  o4:()=>at(grp(C(1.9,1.9,.04,raw('#c98a5a'),0,0,0,34),B(.75,1.15,.75,'#7f9aa6',-.7,0,0),gable('mp',1.1,.6,.9,'#c9877c',1.95,0).translateX(-.7),[-1,1].map(s=>B(.06,1.9,.06,'white',-.7+s*.34,0,.34)),limb([-.35,1.1,0],[1.05,.12,0],.2,.2,'#d9a93f',8),[.4,1.3].map(x=>limb([x,0,-1],[x,1.6,-1],.04,.04,'white',6)),limb([.4,1.6,-1],[1.3,1.6,-1],.04,.04,'white',6),B(.36,.04,.2,'#8a4434',.85,.5,-1),[.7,1].map(x=>limb([x,1.6,-1],[x,.5,-1],.01,.01,'dark',4))),-4.9,0,1.7,0,1.1)},
 now:{p1:()=>grp(B(24,.03,1.7,'#77797a',0,0,4.6),N(10,i=>B(1.1,.035,.09,'white',-10.4+i*2.3,.01,4.6))),p2:()=>at(CAR.bus(),0,0,4.6),p8:()=>balc(-1,6.4,'#dfe3e1'),p9:()=>balc(1,6.4,'#dfe3e1')},
 go:[['p2','pass',500],['o2','rise',500],['o3','rise',700],['o4','pop',1100],['p8','sashl',2500],['p9','sashr',2500]],cam:[[[-7.4,0,-2,7.4,12.4,2.6],-.24,.12,0],[[-3.1,0,-2.6,3.1,2.9,1.1],-.12,.08,2600,1.7]]},
jeju:{on:{o1:()=>grp(at(M(geo('jejur',()=>{const g=new T.CylinderGeometry(2.7,4.6,1.5,4,1);g.rotateY(PI/4);return g}),'#c79a4f'),0,3.66,-.9),N(7,i=>limb([(-2.9+i*.97)*.62,4.44,1.02],[-4.6*.7+i*1.07,2.98,2.38],.03,.03,'#8f6a3c',5)),B(7,.12,.12,'#8f6a3c',0,2.98,2.28)),o2:()=>grp(stones(-6,3.4,8),stones(3.3,3.4,8)),o3:()=>grp(at(cut('divi',4.4),5,0,.4),at(cut('divi',3.4,1),-5.2,0,-.4)),
  o4:()=>grp(water(19,7,-7.3),E('halla',[[-7,0],[-4.4,.7],[-1.8,1.75],[-.6,2.0],[.7,1.95],[2,1.6],[4.6,.6],[7,0]],1.2,'#8d9c98',5.5,-.05,-11.4))},
 now:{p2:()=>at(grp(E('boat',[[-1.3,.6],[1.5,.7],[1,0],[-1.1,0]],.8,'#a8503e',0,0,0,.05),B(.7,.6,.6,'white',-.3,.6,0),limb([.5,.6,0],[.5,1.9,0],.03,.03,'dark',6)),-1.2,.02,-6),p8:()=>leaf(-1,6.7,2.8,'#85878a',x=>[N(14,i=>S(.24,i%3?'#6d6f70':'#93959a',x-1.35+(i%7)*.45,.3+(i/7|0)*1.95,1.27,[1.1,.8,.4])),win(x,1.05,1.25,1.8,1)]),p9:()=>leaf(1,6.7,2.8,'#85878a',x=>[N(14,i=>S(.24,i%3?'#6d6f70':'#93959a',x-1.35+(i%7)*.45,.3+(i/7|0)*1.95,1.27,[1.1,.8,.4])),B(1,2,.1,'#4f7a74',x-1,.02,1.28),win(x+.65,1.05,1.25,1.1,1)])},
 go:[['p2','float',300],['p8','openl',2300],['p9','openr',2300]],cam:[[[-6.6,0,-4,6.6,5,4],-.34,.26,0],[[-3.3,0,-2.6,3.3,3.1,1.1],-.1,.1,2500,1.7]]},
seoul:{on:{o1:()=>grp(N(10,i=>grp(B(6,1.15,3.8,i%2?'#d5d0c4':'#e2ded3',0,5.36+i*1.2,-.9),N(5,k=>B(.75,.62,.06,'black',-2.3+k*1.15,5.66+i*1.2,1.0)),B(6.1,.07,3.9,'white',0,6.46+i*1.2,-.9))),B(3,1.2,2,'white',0,17.4,-.9),signAt('304',0,15.9,1.12,1.7,.8,'#6d7a5f','#f4efe2')),o2:()=>grp(B(2.3,2,1.8,'white',4.9,0,1.6),B(1.7,1.1,.06,'dark',4.9,.2,2.5),signAt('부동산',4.9,1.45,2.54,2.1,.5,'#2f5d50','#f4efe2'))},
 now:{p3:()=>grp(limb([-2.4,.5,4.6],[-1.9,12.6,1.5],.07,.07,'grey',6),limb([-1.9,.5,4.6],[-1.4,12.6,1.5],.07,.07,'grey',6),B(1.2,.7,2.4,'#4f7a9a',-2.2,.25,4.9),[-1.6,-2.8].map(x=>[4.1,5.6].map(z=>rot(C(.27,.27,.16,'dark',x,.27-.08,z,16),0,0,PI/2)))),p1:()=>at(F.boxes(),-1.9,.95,4.3,0,.8),p2:()=>at(who(2,50),3.9,0,2.9),p8:()=>balc(-1,5.9,'#e2ded3'),p9:()=>balc(1,5.9,'#e2ded3')},say:{boss:'p2'},go:[['o1','rise',500],['p2','in',700],['p3','outl',2200],['p1','outl',2200],['p8','sashl',2500],['p9','sashr',2500]],cam:[[[-3.6,0,-1.5,6,18,3.4],-.3,.07,0],[[-2.9,0,-2.5,2.9,2.8,1.1],-.12,.08,2600,1.7]]},
shoph:{on:{o1:()=>grp(B(5.9,.16,3.9,'grey',0,5.2,-.9),B(3,2.1,2.6,'#c9b9a2',-1.3,5.36,-1.4),win(-1.3,6,-.08,1.6,1),B(3.2,.14,2.8,'white',-1.3,7.46,-1.4),[.55,2.7].flatMap(x=>[-2.5,.7].map(z=>B(.09,1.9,.09,'wood',x,5.36,z))),N(6,i=>B(2.5,.08,.12,'wood',1.62,7.26,-2.5+i*.64)),at(F.table(1,.7),1.6,5.36,-.9),at(F.plant(),2.4,5.36,.4,0,1.4),B(5.9,.5,.08,'white',0,5.36,1.05)),
  o2:()=>grp(N(9,i=>B(.95,.1,.42,'grey',3.45,.27+i*.3,1-i*.4)),limb([3.95,1.1,1.1],[3.95,3.9,-2.3],.03,.03,'dark',6),B(1.1,.1,1,'grey',3.45,2.85,-2.6)),o3:()=>grp(signAt('세탁',-3.25,3.6,1.16,.75,1.6,'#46566b','#f4efe2'),signAt('2층/주인집',-3.25,2.3,1.16,.75,.8,'#efe6da','#4b5a5c'))},
 now:{p1:()=>at(who(2,50),1.1,0,-.55),p2:()=>at(grp(B(.5,.9,.04,'#3f4346'),B(.4,.6,.05,'white',0,.2,0)),-2.1,0,2.2,.2),
  p7:()=>grp(N(10,i=>rot(B(.58,.05,1.2,i%2?'#a63a2a':'white',-2.6+i*.578,2.42,1.75),.4,0,0))),p8:()=>grp(leaf(-1,5.9,5.3,'#c9b9a2',x=>[B(2.6,2,.1,'black',x,.15,1.25),B(2.7,.1,.12,'wood',x,2.15,1.26),win(x,3.75,1.25,1.5,1.1)]),signAt('커피',-1.5,2.5,1.36,1.5,.5,'#5f4a38','#f4efe2')),p9:()=>leaf(1,5.9,5.3,'#c9b9a2',x=>[B(1,2.05,.12,'#5f4a38',x-.8,.05,1.25),B(1.3,2,.1,'black',x+.55,.15,1.25),win(x,3.75,1.25,1.5,1.1)])},me:[-.4,2.74,.6],say:{boss:'p1'},
 go:[['o3','pop',900],['p7','lid',500],['p7','fold',2200],['p8','openl',2500],['p9','openr',2500]],cam:[[[-3.8,0,-2,4.2,7.8,2.6],-.34,.14,0],[[-2.9,0,-2.5,2.9,5.3,1.1],-.14,.1,2700,1.7]]},
city:{on:{o1:()=>grp(at(gable('ci',4.8,1.5,7.4,'#6f5a52',0,0),0,5.38,-.9,PI/2),B(6.9,.14,1.5,'conc',0,2.72,1.8),[-3.2,3.2].map(x=>C(.13,.13,2.7,'conc',x,0,2.35,14)),N(14,i=>C(.07,.05,.5,'white',-3.3+i*.508,2.86,2.45,10)),B(6.9,.08,.16,'white',0,3.36,2.45)),
  o2:()=>grp([[-4.75,3.5],[3.55,5.9]].map(([x,w])=>[B(w,1.5,.22,'brick',x,0,5.35),B(w+.1,.12,.36,'tile',x,1.5,5.35)]),[-6.5,6.5].map(x=>[B(.22,1.5,5.4,'brick',x,0,2.7),B(.36,.12,5.5,'tile',x,1.5,2.7)])),
  o3:()=>grp([-2.85,.45].map(x=>B(.34,2.1,.42,'brick',x,0,5.35))),
  o4:()=>grp(limb([4.9,0,2.6],[4.8,2.2,2.6],.17,.1,'#6b5442',8),[[4.8,3,2.6,1.1],[4,2.7,2.7,.8],[5.6,2.7,2.5,.85],[4.9,3.8,2.5,.75]].map(([x,y,z,r])=>S(r,'#7d8f5c',x,y,z,[1.05,.8,.9])),N(12,i=>S(.12,'#d9793a',3.6+(i*.67%2.7),2.3+(i*.41%1.5),3.5-(i%3)*.12)),N(6,i=>B(.6,.05,.45,'conc',-1.2+(i%2)*.12,0,4.7-i*.55)))},
 now:{p7:()=>grp(B(3.7,.2,.7,'tile',-1.2,2.1,5.35),[-1,1].map(s=>[B(1.42,1.95,.08,'#3f6f78',-1.2+s*.73,.03,5.3),N(4,i=>B(.05,1.6,.03,'#6f98a0',-1.2+s*.73+(i-1.5)*.32,.2,5.36)),S(.07,'gold',-1.2+s*.14,1,5.4)])),p8:()=>leaf(-1,6.7,5.3,'brick',x=>[win(x,.9,1.25,2.1,1.3),win(x,3.6,1.25,1.9,1.2)]),p9:()=>leaf(1,6.7,5.3,'brick',x=>[B(1.05,2.15,.1,'walnut',x-1,.05,1.26),win(x+.65,.9,1.25,1.2,1.3),win(x,3.6,1.25,1.9,1.2)])},
 go:[['o2','rise',500],['o4','pop',1100],['p7','fold',2200],['p8','openl',2500],['p9','openr',2500]],cam:[[[-6.6,0,-2,6.6,7,5.5],-.34,.24,0],[[-3.3,0,-2.6,3.3,5.4,1.1],-.14,.1,2700,1.7]]},
river:{on:{o1:()=>grp(N(4,i=>grp(B(6-i*.13,1.12,3.7-i*.05,i%2?'#9fb6bd':'#b3c5c9',0,5.36+i*1.18,-.9),B(6.15-i*.13,.08,3.85-i*.05,'white',0,6.46+i*1.18,-.9),N(4,k=>B(.05,1.1,.05,'white',(k-1.5)*(1.75-i*.04),5.36+i*1.18,.97-i*.025)))),E('rcap',[[-2.7,0],[2.7,0],[2.7,2.2],[-2.7,.8]],3,'#b3c5c9',0,10.08,-.9)),
  o2:(q,a)=>a.snap?grp():at(grp(N(34,i=>grp(B(3.8,1.1,3.2,i%2?'#9fb6bd':'#b3c5c9',0,i*1.18,0),B(3.95,.08,3.35,'white',0,i*1.18+1.1,0))),E('rcp2',[[-1.9,0],[1.9,0],[1.9,.8],[-1.9,2.4]],2.8,'#b3c5c9',0,40.12,0)),11.4,-30,-7),
  v1:(q,a)=>grp(LAND.river(a.snap?2:0)),

  o4:(q,a)=>a.snap?grp():grp([-1,1].map(s=>grp(B(.7,.4,5.4,'#a9835f',s*6.85,-.01,.4),N(7,i=>S(.4,i%2?'#7f9d5a':'#94a86c',s*6.85,.55,-1.9+i*.78,[1,.9,1])))))},
 now:{p2:()=>signAt('38층',-4.6,-2.6,5.72,3.5,1.55,'#f4efe2','#2f4f5f'),p1:()=>at(grp(E('fery',[[-1.4,.45],[1.5,.5],[1.1,0],[-1.2,0]],.7,'white',0,0,0,.04),B(1.7,.4,.55,'black',-.1,.5,0),B(1.9,.06,.65,'white',-.1,.9,0)),-9,-29.9,-78,0,6),p8:()=>grp(B(3.2,5.3,.06,'glass',-1.66,0,1.2),N(3,i=>B(.07,5.3,.1,'white',-3.25+i*1.6,0,1.2)),[0,2.68,5.24].map(y=>B(3.25,.12,.16,'white',-1.66,y,1.2)),B(3.15,1.1,.03,'#9fb6bd',-1.66,2.8,1.16)),p9:()=>grp(B(3.2,5.3,.06,'glass',1.66,0,1.2),N(3,i=>B(.07,5.3,.1,'white',.06+i*1.6,0,1.2)),[0,2.68,5.24].map(y=>B(3.25,.12,.16,'white',1.66,y,1.2)),B(3.15,1.1,.03,'#9fb6bd',1.66,2.8,1.16))},
 go:[['o1','rise',400],['o2','rise',650],['p1','float',2600],['p8','sashl',2500],['p9','sashr',2500]],cam:[[[-7.6,-10.5,-4,10.5,12,5.6],-.42,.2,0],[[-5.6,-.6,-3.8,5.6,5.4,5.4],-.4,.32,2600,1.7]]},
pangyo:{on:{o1:()=>grp(B(4.6,.2,5,'white',-1.6,4.74,-1.1),B(5.2,2.5,5.6,'white',4.4,2.55,-.4),B(4.7,1.5,.06,'black',4.4,3.05,2.42),N(16,i=>B(.07,1.9,.12,'walnut',2.2+i*.29,2.85,2.5)),B(5.4,.14,5.8,'grey',4.4,5.05,-.4),B(.2,2.55,3.6,'white',6.85,0,-1.2),C(.09,.09,2.55,'dark',6.7,0,2.1,10)),
  o2:()=>grp(at(CAR.sedan(),5.2,0,.6,-PI/2,.92),B(3,.05,5.2,'conc',5.3,-.03,2.4)),
  o3:()=>grp(B(6.6,.12,3,raw('#dcd3bd'),-.3,-.05,-5),B(.16,3,3,'white',-3.7,0,-5),B(7,3,.16,'white',-.3,0,-6.6),at(cut('tree1',3.9),.2,0,-5),[[-1.6,.35],[-1.05,.22],[1.6,.3]].map(([x,r])=>S(r,'#9a9c98',x,r*.4,-4.4,[1.3,.7,1]))),
  o4:()=>grp(B(6.4,.75,.2,'white',-4.1,0,5.3),B(1.5,1.9,.22,'white',-6.4,0,5.3),N(6,i=>S(.38,i%2?'#7f9d5a':'#94a86c',-6.7+i*1.0,.32,4.8,[1,.85,.8])),N(5,i=>B(1.3,.06,.5,'conc',.9,-.01,4.9-i*.72)))},
 now:{p8:()=>grp(B(3.75,4.75,.12,'white',-1.9,0,1.2),N(9,i=>B(.12,4.5,.1,'walnut',-3.5+i*.22,.1,1.3)),B(1.2,3.9,.1,'black',-.75,.35,1.24)),p9:()=>grp(B(3.75,4.75,.12,'white',1.9,0,1.2),B(1.1,2.5,.12,'walnut',.75,.02,1.27),win(2.35,1.3,1.25,1,.8))},
 go:[['o1','drop',500],['o2','arrive',800],['p8','openl',2400],['p9','sashr',2400]],cam:[[[-7,0,-4,7,5.4,5.3],-.34,.27,0],[[-3.8,0,-3.2,3.8,4.8,1.1],-.1,.12,2600,1.7]]},
gang:{on:{o1:()=>grp([[-6.55,7.2],[6.55,7.2]].map(([x,w])=>[B(w,13.2,3.6,'#d9cfb2',x,0,-1),N(5,i=>[B(w+.06,.5,.7,'#c9bc9a',x,i*2.64+.02,1),N(4,k=>i===4&&k===3&&x>0?0:B(.9,1,.06,'black',x+(k-1.5)*1.7,i*2.64+1,.83))])]),N(3,i=>[B(5.9,2.64,3.6,'#d9cfb2',0,5.28+i*2.64,-1),B(5.9,.5,.7,'#c9bc9a',0,5.3+i*2.64,1),N(3,k=>B(1.1,1,.06,'black',(k-1)*1.8,6.3+i*2.64,.83))]),B(20.6,.3,4,'#b5a888',0,13.2,-1),C(1,1,1.5,'#b5a888',-6,13.5,-1,20),B(.4,13.2,.1,'#9c8f72',3.3,0,.86),B(.3,9,.1,'#9c8f72',-3.9,4,.86),signAt('7',9,11.2,.88,1.6,1.8,'#d9cfb2','#6b5442')),
  o2:()=>signAt('경축/조합설립인가',-6.4,8.7,1.45,5.4,2,'#a83a2a','#fff6e4'),o3:()=>grp(tree(-5.6,2.6,7.4,0,3),tree(5.2,2.2,8,0,2),tree(8.4,2.6,7,0,1))},
 now:{p1:()=>grp(parked(0,-5.8,4.6,.72),parked(0,-3.9,4.6,.72),parked(0,2.9,4.6,.72),parked(0,4.7,4.6,.72)),p2:()=>rot(at(CAR.sedan(),.1,0,3.1,0,.8),0,0,0),p8:()=>balc(-1,5.9,'#d9cfb2'),p9:()=>balc(1,5.9,'#d9cfb2')},
 go:[['o2','pop',1000],['p2','shake',1300],['p2','out',2300],['p8','sashl',2500],['p9','sashr',2500]],cam:[[[-9.2,0,-2,9.2,14.6,3],-.3,.14,0],[[-2.9,0,-2.5,2.9,2.8,1.1],-.12,.08,2600,1.7]]},
jeonse:{on:{o1:()=>grp(N(4,i=>grp(B(6,1.15,3.8,i%2?'#cfd3cf':'#d9d6cc',0,5.36+i*1.2,-.9),N(4,k=>B(.9,.62,.06,'black',-2.1+k*1.4,5.66+i*1.2,1.0)),B(6.1,.07,3.9,'white',0,6.46+i*1.2,-.9))),B(2.4,.9,1.6,'white',0,10.2,-.9)),o2:()=>grp(B(2.3,2,1.8,'white',4.9,0,.6),B(1.7,1.1,.06,'dark',4.9,.2,1.5),signAt('전세/구함',4.9,1.35,1.54,2.1,.7,'#efe6da','#a83a2a'))},
 now:{p1:()=>at(F.boxes(),1.6,0,1.9)},go:[['o1','rise',600],['p1','drop',900]],cam:[[[-3.4,0,-2,6,11,2],-.3,.12,0],[[-2.9,0,-2.5,2.9,2.8,1.4],-.14,.1,2300,1.9]]},
hanok:{on:{o1:()=>grp([-1,1].map(s=>grp(B(2.2,1.9,4.6,'#efe6d2',s*5.6,0,1.2),[-1.5,0,1.5].map(z=>B(.1,1.9,.12,'wood',s*4.5,0,1.2+z)),[-.75,.75].map(z=>B(.06,1.2,1.1,'#f6f0e0',s*4.48,.4,1.2+z)),rot(E('hw',[[-1.6,.1],[-1.3,0],[1.3,0],[1.6,.1],[.25,1.05],[-.25,1.05]],5.3,'tile',0,0,0),0,0,0).translateX(s*5.6).translateY(1.9).translateZ(1.2)))),
  o2:()=>grp(N(4,i=>grp(S(.3,'#7a4a30',-3.9+i*.05,.3,2.6+i*.62,[1,1.05,1]),C(.2,.2,.07,'#5f3823',-3.9+i*.05,.58,2.6+i*.62,16))),N(5,i=>B(.7,.06,.45,'conc',.2+(i%2)*.14,0,2+i*.66)),pine(3.6,3.4,2.6)),
  o3:()=>grp([[-4.4,4.4],[4.4,4.4]].map(([x,w])=>[B(w,1.15,.3,'white',x,0,5.2),B(w+.1,.2,.55,'tile',x,1.15,5.2)]))},
 now:{p7:()=>grp([-1.7,1.7].map(x=>B(.2,1.9,.3,'wood',x,0,5.2)),E('gate',[[-2.4,.12],[-2,0],[2,0],[2.4,.12],[1.9,.75],[-1.9,.75]],1.4,'tile',0,1.9,5.2)),p1:()=>at(who(2,42),1.1,0,3.4),p2:()=>at(who(3,33,1),2.1,0,3.2),p3:()=>at(who(1,9),1.6,0,3.9),...Object.fromEntries([-1,1].map((s,j)=>['p'+(8+j),()=>grp(N(3,i=>{const x=s*(.56+i*1.1);return [B(1.06,2.5,.08,'wood',x,.02,1.2),B(.9,2.3,.09,'#f6f0e0',x,.12,1.21),N(3,k=>B(.03,2.3,.1,'wood',x-.25+k*.25,.12,1.22)),N(6,k=>B(.9,.03,.1,'wood',x,.4+k*.33,1.22))]}))]))},say:{man:'p1'},
 go:[['p1','in',400],['p2','in',550],['p3','in',700],['p1','out',2300],['p2','out',2350],['p3','out',2400],['p8','sashl',2500],['p9','sashr',2500],['p7','fold',2100]],cam:[[[-6.4,0,-1.5,6.4,4.5,5.2],-.34,.36,0],[[-3.4,-.1,-2.4,3.4,2.9,1.1],-.1,.1,2600,1.7]]},
pent:{on:{o1:()=>grp(B(3.4,.05,1.8,raw('#6fb0bd'),3.6,.0,3.9),B(3.7,.03,2.1,'white',3.6,-.01,3.9),B(9.4,.35,4.8,'white',0,3.5,-1.2),B(4,.9,2.4,'glass',1.5,3.9,-1.4),C(.05,.02,2.8,'dark',-3.4,3.85,-1.6,6))},
 now:{p1:()=>grp(cloud(-7,-3.2,4,1.5),cloud(6.6,-4.6,5,1.7),cloud(-5.4,-6.4,6,1.3)),p2:()=>grp(N(9,i=>B(1.3,2+i*1.7%3,1.3,i%2?'#cfd3cf':'#d8cfbb',-8.5+i*2.1,-10.6,7+(i%3)*1.6))),...Object.fromEntries([-1,1].map((s,j)=>['p'+(8+j),()=>grp(B(4.6,3.4,.06,'glass',s*2.33,0,1.2),N(4,i=>B(.07,3.4,.1,'white',s*(.06+i*1.52),0,1.2)),[0,3.32].map(y=>B(4.6,.1,.14,'white',s*2.33,y,1.2)))]))},go:[['home','heave',0],['slab','heave',0],['o1','heave',0],['nook','heave',0],['p8','heave',0],['p9','heave',0],['me','heave',0],['p1','float',900],['p8','sashl',2400],['p9','sashr',2400]],cam:[[[-5.2,-7.4,-2,5.2,5.4,5],-.38,.15,0],[[-4.6,0,-3,4.6,3.6,1.1],-.1,.09,2600,1.5]]},
mansion:{on:{o1:()=>grp([-1,1].map(s=>grp(B(4.6,3.6,4,'white',s*7.75,0,-1.3),[-1.2,0,1.2].map(x=>win(s*7.75+x,1,.7,.7,1.7)),B(5,.25,4.4,'white',s*7.75,3.6,-1.3),gable('mw',5,1.1,4,'tile',3.85,-1.3).translateX(s*7.75))),[-5,-3,3,5].map(x=>grp(C(.28,.23,4.1,'white',x,0,1.5),B(.75,.2,.75,'white',x,4.05,1.5))),B(11.4,.4,1.4,'white',0,4.25,1.3),E('mped',[[-5.7,0],[5.7,0],[0,2]],1.3,'#e9dfca',0,4.65,1.3),S(1,'#c9b27a',0,6.4,-1,[1.5,1.2,1.5])),
  o2:()=>grp(C(1.3,1.3,.35,'conc',0,0,7,34),C(1.15,1.15,.05,raw('#7fb0b8'),0,.33,7,34),C(.14,.1,.7,'conc',0,.35,7),C(.2,.55,.18,'conc',0,.95,7,24))},
 now:{p1:()=>grp(B(22,.26,13,raw(G),0,-.27,12.1),B(2.6,.03,13.5,'#dcd3bd',0,0,11.8),N(5,i=>[-1,1].map(s=>pine(s*2.6,6.4+i*2.5,2.8)))),p2:()=>grp([-1,1].map(s=>grp(B(.8,2.6,.8,'conc',s*1.9,0,17.6),S(.42,'gold',s*1.9,2.95,17.6),B(5,1.5,.3,'white',s*4.8,0,17.6)))),p3:()=>at(cut('waiter'),1.15,0,16.4),p4:()=>at(CAR.driver(),6.6,0,5.6,-PI/2,.85),...Object.fromEntries([-1,1].map((s,j)=>['p'+(8+j),()=>grp(B(5.4,4.1,.12,'#efe6d2',s*2.72,0,1.2),[1.75,3.75].map(x=>[win(s*x,.75,1.26,1,2),S(.5,'black',s*x,2.95,1.24,[1,.55,.12])]),B(.95,2.9,.12,'walnut',s*.5,.02,1.28))]))},say:{staff:'p3'},go:[['p3','bow',700],['p3','out',2900],['p2','fold',2900],['o1','pop',900],['p8','openl',3700],['p9','openr',3700]],cam:[[[-2.4,0,13,2.4,3.4,17.6],-.12,.16,0],[[-7.4,0,-1,7.4,6.8,11],-.16,.26,1500,2.6],[[-3.9,0,-3,3.9,4,1.1],-.08,.09,3700,1.4]]},

deep:{on:{o1:(q,a)=>{const a0=OPEN(a)?1.75:.05;return grp(OPEN(a)?0:at(M(geo('vault',()=>{const g=new T.CylinderGeometry(1,1,2.787,36,1,true,0,PI);g.rotateZ(PI/2);g.rotateX(-PI/2);return g}),'dome'),0,0,1.6,0,6.1),N(a.snap?11:8,i=>bow3(-8.4+i*2.4,1.6,6.1,6.1,a0,PI-.05,14,.09,'white')),[1.1,1.571,2.05,2.6].filter(t=>t>a0).map(t=>limb([-8.4,Math.sin(t)*6.1,1.6+Math.cos(t)*6.1],[a.snap?15.6:8.4,Math.sin(t)*6.1,1.6+Math.cos(t)*6.1],.05,.05,'white',6)),B(a.snap?24:17.06,.45,.4,'white',a.snap?3.5:0,-.02,-4.5),OPEN(a)?0:B(17.06,.22,.4,'white',0,-.02,7.7))},
  o2:()=>grp(B(6.9,.3,4.3,'#e0a04c',0,2.84,-.9),B(5.2,.75,3,'#e0a04c',0,3.14,-.9),[-1.6,0,1.6].map(x=>grp(rot(C(.27,.27,.08,'white',x,3.47,.62,20),PI/2,0,0),S(.2,'black',x,3.51,.62,[1,1,.35]))),C(.09,.09,1.3,'white',1.9,3.89,-1,10),limb([1.9,5.15,-1],[1.9,5.15,-.4],.09,.14,'red',12),[-1,1].map(s=>B(.3,2.8,4.1,'#e0a04c',s*3.5,0,-.9))),
  v1:(q,a)=>grp(LAND.deep(a.snap?2:0))},
 now:{p1:()=>at(grp(S(1,'#e8c14e',0,0,0,[1.9,.8,.8]),B(.7,.6,.5,'#e8c14e',.1,.65,0),limb([.1,1.2,0],[.1,1.7,0],.05,.05,'dark',6),B(.4,.09,.09,'dark',-.1,1.66,0),[-.9,-.1,.7].map(x=>S(.2,'black',x,.1,.72,[1,1,.5])),B(.1,.9,.9,'red',1.95,-.45,0)),2.4,5.2,-6.2,0,1),
  ...Object.fromEntries([-1,1].map((s,j)=>['p'+(8+j),()=>leaf(s,6.7,2.8,'#e0a04c',x=>[-.75,.75].map(d=>grp(rot(C(.56,.56,.1,'white',x+d,1.45,1.24,28),PI/2,0,0),S(.43,'black',x+d,1.5,1.27,[1,1,.14]))))]))},
 go:[['p1','passl',500],['p8','openl',2300],['p9','openr',2300]],cam:[[[-8.2,0,-6,8.2,9.6,7.4],-.34,.16,0],[[-3.3,0,-2.6,3.3,3.1,1.1],-.1,.09,2600,1.7]]},

mind:{on:{o1:()=>grp([-1,1].map(s=>grp(B(3.3,3,3.8,'#f4ead8',s*5.7,0,-1.4),[-.8,.8].map(x=>win(s*5.7+x,.9,.55,.75,1.5)),B(3.6,.22,4.1,'white',s*5.7,3,-1.4),C(1.05,1.05,1.5,'#f4ead8',s*5.7,3.22,-1.4,24),C(1.35,.03,2.1,'#d98aa8',s*5.7,4.72,-1.4,24),S(.14,'gold',s*5.7,6.9,-1.4))),B(8.4,.3,5,'white',0,3.56,-1),[-3.6,-1.3,1.3,3.6].map(x=>C(.22,.18,3.55,'white',x,0,1.75,16)),B(8,.3,1,'white',0,3.55,1.75),E('mdp',[[-4,0],[4,0],[0,1.5]],.9,'#f4ead8',0,3.86,1.7),C(1.7,1.7,1.1,'#f4ead8',0,3.86,-1.4,30),S(1.75,'#d98aa8',0,4.9,-1.4,[1,.95,1]),C(.06,.02,1.3,'gold',0,6.4,-1.4,8)),
  o2:(q,a)=>grp(LAND.mind(),a.snap?0:[-1,1].map(s=>[B(1.3,.05,4,'white',s*7.3,-.005,2.5),B(1.05,.05,3.7,raw('#6fc4d0'),s*7.3,.015,2.5)])),
  o9:(q,a)=>{const pod=grp(B(2.5,.34,.95,'dark',0,0,0),B(2.35,.16,.85,'#8fb9c4',0,.34,0),limb([.75,.5,0],[1.25,1.0,0],.13,.13,'#8fb9c4',10),at(rot(self(a.me|0,a.y??30),0,0,-1.38),-1.0,.62,.2),

     B(.34,.42,.34,'white',.78,.78,.02),B(.1,.2,.4,'#6fd0da',.62,.86,.05),[0,1,2].map(i=>limb([.95,1.12,-.05],[1.3+i*.12,1.75+i*.12,-.35],.028,.028,['#c8392b','#e8c14e','#46566b'][i],6)),B(.5,1.9,.4,'grey',1.6,0,-.45),B(.34,.24,.03,'#6fd08a',1.6,1.4,-.23),B(.34,.1,.03,'#e8c14e',1.6,1.15,-.23));
   if(a.snap)return at(pod,-1.75,0,7.75,.0,.98);
   return at(grp(B(6.6,.2,3.4,'conc',0,-.2,0),B(6.6,2.9,.14,'#b9b6ae',0,0,-1.65),[-1,1].map(s=>B(.14,2.87,3.36,'#a8a59e',s*3.3,0,0)),win(-2,1.3,-1.55,.7,.6),at(pod,.25,.0,.3,0,1.25),C(.17,.17,.24,'#c8392b',-2.45,0,.7,14),C(.13,.13,.2,'#e8c14e',-2.05,0,.95,14),C(.02,.02,.4,'dark',-1.2,2.5,-.3,5),S(.13,'lamp',-1.2,2.42,-.3),glow(-1,2,.7,.9,5),

     [0,1,2].map(i=>limb([1.95+i*.2,2.3,-.3],[1.7+i*.35,5.4,-1.2],.05,.05,['#c8392b','#e8c14e','#7fd0da'][i],7))),0,-5.9,6.6)}},
 now:Object.fromEntries([-1,1].map((s,j)=>['p'+(8+j),()=>leaf(s,7.8,3.5,'#f4ead8',x=>[win(x+s*.75,.8,1.25,1.15,1.8),B(.9,2.7,.12,'walnut',s*.47,.02,1.27)])])),
 go:[['o9','tremble',500],['o1','rise',700],['p8','openl',2700],['p9','openr',2700]],cam:[[[-7.6,-5.9,-3,7.6,7,8.3],-.3,.12,0],[[-6.4,-5.7,-2.6,6.4,4.4,7],-.16,.08,2900,1.4]]},

mars:{on:{o1:(q,a)=>grp(OPEN(a)?0:(m=>{m.scale.set(1,.78,1);m.position.set(0,0,1.2);return m})(M(geo('hemi',()=>new T.SphereGeometry(8.6,40,14,0,PI*2,0,PI/2)),'dome')),N(10,i=>{const t=(OPEN(a)?PI:0)+i*PI*(OPEN(a)?1:2)/(OPEN(a)?9:10)+(OPEN(a)?0:.31),p=u=>[Math.cos(t)*Math.cos(u)*8.6,Math.sin(u)*6.7,1.2+Math.sin(t)*Math.cos(u)*8.6];return N(8,k=>limb(p(PI/2*k/8),p(PI/2*(k+1)/8),.07,.07,'white',6))}),[.42,.88].map(u=>N(OPEN(a)?18:36,k=>{const p=e=>[Math.cos(e)*Math.cos(u)*8.6,Math.sin(u)*6.7,1.2+Math.sin(e)*Math.cos(u)*8.6],s=(OPEN(a)?PI:0);return limb(p(s+k*PI/18),p(s+(k+1)*PI/18),.045,.045,'white',5)})),N(OPEN(a)?24:48,k=>{const t=(OPEN(a)?PI:0)+(k+.5)*PI/24;return at(B(1.16,.4,.3,'white'),Math.cos(t)*8.6,.18,1.2+Math.sin(t)*8.6,-t+PI/2)})),
  o2:()=>grp(B(7,.26,4.4,'white',0,2.84,-.9),(m=>{m.scale.set(3.3,1.15,2);return m})(M(geo('hemi1',()=>new T.SphereGeometry(1,30,10,0,PI*2,0,PI/2)),'white',0,3.1,-.9)),[-1,1].map(s=>B(.3,2.8,4.2,'white',s*3.5,0,-.9)),C(.05,.04,1.5,'grey',2.2,3.6,-1.2,8),at(rot(C(.1,.55,.25,'white',0,0,0,22),.7,0,-.5),2.2,5.1,-1.2),signAt('화성/1번지',-4.75,1.15,1.6,1.5,1.05,'#f4efe2','#a83a2a'),B(.1,1.2,.1,'grey',-4.75,0,1.5)),
  v1:(q,a)=>grp(LAND.mars(a.huddle?3:0))},
 now:{p1:()=>at(grp(B(1.9,.3,1.1,'white',0,.5,0),[-.75,0,.75].flatMap(x=>[-.6,.6].map(z=>rot(C(.27,.27,.2,'dark',x,.17,z,16),PI/2,0,0))),B(1.2,.05,.9,'#3f5f86',-.25,.85,0),limb([.75,.8,0],[.75,1.45,0],.04,.04,'grey',6),B(.34,.2,.2,'dark',.75,1.42,0)),4.6,0,7.2,0,1),
  ...Object.fromEntries([-1,1].map((s,j)=>['p'+(8+j),()=>leaf(s,6.7,2.8,'white',x=>[B(1.05,2.3,.1,'#d9793a',s*.54,.02,1.27),rot(C(.24,.24,.08,'black',s*.54,1.5,1.33,20),PI/2,0,0),rot(C(.62,.62,.1,'grey',x+s*.5,1.45,1.24,28),PI/2,0,0),S(.5,'black',x+s*.5,1.5,1.27,[1,1,.14])])]))},
 go:[['p1','arrive',400],['o1','pop',300],['p8','sashl',2500],['p9','sashr',2500]],cam:[[[-8.6,0,-6,8.6,8.4,9],-.34,.17,0],[[-3.3,0,-2.6,3.3,3,1.1],-.1,.09,2600,1.7]]}
};

const guest=(a,d,x,z)=>{if(a.snap)return grp();const on=a.on||{},n=1+(on.mate?a.mate==='friends'?2:1:0)+(on.kids?(a.ages||[]).filter(y=>y>=9).length:0);return a.huddle?at(d,n*.35+.4,0,1.7):at(d,x,0,z)};
const RED9='#a83a2a';
Object.assign(home,{
share:{on:{co:(q,a)=>guest(a,who((a.me|0)+3,31),2.05,.75),o1:()=>grp(B(6.2,.16,4.2,'white',0,5.2,-.8),B(6.26,.42,.12,'#c98a3a',0,5.36,1.24),B(1.2,.8,1.2,'white',1.7,5.3,-1.6),[-2.2,-1.5].map(x=>B(.5,.45,.5,'grey',x,5.36,-.4))),o2:()=>signAt('셰어하우스',-1.6,5.44,1.34,2.4,.55,'#fff6e4','#b0582a'),

  o3:()=>grp(B(2.6,.04,1,'#b9b4a4',-2.2,0,2),N(14,i=>B(.13,.1,.3,['#a83a2a','#46566b','#f4ebdd','#c98a3a','#26323a','#7f9160','#8c5d8a'][i>>1],-3.25+(i>>1)*.34+(i%2)*.15,.04,1.8+((i>>1)%3)*.2)),B(1.6,.9,.4,'wood',4,0,.6),N(5,i=>B(.22,.34,.3,['#d9a93f','#7fa0a8','#a86a5a','#7f9160','#f4ebdd'][i],3.4+i*.3,.9,.6)))},
 now:{p1:(q,a)=>at(who((a.me|0)+2,42,1),2.75,0,.95)},me:[1.1,0,.8],go:[['co','inl',700],['p1','inl',1100],['me','hop',1700],['o1','pop',2100],['o2','pop',2400]],cam:[[[-2.8,0,-1.6,3.2,2.5,1.2],-.12,.1,0],[[-3.4,0,-2,4.6,6,1.6],-.28,.16,2200]]},
oktop:{on:{pal:(q,a)=>guest(a,who((a.me|0)+3,a.y??30),.95,1.5),o1:()=>grp(B(4.5,.16,3.5,raw('#5f9a78'),0,2.44,-.4),C(.62,.62,1.15,'#d9a93f',-1,2.6,-1,24),C(.64,.5,.16,'#c08f2e',-1,3.75,-1,24),B(1.6,.12,1.5,'conc',-1,2.58,-1),C(.025,.025,1.7,'dark',1.5,2.6,-1.2,6),[0,.3,.6].map(y=>B(.8-y*.6,.03,.03,'dark',1.5,3.6+y,-1.2))),

  o2:()=>grp(B(2.1,.12,1.5,'wood',-3.9,.38,2),[-1,1].flatMap(s=>[-1,1].map(t=>B(.1,.38,.1,'walnut',-3.9+s*.9,0,2+t*.6))),B(.55,.12,.4,'dark',-3.9,.5,2),N(4,i=>B(.12,.03,.2,i%2?'#a85a4a':'#d9a08a',-4.1+i*.13,.63,2)),N(4,i=>grp(B(.5,.3,.35,'#8a4434',-4.9+i*.62,0,-.5),N(4,k=>S(.11,k%2?'#7f9d5a':'#6f9a4f',-5.05+i*.62+k*.1,.42+(k%2)*.12,-.5)),S(.05,'red',-4.85+i*.62,.38,-.3)))),

  o3:()=>grp([2.6,5].map(x=>C(.04,.04,2,'dark',x,0,.5,8)),limb([2.6,1.95,.5],[5,1.95,.5],.012,.012,'dark',4),cloth(3,1.93,.5,'#f4ebdd',.6,.85),cloth(3.7,1.93,.5,RED9,.5,.6),cloth(4.35,1.93,.5,'#46566b',.6,.95))},
 now:{p1:()=>grp(tower(5,5,3,-11,-5,'#d9d3c4'),tower(6,7,3,10.5,-6,'#cdd8d8')).translateY(-8)},me:[-.5,0,1.35],go:[['pal','inl',500],['me','hop',1300],['o3','swing',900],['o2','pop',1700],['o1','pop',1950]],cam:[[[-2.2,0,-1,2.4,2.5,1.8],-.16,.14,0],[[-5.2,-1.6,-1.8,5.3,4.2,3.4],-.32,.24,1900]]},
house:{on:{man:(q,a)=>guest(a,who((a.me|0)+2,42,1),1.75,.8),

  o1:()=>grp(gable('hs',7.4,1.9,4.9,'#3f74a8',2.62,-.8),B(7.5,.12,5,'#335f8a',0,2.56,-.8),at(rot(B(1.7,.05,2,'#d9803a'),0,0,-.475),1.75,3.62,-.1),[[1.3,3.92],[2.2,3.46]].map(([x,y])=>B(.3,.16,.2,'brick',x,y,.6)),B(.45,1,.45,'brick',-2.1,3.4,-1.6)),
  o2:()=>grp(limb([3.5,0,1.7],[2.95,2.9,1.3],.035,.035,'wood',6),limb([4.0,0,1.7],[3.45,2.9,1.3],.035,.035,'wood',6),N(8,i=>{const t=(i+.6)/8.4;return limb([3.5-.55*t,2.9*t,1.7-.4*t],[4-.55*t,2.9*t,1.7-.4*t],.025,.025,'wood',5)}),B(.5,.3,.28,'red',4.55,0,1.9),B(.3,.05,.05,'dark',4.55,.36,1.9)),

  o3:()=>grp(B(2.2,1,.2,'white',-4.9,0,3.6),B(2.3,.1,.32,'brick',-4.9,1,3.6),[-3.7,-2.5].map(x=>B(.22,1.6,.26,'brick',x,0,3.6)),B(1,1.35,.08,'#2f6b4f',-3.1,.05,3.6),B(1.4,.1,.5,'#2f6b4f',-3.1,1.6,3.6),tree(-5.2,.2,3.9,0,2),N(7,i=>S(.12,'#d9702a',-5.9+(i*.53%1.5),2.2+(i*.71%1.3),.75))) },
 now:{p1:()=>grp(N(3,i=>S(.14,'#cfd6d6',2.35+i*.12,2.05+i*.2,-1.9,[1.3,1,1])))},me:[-.5,0,.75],go:[['p1','puff',300],['man','inl',500],['o1','drop',2000],['o2','pop',2500],['o3','pop',2700]],cam:[[[-2.6,0,-1.4,3,2.5,1.1],-.14,.1,0],[[-5.6,0,-2,4.9,4.5,3.8],-.3,.2,2150]]}
});

const old={camper:{go:[['me','hop',250],['old','arrive',120]]},space:{go:[['me','hop',250],['old','rise',120],['old','float',1500]]}};
const row=(n,f)=>N(n,f);

const X=q=>Math.max(.6,q-1.2);
const car={
bus:{now:{p1:q=>grp(C(.05,.05,2.4,'dark',X(q)-3.1,0,5.2,8),B(.55,.55,.06,'#d9a93f',X(q)-3.1,2.2,5.2),B(1.5,.07,.4,'wood',X(q)-4.2,.45,4.6),[-.6,.6].map(d=>B(.08,.45,.3,'dark',X(q)-4.2+d,0,4.6))),p2:q=>grp(row(3,i=>at(who(i+1,[52,33,72][i],i%2),X(q)-3.75-i*.75,0,5.15)))},go:[['car','arrive',250],['p2','hop',1700]],w:[-4.6,2.9,2.6]},
bike:{go:[['car','arrive',150],['me','jump',1500]],w:[-2.1,1.3,1.9]},
used:{now:{p1:q=>grp(N(5,i=>S(.14+i*.06,'#b9b6ae',X(q)-1.95-i*.5,.35+i*i*.1,4.3)))},go:[['car','arrive',150],['car','tremble',1900],['p1','puff',1500]],w:[-3.4,2.7,2]},
sedan:{now:Object.fromEntries([-2,-1,1,2].map((k,i)=>['p'+(i+1),q=>at(CAR.sedan(),X(q)+k*2.2,0,3.2,-PI/2)])),white:1,go:[['car','pop',200],['p2','pop',600],['p3','pop',850],['p1','pop',1100],['p4','pop',1350]],w:[-5.3,5.3,2.2]},
sport:{now:{p1:q=>at(grp(B(1.7,2.44,2,'white',.95,.45,0),B(1.74,.12,2.04,'dark',.95,.35,0),wheel1(.9)),X(q)+2.5,0,4.3)},white:1,go:[['car','zoom',150],['p1','shake',650]],w:[-3,3.4,2.5]},
driver:{now:{p1:q=>B(1.2,.03,2.4,raw('#a83a2a'),X(q)-1.6,0,6.1)},go:[['car','arrive',150],['me','hop',1700]],w:[-3.4,3,1.9]},
yacht:{now:{p1:q=>at(grp(N(5,i=>S(.33,'white',-2+i,.1,1.9,[1.6,.5,.7]))),X(q),0,4.3)},fx:['splash',500],go:[['car','rise',200],['car','swing',1500],['p1','float',300]],w:[-3.1,3.1,6.2]},
jet:{now:{p1:q=>grp(B(1.1,.03,3,raw('#a83a2a'),X(q)-1.7,0,6.3),N(4,i=>B(.7,.18*(i+1),.24,'grey',X(q)-1.7,0,5.5-i*.22)))},go:[['car','land',150],['me','tremble',900]],w:[-3.6,2.8,2.7]}
};
function wheel1(x){return grp([-.8,.8].map(z=>rot(C(.36,.36,.2,'black',x,.18,z,18),PI/2,0,0)))}
return {home,car,old,X,
mate:{solo:{now:{p1:()=>at(PROPS.chicken(),.55,0,1.3,0,1.5)},go:[['p1','drop',500]]}},

wed:{...Object.fromEntries([['hotel',[[-2.7,0,-1.6,2.7,4.3,1.4],.12,.16,0]],['top',[[-3.1,0,-2.6,3.1,6.7,1.6],.08,.13,0]]].map(([v,c])=>[v,{now:{p1:(q,a)=>{const s=SETS[v==='top'?'castle':'hotel'];return grp(B(s.w+1.6,.26,s.d,raw(s.f),0,-.27,0),s.b(a))}},go:[['p1','rise',150],['me','hop',1100]],cam:[c],hide:['home','slab','ground','nook','o1','o2','o3','o4','o9','v1','job','kids','edu','pet','car','pad','old']}])),
 paper:{now:{p1:()=>at(PROPS.paper(),1.9,0,1.2),p2:()=>at(PROPS.meal(),.1,0,1.8,0,1.2)},go:[['p1','drop',300],['p2','pop',900]]}},
kids:{1:{now:{p1:()=>at(cut('gran'),2.75,0,1.5)},go:[['kids','pop',120],['p1','in',250]],say:{gran:'p1'}},0:{now:{p1:()=>at(F.bed('#c98a3a',1.6),.6,0,2.9,-1.2,1.1)},go:[['p1','drop',400]]}},
pet:{horse:{now:{p1:(q,a)=>at(who((a.me|0)+2,42,1),-4.05,0,2.2)},go:[['pet','hop',250],['p1','inl',300]],say:{man:'p1'}},none:{now:{p1:()=>at(grp(F.lamp(),glow(0,1.4,.4,1.2,4)),.6,0,1.6,0,1.25)},go:[['p1','pop',500]]}}}})();

;on3d();