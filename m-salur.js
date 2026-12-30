// Sistem salur udara dan komponennya
{
// Kit binaan salur: kepingan logam, bebibir, penyangkut
const kitSalur=K=>{const T=K.T,W=.6,H=.4,S=new T.Group();
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const tex=(n,f,rep,color)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep);t.anisotropy=4;if(color)t.encoding=T.sRGBEncoding;return t};
 const spangle=(lo,hi)=>(g,n)=>{g.fillStyle=`rgb(${hi},${hi},${hi})`;g.fillRect(0,0,n,n);for(let i=0;i<3200;i++){const x=rnd()*n,y=rnd()*n,r=5+rnd()*12,v=lo+rnd()*(hi-lo)|0,a=rnd()*6;g.fillStyle=`rgb(${v},${v+1},${v+3})`;for(const ox of[0,-n,n])for(const oy of[0,-n,n]){if(x+ox<-30||x+ox>n+30||y+oy<-30||y+oy>n+30)continue;g.beginPath();for(let k=0;k<6;k++){const q=a+k*1.047,s=r*(.6+((i*7+k*13)%10)/18);g.lineTo(x+ox+Math.cos(q)*s,y+oy+Math.sin(q)*s)}g.fill()}}};
 const grain=(base,sp,cnt,sz)=>(g,n)=>{g.fillStyle=`rgb(${base})`;g.fillRect(0,0,n,n);for(let i=0;i<cnt;i++){const v=(rnd()-.5)*sp;g.fillStyle=v>0?`rgba(255,255,255,${v})`:`rgba(0,0,0,${-v})`;g.fillRect(rnd()*n,rnd()*n,sz*rnd()+1,sz*rnd()+1)}};
 const brick=(g,n)=>{g.fillStyle='#b9b2a8';g.fillRect(0,0,n,n);const h=n/8,w=n/4;for(let r=0;r<8;r++)for(let c=-1;c<4;c++){const v=rnd()*24|0;g.fillStyle=`rgb(${150+v},${78+v/2|0},${58+v/2|0})`;g.fillRect(c*w+(r%2?w/2:0)+3,r*h+3,w-6,h-6)}};
 const foil=(g,n)=>{g.fillStyle='#808080';g.fillRect(0,0,n,n);for(let i=0;i<260;i++){const x=rnd()*n,y=rnd()*n,a=rnd()*6,l=20+rnd()*60;g.strokeStyle=rnd()>.5?'#ffffff50':'#00000050';g.lineWidth=1+rnd()*4;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}};
 const M=o=>new T.MeshStandardMaterial(o);
 const galv=M({map:tex(512,spangle(198,226),1.3,true),roughnessMap:tex(256,spangle(150,205),1.3),metalness:.62,roughness:.55,side:T.DoubleSide});
 const steel=M({color:0xd3d8dc,metalness:.9,roughness:.36}),dark=M({color:0x33393e,metalness:.55,roughness:.5}),zinc=M({color:0xd9d2b6,metalness:.95,roughness:.28}),
 paint=M({color:0x3f6f8f,metalness:.25,roughness:.5,side:T.DoubleSide}),motor=M({color:0x2d5f9e,metalness:.35,roughness:.45}),white=M({color:0xf1f2f0,metalness:.1,roughness:.42}),
 cloth=M({color:0x2b2d30,roughness:.92,bumpMap:tex(256,grain('128,128,128',.9,9000,4),6),bumpScale:.004,side:T.DoubleSide}),rubber=M({color:0x101112,roughness:.9}),
 wool=M({map:tex(256,grain('226,188,78',.6,7000,5),3,true),roughness:1}),foilM=M({color:0xdfe3e6,metalness:.88,roughness:.34,bumpMap:tex(512,foil,1.5),bumpScale:.012}),
 tape=M({color:0xf4f6f8,metalness:.9,roughness:.2}),wall=M({map:tex(512,brick,1.4,true),roughness:.95}),conc=M({map:tex(256,grain('168,168,163',.35,5000,5),2,true),roughness:.95}),
 brass=M({color:0xd29a2e,metalness:.9,roughness:.3}),red=M({color:0xc4281c,roughness:.5}),blue=M({color:0x1668b5,roughness:.6,side:T.DoubleSide}),
 rod=M({color:0xc6cbcf,metalness:.9,roughness:.35,bumpMap:tex(32,(g,n)=>{g.fillStyle='#fff';g.fillRect(0,0,n,n);g.fillStyle='#000';g.fillRect(0,0,n,n/2)},1),bumpScale:.01});rod.bumpMap.repeat.set(1,60);

 const mesh=(p,g,m,x=0,y=0,z=0,sh=true)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=sh;o.receiveShadow=true;p.add(o);return o};
 const box=(p,m,w,h,d,x,y,z)=>mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z);
 const cyl=(p,m,r,l,x,y,z,ax='y',s=16)=>{const o=mesh(p,new T.CylinderGeometry(r,r,l,s),m,x,y,z);if(ax==='x')o.rotation.z=Math.PI/2;if(ax==='z')o.rotation.x=Math.PI/2;return o};
 const rect=(w,h,r=0)=>{const s=new T.Shape(),x=w/2,y=h/2;if(!r){s.moveTo(-x,-y);s.lineTo(x,-y);s.lineTo(x,y);s.lineTo(-x,y);s.closePath();return s}
  s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-Math.PI/2,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,Math.PI/2);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,Math.PI/2,Math.PI);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,Math.PI,Math.PI*1.5);return s};
 // Bingkai segi empat mengelilingi salur (paksi x)
 const frame=(p,m,x,t,w,h,b,r=0)=>{const s=rect(w+b*2,h+b*2,r);s.holes.push(rect(w,h));const g=new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:6});g.rotateY(Math.PI/2);return mesh(p,g,m,x-t/2,0,0)};
 // Kepingan logam dengan lipatan silang sebenar
 const shell=(p,x0,x1,lift=.011,skip)=>{const P=[],U=[],y=H/2,z=W/2,F=[[[x0,y,z],[x1,y,z],[x1,y,-z],[x0,y,-z],1,1],[[x0,-y,-z],[x1,-y,-z],[x1,-y,z],[x0,-y,z],1,-1],[[x0,-y,z],[x1,-y,z],[x1,y,z],[x0,y,z],2,1],[[x1,-y,-z],[x0,-y,-z],[x0,y,-z],[x1,y,-z],2,-1]];
  F.forEach(([a,b,c,d,ax,s],i)=>{if(i===skip)return;const m=[0,1,2].map(k=>(a[k]+b[k]+c[k]+d[k])/4);m[ax]+=lift*s;for(const[u,v]of[[a,b],[b,c],[c,d],[d,a]])for(const q of[u,v,m]){P.push(...q);U.push(q[0],q[ax===1?2:1])}});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.computeVertexNormals();return mesh(p,g,galv)};
 const bolts=[];const mat4=new T.Matrix4();
 const bolt=(p,x,y,z,ax='x')=>{p.updateMatrixWorld();const m=new T.Matrix4();if(ax==='x')m.makeRotationZ(Math.PI/2);if(ax==='z')m.makeRotationX(Math.PI/2);m.setPosition(x,y,z);bolts.push(m.premultiply(p.matrixWorld))};
 const joint=(p,x)=>{frame(p,steel,x-.014,.014,W,H,.042);frame(p,steel,x+.014,.014,W,H,.042);frame(p,rubber,x,.014,W,H,.034);
  for(const y of[-1,1])for(const z of[-1,1])bolt(p,x,y*(H/2+.022),z*(W/2+.022));for(const z of[-.15,.15])for(const y of[-1,1])bolt(p,x,y*(H/2+.022),z);for(const z of[-1,1])bolt(p,x,0,z*(W/2+.022))};
 const arrow=(p,x,y,z)=>{const s=new T.Shape();[[-.13,-.022],[.03,-.022],[.03,-.06],[.13,0],[.03,.06],[.03,.022],[-.13,.022]].forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));mesh(p,new T.ShapeGeometry(s),blue,x,y,z,false)};

 const hang=(p,x)=>{for(const z of[-.39,.39]){cyl(p,rod,.011,1.2,x,.37,z);for(const y of[-.262,-.2,.885])cyl(p,zinc,.024,.02,x,y,z,'y',6);cyl(p,zinc,.034,.005,x,-.25,z);cyl(p,zinc,.034,.005,x,.9,z)}
  box(p,steel,.06,.006,.92,x,-.212,0);box(p,steel,.006,.045,.92,x-.028,-.232,0);box(p,steel,.006,.045,.92,x+.028,-.232,0);box(p,conc,.32,.14,1.02,x,.98,0)};
 // Penyangkut: rod berulir, besi sokong dan nat
 const finish=()=>{const im=new T.InstancedMesh(new T.CylinderGeometry(.013,.013,.062,6),zinc,bolts.length);bolts.forEach((m,i)=>im.setMatrixAt(i,m));im.castShadow=true;S.add(im)};
 return{W,H,S,tex,spangle,grain,galv,steel,dark,zinc,cloth,rubber,wool,foilM,tape,wall,conc,brass,red,blue,rod,white,motor,paint,mesh,box,cyl,rect,frame,shell,bolts,joint,arrow,hang,bolt,mat4,finish}};
window.kitSalur=kitSalur;
MODELS.salur=K=>{const{T,V,puffs,near,PI}=K,k=kitSalur(K),{W,H,S,tex,galv,steel,dark,zinc,cloth,rubber,wool,foilM,tape,wall,conc,brass,red,blue,rod,white,motor,paint,mesh,box,cyl,rect,frame,shell,bolts,joint,arrow,hang,bolt,mat4,finish}=k,M=o=>new T.MeshStandardMaterial(o);
 const A=new T.Group(),B=new T.Group();S.add(A,B);B.position.set(1.55,0,.55);B.rotation.y=-Math.PI/2;S.updateMatrixWorld(true);

 // Kipas empar dengan motor dan tapak
 {const cx=-3,cy=-.42,s=new T.Shape();s.moveTo(cx+.6,-.2);s.lineTo(cx+.6,.2);s.lineTo(cx,.2);
  for(let i=0;i<=48;i++){const f=i/48,a=(90+f*310)*Math.PI/180,r=.62-f*.22;s.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}s.closePath();
  const hole=new T.Path();hole.absarc(cx,cy,.25,0,Math.PI*2,true);s.holes.push(hole);
  const g=new T.ExtrudeGeometry(s,{depth:.6,bevelEnabled:false,curveSegments:32});mesh(A,g,paint,0,0,-.3);
  const back=mesh(A,new T.CircleGeometry(.26,32),paint,cx,cy,-.29);back.receiveShadow=false;
  mesh(A,new T.TorusGeometry(.26,.028,12,40),steel,cx,cy,.31);
  const n=28,im=new T.InstancedMesh(new T.BoxGeometry(.008,.06,.44),steel,n);for(let i=0;i<n;i++){const a=i/n*Math.PI*2;mat4.makeRotationZ(a+.6);mat4.setPosition(cx+Math.cos(a)*.215,cy+Math.sin(a)*.215,0);im.setMatrixAt(i,mat4)}A.add(im);
  mesh(A,new T.TorusGeometry(.215,.012,8,36),steel,cx,cy,.22);cyl(A,dark,.05,.5,cx,cy,0,'z');
  for(let i=0;i<4;i++){const a=i*Math.PI/4;const b=box(A,steel,.5,.006,.006,cx,cy,.32);b.rotation.z=a}for(const r of[.09,.17])mesh(A,new T.TorusGeometry(r,.004,6,32),steel,cx,cy,.32);
  cyl(A,motor,.15,.36,cx,cy,-.56,'z',28);for(let i=0;i<20;i++){const a=i/20*Math.PI*2,b=box(A,motor,.03,.008,.32,cx+Math.cos(a)*.16,cy+Math.sin(a)*.16,-.56);b.rotation.z=a}cyl(A,dark,.155,.05,cx,cy,-.76,'z',28);box(A,dark,.12,.09,.13,cx,cy+.19,-.56);
  box(A,motor,.3,.03,.34,cx,cy-.18,-.56);box(A,dark,.05,.42,.3,cx-.1,cy-.4,-.56);box(A,dark,.05,.42,.3,cx+.1,cy-.4,-.56);
  for(const z of[-.66,-.24,.24])box(A,dark,1.3,.07,.06,cx,-1.07,z);for(const x of[-.55,.55])box(A,dark,.07,.07,1,cx+x,-1.07,-.2);
  for(const x of[-.55,.55])for(const z of[-.66,.24]){for(let k=0;k<4;k++){const t=mesh(A,new T.TorusGeometry(.04,.009,6,16),zinc,cx+x,-1.12-k*.022,z);t.rotation.x=Math.PI/2}}
  frame(A,steel,-2.4,.016,W,H,.045)}
 // Penyambung lentur: kain hitam berlipat di antara dua jalur logam
 {const P=[],I=[],N=26,per=[];for(let i=0;i<=12;i++)per.push([.5-i/12,.5]);for(let i=1;i<=8;i++)per.push([-.5,.5-i/8]);for(let i=1;i<=12;i++)per.push([-.5+i/12,-.5]);for(let i=1;i<=8;i++)per.push([.5,-.5+i/8]);const U=[];
  for(let i=0;i<=N;i++){const f=i/N,e=Math.sin(f*Math.PI),k=.02*Math.sin(f*Math.PI*9)*e-.018*e;per.forEach(([z,y],j)=>{const w=k+.006*Math.sin(j*1.9+i*.5)*e;P.push(-2.37+f*.24,y*(H+2*w+.01),z*(W+2*w+.01));U.push(f*.3,j/20)})}
  const L=per.length;for(let i=0;i<N;i++)for(let j=0;j<L-1;j++){const a=i*L+j;I.push(a,a+1,a+L,a+1,a+L+1,a+L)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();mesh(A,g,cloth);
  for(const x of[-2.365,-2.135]){frame(A,steel,x,.035,W+.012,H+.012,.006);for(const z of[-.2,0,.2])bolt(A,x,H/2+.014,z,'y');for(const y of[-.1,.1])bolt(A,x,y,W/2+.014,'z')}
  frame(A,steel,-2.1,.016,W,H,.045)}
 shell(A,-2.1,-1.3);joint(A,-1.3);shell(A,-1.3,-.9);joint(A,-.9);arrow(A,-1.7,0,.314);
 // Damper kawalan isi padu
 const blades=[];let lever;
 {shell(A,-.9,-.5,0);joint(A,-.5);for(const y of[-.128,0,.128]){const g=new T.Group();g.position.set(-.7,y,0);box(g,steel,.122,.006,W-.02,0,0,0);box(g,steel,.03,.012,W-.02,0,0,0);cyl(g,zinc,.008,W+.12,0,0,0,'z');A.add(g);blades.push(g);cyl(A,dark,.018,.02,-.7,y,W/2+.01,'z')}
  box(A,zinc,.012,.3,.008,-.745,0,W/2+.03);
  const q=new T.Shape();q.absarc(0,0,.15,-.15,Math.PI/2+.15);q.lineTo(-.03,-.02);const h=new T.Path();h.absarc(0,0,.125,.05,Math.PI/2-.05);h.absarc(0,0,.108,Math.PI/2-.05,.05,true);q.holes.push(h);mesh(A,new T.ExtrudeGeometry(q,{depth:.006,bevelEnabled:false}),zinc,-.7,0,W/2+.036);
  lever=new T.Group();lever.position.set(-.7,0,W/2+.052);box(lever,red,.2,.026,.01,.1,0,0);box(lever,red,.06,.034,.02,.2,0,.004);cyl(lever,dark,.02,.02,0,0,.004,'z',6);cyl(lever,zinc,.014,.03,.117,0,.012,'z');box(lever,zinc,.012,.045,.006,.117,0,.026);A.add(lever)}
 shell(A,-.5,.25);shell(A,.25,1);joint(A,1);frame(A,galv,.25,.02,W,H,.012);arrow(A,-.05,0,.314);
 // Siku berjejari
 {const s=new T.Shape();s.absarc(1,.55,.85,-Math.PI/2,0,false);s.absarc(1,.55,.25,0,-Math.PI/2,true);const g=new T.ExtrudeGeometry(s,{depth:H,bevelEnabled:false,curveSegments:28});g.rotateX(Math.PI/2);mesh(S,g,galv,0,H/2,0)}
 // Penyangkut: rod berulir, besi sokong dan nat
 hang(A,.55);
 joint(B,0);shell(B,0,.3);joint(B,.3);shell(B,.3,.8,0);joint(B,.8);
 // Damper api dalam dinding, jenis tirai dengan pautan boleh lebur
 const cur=[];let link;
 {const s=rect(1.15,1);s.holes.push(rect(W+.05,H+.05));const g=new T.ExtrudeGeometry(s,{depth:.18,bevelEnabled:false});g.rotateY(Math.PI/2);mesh(B,g,wall,.46,0,0);
  for(const x of[.452,.648]){frame(B,steel,x,.006,W+.004,H+.004,.06);for(const z of[-.24,-.08,.08,.24])for(const y of[-1,1])bolt(B,x,y*(H/2+.034),z);for(const y of[-.1,.1])for(const z of[-1,1])bolt(B,x,y,z*(W/2+.034))}
  frame(B,dark,.55,.1,W-.03,H-.03,.013);for(let i=0;i<9;i++)cur.push(box(B,steel,.05,.036,W-.04,.55,0,0));
  link=new T.Group();link.position.set(.55,.075,0);box(link,brass,.006,.06,.03,0,.02,0);box(link,brass,.006,.06,.03,.006,-.02,0);cyl(link,red,.007,.02,.004,0,0,'x');mesh(link,new T.TorusGeometry(.012,.003,6,14),steel,0,-.06,0);B.add(link);
  box(B,red,.09,.05,.004,.73,.1,W/2+.004);box(B,white,.07,.008,.005,.73,.108,W/2+.004);box(B,white,.07,.008,.005,.73,.092,W/2+.004)}
 // Panel akses dengan pintu berengsel
 const door=new T.Group();
 {shell(B,.8,1.4,.008,2);const s=new T.Shape([[.8,-.2],[1.4,-.2],[1.4,.2],[.8,.2]].map(q=>new T.Vector2(...q)));s.holes.push(new T.Path([[.91,-.13],[1.29,-.13],[1.29,.13],[.91,.13]].map(q=>new T.Vector2(...q))));mesh(B,new T.ShapeGeometry(s),galv,0,0,W/2);
  const f=rect(.45,.33);f.holes.push(rect(.37,.25));mesh(B,new T.ExtrudeGeometry(f,{depth:.012,bevelEnabled:false}),steel,1.1,0,W/2);const r=rect(.41,.29);r.holes.push(rect(.38,.26));mesh(B,new T.ExtrudeGeometry(r,{depth:.008,bevelEnabled:false}),rubber,1.1,0,W/2+.012);
  door.position.set(1.325,0,W/2+.03);B.add(door);const dg=new T.ExtrudeGeometry(rect(.43,.31,.012),{depth:.02,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:2});mesh(door,dg,galv,-.225,0,-.008);
  for(const y of[-.1,.1]){cyl(door,zinc,.011,.07,0,y,.008);box(door,zinc,.05,.06,.004,-.025,y,.018)}
  for(const y of[-.09,.09]){cyl(door,dark,.02,.012,-.4,y,.022,'z');box(door,zinc,.07,.018,.01,-.415,y,.032)}
  const c=new T.CatmullRomCurve3([[-.17,-.055,.014],[-.17,-.052,.05],[-.17,0,.058],[-.17,.052,.05],[-.17,.055,.014]].map(q=>new T.Vector3(...q)));for(const x of[-.1,-.13])mesh(door,new T.TubeGeometry(c,20,.007,8),dark,x+.03,0,0)}
 joint(B,1.4);shell(B,1.4,2.3);
 // Penebat gentian kaca berbalut kerajang, hujung dibiarkan nampak
 {const s=rect(W+.13,H+.13,.05);s.holes.push(rect(W+.012,H+.012));const g=new T.ExtrudeGeometry(s,{depth:.68,steps:24,bevelEnabled:false,curveSegments:5});const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(Math.abs(x)>W/2+.03||Math.abs(y)>H/2+.03){const e=1+.02*Math.sin(z/.68*Math.PI*3)**2*Math.min(1,z*20,(.68-z)*20);p.setXY(i,x*e,y*e)}}g.rotateY(Math.PI/2);g.computeVertexNormals();mesh(B,g,[wool,foilM],1.5,0,0);
  for(const x of[1.727,1.953])frame(B,tape,x,.05,W+.128,H+.128,.004,.05)}
 joint(B,2.3);shell(B,2.3,2.52,0);hang(B,2.4);
 // Gril dengan bilah boleh laras
 {frame(B,white,2.53,.018,W-.05,H-.05,.075);frame(B,white,2.545,.014,W-.05,H-.05,.02);for(let i=0;i<10;i++){const b=box(B,white,.045,.005,W-.05,2.52,-.157+i*.035,0);b.rotation.z=-.5}for(const z of[-.17,0,.17])box(B,white,.006,H-.05,.008,2.49,0,z);const d=box(B,rubber,.004,H-.02,W-.02,2.4,0,0);d.material=M({color:0x15181a,roughness:1,side:T.DoubleSide});for(const y of[-1,1])for(const z of[-1,1])cyl(B,zinc,.01,.01,2.542,y*.21,z*.31,'x')}
 finish();

 // Gabungkan bahagian yang tidak bergerak mengikut bahan supaya ringan pada telefon
 {S.updateMatrixWorld(true);const mov=new Set([...blades,lever,link,door,...cur]),by=new Map();
  const walk=o=>{if(mov.has(o))return;if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)){const k=o.material;by.has(k)?by.get(k).push(o):by.set(k,[o])}[...o.children].forEach(walk)};walk(S);
  for(const[m,L]of by){const P=[],N=[],U=[];for(const o of L){let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);for(const v of g.attributes.position.array)P.push(v);for(const v of g.attributes.normal.array)N.push(v);for(const v of g.attributes.uv.array)U.push(v);o.parent.remove(o);o.geometry.dispose()}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));const o=new T.Mesh(g,m);o.castShadow=m!==blue;o.receiveShadow=true;S.add(o)}}
 S.position.y=1.21;
 const Y=1.21,w=(x,y,z)=>V(x,y+Y,z),bw=(s,y,z)=>V(1.55-z,y+Y,.55+s);
 const parts=[[w(-2.25,.2,.2),V(-.25,.5,1),2.7,w(-2.25,0,0)],[w(-1.3,.24,.2),V(-.35,.5,1),2.6,w(-1.3,0,0)],[w(-.6,.03,.38),V(-.3,.3,1),2.4,w(-.7,0,.2)],[w(.55,.6,.39),V(-.35,.12,1),4.4,w(.55,.25,0)],[bw(.66,.24,.1),V(-1,.4,.75),3.5,bw(.6,0,0)],[bw(1.1,0,.36),V(-1,.3,.35),2.7,bw(1.1,0,.2)],[bw(1.85,.27,0),V(-1,.55,.6),3.3,bw(1.85,0,0)],[bw(2.55,-.1,0),V(-.45,.2,1),3,bw(2.5,0,0)]];
 const DV=V(-.62,.55,1),view={aliran:[bw(2.1,0,.3),V(-.8,.3,1),4.6],kualiti:[bw(2.3,.05,.2),V(-.7,.3,1),4],tenaga:[w(-1.3,.12,.1),V(-.35,.4,1),3],selamat:[bw(.6,.05,0),V(-.75,.45,1),3.4],penebat:[bw(1.85,0,.1),V(-1,.5,.6),3.5],selesa:[w(-2.5,-.25,0),V(-.15,.25,1),4.4]};
 let xr=false;const xray=v=>{if(v===xr)return;xr=v;for(const[a,b]of[[galv,.13],[wall,.12]]){a.transparent=v;a.opacity=v?b:1;a.depthWrite=!v;a.needsUpdate=true}S.traverse(q=>{if(q.isMesh&&(q.material===galv||q.material===wall))q.castShadow=!v})};
 const o=[0,0,0],goal=[0,0,0],pose=()=>{blades.forEach((b,i)=>b.rotation.z=(i%2?-1:1)*o[0]*1.45);lever.rotation.z=o[0]*PI/2;cur.forEach((c,i)=>{c.position.y=(.166-i*.0045)*(1-o[1])+(.16-i*.04)*o[1];c.scale.y=.25+.75*o[1]});link.visible=o[1]<.05;door.rotation.y=o[2]*1.9};pose();
 // Kesan apabila penyelenggaraan diabaikan
 const air=puffs(S,46,[0x5aa9e6,0x8cc4ef],(p,f,a,b)=>p.set(1.55+a*.24*(1+f),b*.16-f*.18,3.12+f*1.25),.05,.34,.55),habuk=puffs(S,70,[0x6b5236,0x8a6f4c,0x4c3c2a],(p,f,a,b,c)=>p.set(1.55+a*.26*(1+f*.7),b*.17-f*.25+c*.05,3.12+f*1.2),.03,.26,.8),bocor=puffs(S,60,[0x3f93d8,0x74b6e8],(p,f,a,b)=>p.set(-1.3+a*.05+a*f*.35,.24+f*.62,.12+b*.16),.03,.3,.75),asap=puffs(S,70,[0x3a3d40,0x55595d],(p,f,a,b)=>p.set(1.55+b*.2,-.12+a*.07+f*.16,.75+f*1.7),.06,.34,.7);
 let md='',lv=[0,0,0,0],shake=0;
 const R={G:S,md,dir:DV,parts,zoom:.84,
  mode(m){this.md=md=m;this.view=view[m];lv=[0,0,0,0];o.fill(0);goal.fill(0);pose();S.position.x=0;xray(m==='selamat')},
  op(i){const k={2:0,4:1,5:2}[i];if(k===undefined)return null;goal[k]=goal[k]?0:1;if(k<2)xray(true);return goal[k]},
  on(t,go,dt){let mv=false;if(md==='aliran')goal[0]=go?.85:0;if(md==='selamat')goal[1]=go?.42:0;o.forEach((v,i)=>{if(v!==goal[i]){mv=true;const s=dt*(i===1?2.4:1.5);o[i]=v<goal[i]?Math.min(goal[i],v+s):Math.max(goal[i],v-s)}});if(mv)pose();
   const L=[md==='aliran'?(go?.12:1):0,md==='kualiti'&&go?1:0,md==='tenaga'&&go?1:0,md==='selamat'&&go?1:0];lv=lv.map((v,i)=>{const q=K.near(v,L[i],dt*2.5);return q<.01&&!L[i]?0:q});if(dt||md!=='aliran')air(lv[0],t,md==='aliran'&&go?.12:.5);habuk(lv[1],t,.28);bocor(lv[2],t,.6);asap(lv[3],t,.3);
   shake=md==='selesa'&&go;S.position.x=shake?Math.sin(t*58)*.012:0;S.position.y=Y+(shake?Math.sin(t*71)*.008:0);return mv||shake||lv.some(v=>v>0)}};
 return R};

// Gabungkan jejaring statik ikut bahan
const merge=(T,G,mov=[])=>{G.updateMatrixWorld(true);const inv=G.matrixWorld.clone().invert(),X=new Set(mov),by=new Map(),walk=o=>{if(X.has(o))return;if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)&&!o.userData.skip){by.has(o.material)?by.get(o.material).push(o):by.set(o.material,[o])}[...o.children].forEach(walk)};walk(G);for(const[m,L]of by){if(L.length<2)continue;const P=[],N=[],U=[];for(const o of L){const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(inv.clone().multiply(o.matrixWorld));for(const v of g.attributes.position.array)P.push(v);for(const v of g.attributes.normal.array)N.push(v);if(g.attributes.uv)for(const v of g.attributes.uv.array)U.push(v);else for(let i=0;i<g.attributes.position.count*2;i++)U.push(0);o.parent.remove(o)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));const o=new T.Mesh(g,m);o.castShadow=!m.transparent;o.receiveShadow=true;G.add(o)}};
window.mergeStatic=merge;

// Bilik keratan dengan empat laluan udara
MODELS.bangunan=K=>{const{T,V,PI,M,m,add,cyl,cv,brushed,puffs}=K,G=new T.Group(),bx=(p,mt,w,h,d,x,y,z)=>add(p,new T.BoxGeometry(w,h,d),mt,x,y,z);
 const plaster=M({color:0xe9e6df,roughness:.95}),floorT=cv(512,512,(g,w)=>{g.fillStyle='#b9b3a8';g.fillRect(0,0,w,w);for(let i=0;i<8;i++)for(let j=0;j<8;j++){const v=196+(i*31+j*17)%13;g.fillStyle=`rgb(${v},${v-5},${v-14})`;g.fillRect(i*64+1.5,j*64+1.5,61,61)}},{rep:[3,1.4]}),tile=M({map:floorT,roughness:.6}),brickT=cv(512,512,(g,n)=>{g.fillStyle='#bdb6aa';g.fillRect(0,0,n,n);for(let r=0;r<16;r++)for(let c=-1;c<8;c++){const v=(r*37+c*53+99)%26;g.fillStyle=`rgb(${152+v},${80+v/2|0},${60+v/2|0})`;g.fillRect(c*64+(r%2?32:0)+2,r*32+2,60,28)}},{rep:[1,1]}),brick=M({map:brickT,roughness:.95}),wood=M({color:0xb58a5a,roughness:.7}),seat=M({color:0x3b5f86,roughness:.7});
 bx(G,tile,5.6,.1,2.4,-.35,.05,0);bx(G,plaster,5.6,2.15,.08,-.35,1.17,-1.2);bx(G,brick,.12,2.15,2.4,-3.1,1.17,0).geometry.attributes.uv;bx(G,brick,.12,2.15,1.25,2.42,1.17,-.6);bx(G,plaster,.07,2.15,.9,-.95,1.17,-.75);
 // AHU
 const ahu=M({color:0xd5dbde,metalness:.5,roughness:.45}),A=[-1.75,.62,.05];bx(G,ahu,1.05,.95,1.25,...A);bx(G,m.dark,1.09,.05,1.29,A[0],.13,A[2]);for(const x of[-.26,.26]){bx(G,M({color:0xc4ccd1,metalness:.5,roughness:.4}),.47,.8,.02,A[0]+x,.62,.685);bx(G,m.dark,.03,.14,.03,A[0]+x*.25+(x>0?.06:-.06),.62,.705)}
 const fan=new T.Group();fan.position.set(A[0]+.26,.62,.7);G.add(fan);const g0=add(G,new T.CircleGeometry(.17,40),m.hole,A[0]+.26,.62,.697);for(let i=0;i<6;i++){const b=bx(fan,m.steel,.05,.13,.004,Math.cos(i*PI/3)*.09,Math.sin(i*PI/3)*.09,.004);b.rotation.set(0,.5,i*PI/3-PI/2)}for(const r of[.06,.11,.17])add(G,new T.TorusGeometry(r,.005,6,40),m.steel,A[0]+.26,.62,.715);
 // Empat laluan
 const galvT=cv(256,256,(g,n)=>{g.fillStyle='#c8ccce';g.fillRect(0,0,n,n);for(let i=0;i<900;i++){const v=188+K.rnd()*30|0;g.fillStyle=`rgb(${v},${v+1},${v+3})`;g.beginPath();const x=K.rnd()*n,y=K.rnd()*n;for(let k=0;k<5;k++)g.lineTo(x+Math.cos(k*1.26)*(5+K.rnd()*8),y+Math.sin(k*1.26)*(5+K.rnd()*8));g.fill()}},{rep:[1,1]});
 const C={bekalan:0x1f8fe0,balik:0xff8a1c,segar:0x18a860,ekzos:0xe0332c},L={};for(const k in C)L[k]={mat:M({map:galvT,metalness:.6,roughness:.5}),mk:M({color:C[k],emissive:C[k],emissiveIntensity:.25,roughness:.5}),g:new T.Group(),a:new T.Group()};
 const duct=(k,x0,y0,z0,x1,y1,z1,s=.26,s2=s)=>{const d=[Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0)],i=d.indexOf(Math.max(...d)),D=[s,s2,s].map((v,j)=>j===i?d[j]+s:v);if(i===1){D[0]=s;D[2]=s}bx(L[k].g,L[k].mat,...D,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2);const n=Math.max(1,Math.round(d[i]/.6));for(let j=0;j<=n;j++){const F=D.map((v,q)=>q===i?.025:v+.05),c=[x0+(x1-x0)*j/n,y0+(y1-y0)*j/n,z0+(z1-z0)*j/n];bx(L[k].g,m.steel,...F,...c)}};
 const grill=(p,x,y,z,ry,rx,w=.4,h=.3)=>{const o=new T.Group();o.position.set(x,y,z);o.rotation.set(rx,ry,0);p.add(o);bx(o,m.white,w,.03,.03,0,h/2,0);bx(o,m.white,w,.03,.03,0,-h/2,0);bx(o,m.white,.03,h,.03,w/2,0,0);bx(o,m.white,.03,h,.03,-w/2,0,0);bx(o,m.dark,w,h,.01,0,0,-.02);for(let i=1;i<7;i++){const b=bx(o,m.white,w,.006,.04,0,-h/2+h*i/7,0);b.rotation.x=.6}};
 duct('bekalan',-1.45,1.15,-.45,-1.45,1.85,-.45);duct('bekalan',-1.45,1.85,-.45,1.35,1.85,-.45);for(const x of[.05,1.25]){duct('bekalan',x,1.85,-.45,x,1.62,-.45,.22);grill(L.bekalan.g,x,1.47,-.45,0,PI/2,.42,.42)}
 duct('balik',-1.95,1.15,.35,-1.95,1.85,.35);duct('balik',-1.95,1.85,.35,.55,1.85,.35);duct('balik',.55,1.85,.35,.55,1.62,.35,.22);grill(L.balik.g,.55,1.47,.35,0,PI/2,.42,.42);
 duct('segar',-2.98,.65,.05,-2.35,.65,.05,.36);grill(L.segar.g,-3.18,.65,.05,-PI/2,0,.56,.56);
 // Dapur, tudung dan ekzos
 bx(G,M({color:0xf0eee9,roughness:.5}),.95,.55,.5,1.85,.38,-.9);bx(G,m.dark,.98,.03,.53,1.85,.67,-.9);bx(G,m.steel,.5,.012,.36,1.85,.69,-.9);for(const x of[-.11,.11])add(G,new T.TorusGeometry(.07,.01,8,24),m.dark,1.85+x,.7,-.9).rotation.x=PI/2;cyl(G,m.steel,.085,.08,.1,1.74,.76,-.9);cyl(G,m.dark,.015,.015,.16,1.62,.79,-.9,'x');
 {const g=new T.CylinderGeometry(.2,.46,.24,4,1);g.rotateY(PI/4);add(L.ekzos.g,g,m.satin,1.85,1.28,-.9)}duct('ekzos',1.85,1.45,-.9,1.85,1.85,-.9,.22);duct('ekzos',1.85,1.85,-.9,2.62,1.85,-.9,.22);{const h=bx(L.ekzos.g,m.satin,.22,.03,.36,2.78,1.95,-.9);h.rotation.z=-.7;for(const z of[-.17,.17])bx(L.ekzos.g,m.satin,.16,.2,.015,2.74,1.86,-.9+z)}
 // Meja kelas dan pokok di luar
 for(const x of[-.2,.75]){bx(G,wood,.62,.035,.42,x,.62,.25);for(const a of[-1,1])for(const b of[-1,1])cyl(G,m.dark,.014,.014,.52,x+a*.27,.36,.25+b*.17);bx(G,seat,.32,.035,.3,x,.42,.68);bx(G,seat,.32,.32,.03,x,.62,.84);for(const a of[-1,1])for(const b of[-1,1])cyl(G,m.dark,.011,.011,.32,x+a*.13,.26,.69+b*.12)}
 const leaf=M({color:0x4f8a3a,roughness:.9}),bark=M({color:0x6b4a2e,roughness:.95});for(const[x,z,s]of[[-3.75,-.55,1],[-3.65,.75,.75]]){cyl(G,bark,.035*s,.05*s,.6*s,x,.3*s,z);for(let i=0;i<5;i++)add(G,new T.IcosahedronGeometry(.2*s,2),leaf,x+Math.cos(i*1.3)*.13*s,(.72+(i%3)*.14)*s,z+Math.sin(i*1.3)*.13*s)}
 const path={bekalan:[[-1.45,1.15,-.45],[-1.45,1.85,-.45],[.05,1.85,-.45],[1.25,1.85,-.45],[1.25,1.4,-.45],[1.2,.75,-.2]],balik:[[.5,.8,.35],[.55,1.4,.35],[.55,1.85,.35],[-1.95,1.85,.35],[-1.95,1.1,.35]],segar:[[-3.75,.7,.05],[-3.2,.65,.05],[-2.3,.65,.05]],ekzos:[[1.8,.85,-.9],[1.85,1.4,-.9],[1.85,1.85,-.9],[2.6,1.85,-.9],[3.1,1.6,-.9]]};
 for(const k in L){const l=L[k];mergeStatic(T,l.g);G.add(l.g,l.a);l.c=new T.CurvePath();path[k].slice(1).forEach((q,i)=>l.c.add(new T.LineCurve3(V(...path[k][i]),V(...q))));l.A=[];const n=Math.round(l.c.getLength()/.36);for(let i=0;i<n;i++){const o=new T.Group();const a=new T.Mesh(new T.ConeGeometry(.075,.17,20),l.mk);a.position.y=.05;const b=new T.Mesh(new T.CylinderGeometry(.028,.028,.13,12),l.mk);b.position.y=-.09;o.add(a,b);o.traverse(q=>q.userData.skip=true);l.a.add(o);l.A.push(o)}}
 mergeStatic(T,G,[fan,...Object.values(L).flatMap(l=>[l.g,l.a])]);
 const wasap=puffs(G,30,[0xb9bfc4,0x8f979d],(p,f,a,b)=>p.set(1.74+a*.05*(1+f),.82+f*.55,-.9+b*.06),.04,.2,.5);
 let md='';const up=V(0,1,0);
 return{G,zoom:.86,dir:V(-.32,.42,1),parts:[[V(-1.4,.75,.7),V(-.2,.3,1),4.2,V(-1.6,.8,.3)],[V(.6,1.9,-.3),V(-.2,.5,1),5,V(.2,1.5,-.4)],[V(1.25,1.45,-.4),V(-.2,-.05,1),3.6,V(1.1,1.4,-.4)]],
  mode(k){this.md=md=k;for(const j in L){const l=L[j],s=j===k;l.a.visible=s;l.mat.color.set(s?C[j]:0xffffff);l.mat.transparent=s;l.mat.opacity=s?.42:1;l.mat.depthWrite=!s;l.mat.metalness=s?.1:.6;l.mat.needsUpdate=true}
   this.parts={bekalan:[[V(-1.35,1.1,.6),V(-.2,.3,1),4,V(-1.6,.8,.3)],[V(-.4,1.98,-.35),V(-.2,.4,1),4.6,V(-.2,1.6,-.4)],[V(1.25,1.45,-.3),V(-.2,-.02,1),3.6,V(1.1,1.4,-.4)]],balik:[[V(.55,1.45,.5),V(-.2,0,1),3.4,V(.5,1.4,.35)],[V(-.7,1.98,.45),V(-.2,.4,1),4.6,V(-.7,1.6,.3)],[V(-1.95,1.12,.6),V(-.3,.3,1),4,V(-1.8,.9,.3)]],segar:[[V(-3.18,.8,.2),V(-1,.3,.8),3.4,V(-3.1,.65,.05)],[V(-2.62,.83,.15),V(-.2,.5,1),3.4,V(-2.6,.65,.05)],[V(-1.5,.9,.7),V(-.2,.3,1),4,V(-1.8,.6,.3)]],ekzos:[[V(1.85,1.25,-.6),V(-.2,.05,1),3.2,V(1.85,1.1,-.9)],[V(1.85,1.75,-.78),V(-.1,.3,1),3.2,V(1.95,1.7,-.9)],[V(2.8,1.85,-.75),V(.6,.3,1),3.2,V(2.6,1.8,-.9)]]}[k]||this.parts},
  on(t,go,dt){if(go){fan.rotation.z-=dt*9}const l=L[md];if(l)l.A.forEach((o,i)=>{const f=((go?t*.14:0)+(i+.5)/l.A.length)%1,p=l.c.getPointAt(f);o.position.copy(p);o.quaternion.setFromUnitVectors(up,l.c.getTangentAt(f));o.scale.setScalar(Math.min(1,f*12,(1-f)*12))});wasap(md==='ekzos'&&go?1:0,t,.4);return false}}};

// Salur bulat berpilin
MODELS.bulat=K=>{const{T,V,PI,M,m,add,cyl,spun,cv,rnd}=K,k=kitSalur(K),G=new T.Group(),r=.52,L=3.1,y=1.0;
 const seam=(x,a)=>{let q=(x/.3-a/(2*PI))%1;if(q<0)q+=1;const d=Math.min(q,1-q)*.3;return r+(d<.022?.016*Math.cos(d/.022*PI/2):0)};
 const o=add(G,spun(seam,L,520,72),k.galv,-L/2,y,0);const inn=add(G,spun(()=>r-.012,L,2,48),M({color:0x8d959b,metalness:.7,roughness:.5,side:T.BackSide}),-L/2,y,0);inn.castShadow=false;
 for(const x of[-L/2,L/2]){const t=add(G,new T.TorusGeometry(r,.016,10,72),k.steel,x,y,0);t.rotation.y=PI/2}
 for(const x of[-.95,.95]){const b=add(G,new T.CylinderGeometry(r+.024,r+.024,.09,72,1,true),k.steel,x,y,0);b.rotation.z=PI/2;b.material.side=T.DoubleSide;add(G,new T.BoxGeometry(.09,.16,.05),k.steel,x,y+r+.09,0);cyl(G,k.zinc,.03,.03,.09,x,y+r+.11,.05,'z',6);cyl(G,k.rod,.022,.022,.95,x,y+r+.6,0);cyl(G,k.zinc,.045,.045,.035,x,y+r+.19,0,'y',6);add(G,new T.BoxGeometry(.5,.14,.6),k.conc,x,y+r+1.1,0)}
 const A=[];const mk=M({color:0x1f8fe0,emissive:0x1f8fe0,emissiveIntensity:.2,roughness:.5});for(let i=0;i<9;i++){const g=new T.Group(),a=new T.Mesh(new T.ConeGeometry(.07,.18,20),mk);a.rotation.z=-PI/2;const b=new T.Mesh(new T.CylinderGeometry(.025,.025,.2,12),mk);b.rotation.z=PI/2;b.position.x=-.17;g.add(a,b);g.visible=false;g.traverse(q=>q.userData.skip=true);G.add(g);A.push(g)}
 return{G,dir:V(-.85,.32,1),parts:[[V(.2,y+r*.72,r*.72),V(-.3,.5,1),2.6],[V(-.95,y+r+.1,.05),V(-.4,.3,1),2.8],[V(-L/2,y+.36,.36),V(-1,.15,.5),3]],on(t,go){A.forEach((g,i)=>{const f=(t*.35+(i%3)/3)%1,s=i<3?[0,0]:i<6?[.2,.18]:[-.2,-.18],x=i%3;g.visible=go&&(f<.22||f>.78);g.position.set(-2.2+f*4.4,y+[0,.2,-.2][i/3|0],[0,.12,-.12][i/3|0]);})}}};

// Salur segi empat
MODELS.segiempat=K=>{const{T,V,PI,M}=K,k=kitSalur(K),{S}=k;for(const x of[-1.6,1.6])k.frame(S,k.steel,x,.016,k.W,k.H,.045);for(const[a,b]of[[-1.6,-.6],[-.6,.5],[.5,1.6]])k.shell(S,a,b,.014);k.joint(S,-.6);k.joint(S,.5);for(const x of[-1.1,1.05])k.hang(S,x);k.finish();mergeStatic(T,S);S.position.y=.75;S.scale.setScalar(1.35);
 const mk=M({color:0x1f8fe0,emissive:0x1f8fe0,emissiveIntensity:.2,roughness:.5}),A=[];for(let i=0;i<9;i++){const g=new T.Group(),a=new T.Mesh(new T.ConeGeometry(.05,.14,20),mk);a.rotation.z=-PI/2;const b=new T.Mesh(new T.CylinderGeometry(.018,.018,.16,12),mk);b.rotation.z=PI/2;b.position.x=-.14;g.add(a,b);g.visible=false;g.traverse(q=>q.userData.skip=true);S.add(g);A.push(g)}
 const w=(x,y,z)=>V(x*1.35,y*1.35+.75,z*1.35);return{G:S,dir:V(-.85,.32,1),parts:[[w(-.6,.12,.35),V(-.4,.3,1),2.4],[w(-.05,.02,.31),V(-.2,.25,1),2.8],[w(-1.1,.45,.39),V(-.4,.2,1),3]],on(t,go){A.forEach((g,i)=>{const f=(t*.35+(i%3)/3)%1;g.visible=go&&(f<.2||f>.8);g.position.set(-2.4+f*4.8,[0,.11,-.11][i/3|0],[0,.16,-.16][i/3|0])})}}};

// Lima bahan salur
MODELS.bahan=K=>{const{T,V,PI,M,m,add,spun,bellows,curve,cv,rnd,brushed,cap}=K,k=kitSalur(K),G=new T.Group(),r=.36,L=1.15,X=[-1.9,-.95,0,.95,1.9];
 const flat=(x,mt,dark)=>{const o=add(G,spun(()=>r,L,3,72),mt,x,r+.01,-.55);o.rotation.y=-PI/2;const i=add(G,spun(()=>r-.012,L,2,48),dark,x,r+.01,-.55);i.rotation.y=-PI/2;i.castShadow=false;for(const z of[-.55,L-.55])add(G,new T.TorusGeometry(r-.004,.011,8,72),dark.rim,x,r+.01,z)};
 const mk=(o,c)=>{const a=M({...o,side:T.DoubleSide}),d=M({color:c,metalness:.6,roughness:.55,side:T.DoubleSide});d.rim=a;return[a,d]};
 flat(X[0],...(()=>{const d=M({color:0x8d959b,metalness:.7,roughness:.5,side:T.DoubleSide});d.rim=k.steel;return[k.galv,d]})());
 flat(X[1],...mk({color:0xe9ecee,metalness:.85,roughness:.52,roughnessMap:brushed},0xaeb4b8));flat(X[2],...mk({color:0xc9ccd0,metalness:.95,roughness:.3},0x9aa0a5));
 const fl=k.foilM.clone();fl.side=T.DoubleSide;const c=curve([X[3],r+.01,-.55],[X[3]+.02,r+.01,-.1],[X[3]-.03,r+.01,.3],[X[3]+.05,r+.01,.62]);bellows(G,fl,c,r-.025,.018,24,56);
 const wv=cv(256,256,(g,n)=>{g.fillStyle='#7d8fa3';g.fillRect(0,0,n,n);for(let y=0;y<n;y+=4)for(let x=0;x<n;x+=4){g.fillStyle=(x+y)/4%2?'rgba(255,255,255,.16)':'rgba(0,0,0,.2)';g.fillRect(x,y,4,4)}},{rep:[4,2]}),fb=M({map:wv,roughness:.95,side:T.DoubleSide}),fo=add(G,spun((x,a)=>r+.012*Math.sin(a*9+x*3)*Math.exp(-Math.pow((x-L)*3,2))+.008*Math.sin(x*14+a*2)-.02*Math.max(0,Math.cos(a))*Math.sin(x/L*PI),L,60,96),fb,X[4],r+.01,-.55);fo.rotation.y=-PI/2;for(const s of[-.35,.35])for(let i=0;i<9;i++){const h=add(G,new T.CircleGeometry(.016,14),m.hole,X[4]+Math.sin(s*1.6)*(r+.012),r+Math.cos(s*1.6)*(r+.004)+.01,-.45+i*.115);h.lookAt(X[4]+Math.sin(s*1.6)*5,r+Math.cos(s*1.6)*5,-.45+i*.115)}
 for(const x of X)for(const s of[-1,1]){const b=add(G,new T.BoxGeometry(.05,.07,.9),M({color:0xb58a5a,roughness:.8}),x+s*.27,.035,0)}
 return{G,dir:V(-.2,.62,1),parts:X.map(x=>[V(x,r*2,.35),V(-.25,.5,1),2.5,V(x,r,.1)]),on(){}}};

// Sambungan salur: baik, rosak dan selepas dibaiki
MODELS.sambungan=K=>{const{T,V,PI,M,m,add,cv,puffs,near,plane,rr,slab,sdf,rnd,text}=K,k=kitSalur(K),{S,W,H}=k,Y=.72,s=1.5,G=new T.Group();G.add(S);for(const x of[-1,1])k.frame(S,k.steel,x,.016,W,H,.045);k.shell(S,-1,0,.013);k.shell(S,0,1,.013);k.joint(S,0);for(const x of[-.72,.72]){k.box(S,M({color:0xb58a5a,roughness:.85}),.1,.17,.9,x,-.31,0)}k.finish();mergeStatic(T,S);S.position.y=.6;S.scale.setScalar(s);
 // Kerosakan: kelim retak, gasket terkeluar dan karat
 const bad=new T.Group(),fix=new T.Group();S.add(bad,fix);const zf=W/2+.0135;
 const cr=new T.Shape(),up=[],dn=[];for(let i=0;i<=22;i++){const x=.05+i*.021,w=Math.sin(i/22*PI)*.014+.001;up.push([x,.03+Math.sin(i*1.7)*.008+Math.sin(i*.4)*.018+w]);dn.unshift([x,.03+Math.sin(i*1.7)*.008+Math.sin(i*.4)*.018-w])}[...up,...dn].forEach((q,i)=>i?cr.lineTo(...q):cr.moveTo(...q));add(bad,new T.ShapeGeometry(cr),m.hole,0,0,zf+.004);
 const rust=cv(256,128,(g,w,h)=>{for(let i=0;i<420;i++){const a=rnd(),x=w*(.08+a*.84),y=h*(.5+(rnd()-.5)*.8*Math.sin(a*PI));g.fillStyle=`rgba(${86+rnd()*40|0},${40+rnd()*20|0},${18+rnd()*12|0},${.1+rnd()*.35})`;g.beginPath();g.arc(x,y,2+rnd()*8,0,7);g.fill()}});plane(bad,rust,.56,.3,.28,.03,zf+.002,{alpha:1});
 const gc=K.curve([0,.2,.34],[.01,.12,.35],[-.03,.02,.4],[.02,-.08,.44],[-.02,-.19,.42],[.05,-.26,.47]);add(bad,new T.TubeGeometry(gc,40,.013,8),k.rubber);
 // Pembaikan: mastik dan pita aluminium
 const mg=sdf((x,y,z)=>{const c=.03+Math.sin(x*13)*.015;return(Math.hypot((x-.28)/.3,(y-c)/.075,(z)/.022)-1)*.02+.0022*Math.sin(x*60+y*20)*Math.sin(y*85)},[-.05,-.09,-.004],[.62,.15,.04],.006);const mas=add(fix,mg,M({color:0x74787a,roughness:.75,side:T.DoubleSide}),0,0,zf-.002);
 for(const[z,h,ry]of[[1,H+.11,0],[-1,H+.11,PI]]){const p=add(fix,new T.BoxGeometry(.13,h,.004),k.foilM,0,0,z*(W/2+.046))}for(const y of[-1,1])add(fix,new T.BoxGeometry(.13,.004,W+.096),k.foilM,0,y*(H/2+.046),0);
 // Senarai semak penyelenggaraan
 const cb=new T.Group();cb.position.set(1.0,0,1.28);cb.rotation.y=-.18;G.add(cb);const f=new T.Group();f.rotation.x=-PI/2;cb.add(f);add(f,slab(rr(.86,1.14,.04),.03,.01),M({color:0x7a4f2b,roughness:.7}));plane(f,cv(640,860,(g,w,h)=>{g.fillStyle='#fdfdfa';g.fillRect(0,0,w,h);g.fillStyle='#1b2938';g.font='800 46px Roboto Condensed,Arial Narrow,Arial';g.fillText('JADUAL PEMERIKSAAN',40,80);g.font='500 30px Roboto,Arial';g.fillText('Salur udara, bulanan',40,125);['Periksa sambungan','Bersihkan gril','Bersihkan penapis','Uji putaran damper'].forEach((q,i)=>{const y=220+i*120;g.strokeStyle='#1b2938';g.lineWidth=5;g.strokeRect(40,y-42,52,52);g.font='500 38px Roboto,Arial';g.fillText(q,120,y);g.strokeStyle='#18a860';g.lineWidth=11;g.beginPath();g.moveTo(48,y-20);g.lineTo(62,y-2);g.lineTo(98,y-54);g.stroke();g.fillStyle='#cfd6db';g.fillRect(40,y+34,560,3);g.fillStyle='#1b2938'})}),.76,1.0,0,-.03,.034);add(f,slab(rr(.3,.09,.02),.05,.012),m.steel,0,.52,.03);
 const lk=puffs(S,60,[0x3f93d8,0x74b6e8],(p,q,a,b)=>p.set(.28+a*.2,.03+b*.03+q*.12,.33+q*.62),.02,.24,.75);let md='',lv=0;
 return{G,dir:V(-.3,.45,1),parts:[[V(.42,.66,.5),V(-.1,.25,1),2],[V(0,.55,.65),V(-.3,.25,1),2]],mode(x){this.md=md=x;lv=0;bad.visible=md==='rosak';fix.visible=false;cb.visible=md!=='rosak';this.view=md==='rosak'?[V(.15,.62,.3),V(-.18,.35,1),3.1]:null},on(t,go,dt){if(md==='rosak'){fix.visible=go;bad.visible=!go}const L=md==='rosak'&&!go?1:0;lv=dt?near(lv,L,dt*4):L*.0;if(lv<.01&&!L)lv=0;lk(lv,t,.7);return lv>0}}};
}
