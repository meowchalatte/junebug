// Edit the pop-up titles and text here. The numbers after a text are the dot’s position (% from left, % from top).
const rooms=[
{name:'Bedroom',img:'assets/bedroom.png',things:[
['Round window','About Nari','Narina June Solis, or Nari. A college graduate and café owner who is sociable, independent, spontaneous and ambitious.\nShe knows a lot of people, but only a handful get truly close.',[27,28]],
['Sofa','Things she loves','Café hopping, travel, spontaneous night outs, meeting new people, late-night talks, her closest friends, cats, dressing up, leading projects, being appreciated, paying her own way and trying new things.',[45,78]],
['Basket','Things she dislikes','Being underestimated or micromanaged. Friendliness mistaken for weakness. Broken promises, needless drama, overlooked effort, being treated as unable to decide for herself, and staying in one routine too long.',[18.5,46]],
['Bed','Her personality','Stubborn, resourceful, confident and slightly impulsive. She likes to plan and lead, yet still says yes to surprises and figures it out on the way.',[37,38]]]},
{name:'Living room',img:'assets/living-room.png',things:[
['Sofa','A new chapter','Nari has graduated. Now she is working out what independence, success and adulthood mean to her.',[42,54]],
['Bookshelf','Before the café','Placeholder: write about her childhood, family and school years here.',[11.5,52]],
['Landscape picture','How the café began','Placeholder: what made her decide to open a cat café, and who helped or doubted her?',[20,39]],
['Window','Where she is headed','Financial freedom, a name for herself, travel, a café that lasts, and finding out what she can do outside her comfort zone.\nShe wants a life that feels entirely her own.',[60,35]]]},
{name:'Café',things:[
['Counter','Her cat café','Nari owns a cat café in Salcedo Village, Makati. She hopes to make it something sustainable and memorable.',0],
['Menu board','On the menu','Placeholder: add drinks, pastries and prices.',0],
['Cat','Café cats','Placeholder: add each cat’s name and personality.',0],
['Corkboard','Other work','Placeholder: add events she has organised and other projects.',0]]}];
window.createImageBitmap=undefined;
const $=id=>document.getElementById(id),view=$('view'),V=THREE;
const R=new V.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=V.sRGBEncoding;
const scene=new V.Scene(),cam=new V.PerspectiveCamera(30,1,.1,500);
scene.add(new V.HemisphereLight(0xffffff,0xd9c4b0,1.1));const sun=new V.DirectionalLight(0xfff3e0,.7);sun.position.set(5,10,7);scene.add(sun);
let az=.75,el=.5,zoom=1,start=null,current=0,status='Loading the café…';
let spots=[],model,pz=1,px=0,py=0,pics;
const SPOTS=[[-0.77,1.16,2.05],[1.45,-2.96,3.15],[2.8,-2.83,0.7],[-2.69,-2.98,2.25]];
function draw(){if(!R.domElement.isConnected)return;const w=view.clientWidth,h=view.clientHeight,d=zoom*Math.max(22,22*h/w);R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();cam.position.set(d*Math.sin(az)*Math.cos(el),d*Math.sin(el),d*Math.cos(az)*Math.cos(el));cam.lookAt(0,0,0);R.render(scene,cam);
 spots.forEach((o,k)=>{if(model)o.at=new V.Vector3(...SPOTS[k]);
  o.b.hidden=!o.at;if(o.at){const v=o.at.clone().project(cam);o.b.style.left=(v.x+1)*w/2+'px';o.b.style.top=(1-v.y)*h/2+'px'}})}
function hide(){$('card').hidden=true}
function show(title,text,dot){const c=$('card');c.innerHTML='<button id="close" aria-label="Close">×</button><h2></h2><p></p>';c.querySelector('h2').textContent=title;c.querySelector('p').textContent=text;c.firstChild.onclick=hide;c.hidden=false;
 const r=dot.getBoundingClientRect(),W=document.documentElement.clientWidth,w=c.offsetWidth;let x=r.right+10,y=r.top-20;
 if(x+w>W-8)x=r.left-w-10;if(x<8){x=Math.max(8,Math.min(W-w-8,r.left+r.width/2-w/2));y=r.bottom+10}
 c.style.left=x+scrollX+'px';c.style.top=Math.max(8,y)+scrollY+'px'}
try{new V.GLTFLoader().load('assets/cafe.glb',g=>{const m=g.scene,box=new V.Box3().setFromObject(m),size=box.getSize(new V.Vector3()),k=10/Math.max(size.x,size.y,size.z);m.scale.multiplyScalar(k);m.position.sub(box.getCenter(new V.Vector3()).multiplyScalar(k));scene.add(m);model=m;m.updateMatrixWorld(true);status='';if(current==2){$('hint').textContent='Café: drag to turn, zoom, and tap a dot.';draw()}},undefined,()=>{status='The café model could not load.';if(current==2)$('hint').textContent=status})}catch(e){status='The café model could not load.'}
function place(){if(!pics)return;const m=(pz-1)*view.clientWidth/2,n=(pz-1)*view.clientHeight/2;px=Math.max(-m,Math.min(m,px));py=Math.max(-n,Math.min(n,py));pics.style.transform=`translate(${px}px,${py}px) scale(${pz})`;pics.style.setProperty('--z',pz)}
function go(i){current=i;const r=rooms[i];view.innerHTML='';spots=[];pics=null;pz=1;px=py=0;
 if(r.img){const p=document.createElement('div');p.id='pic';pics=document.createElement('div');pics.className='w';const im=document.createElement('img');im.src=r.img;im.alt=r.name;im.draggable=false;pics.append(im);p.append(pics);view.append(p)}else view.append(R.domElement);
 r.things.forEach(([label,title,text,pos])=>{const d=document.createElement('button');d.setAttribute('aria-label',label);d.title=label;d.onclick=()=>show(title,text,d);
  if(r.img){d.style.left=pos[0]+'%';d.style.top=pos[1]+'%';pics.append(d)}else{d.className='spot';view.append(d);spots.push({b:d})}});
 hide();$('hint').textContent=r.name+': '+(r.img?'zoom or drag, and tap a dot.':status||'drag to turn, zoom, and tap a dot.');if(!r.img)draw()}
$('prev').onclick=()=>go((current+2)%3);$('next').onclick=()=>go((current+1)%3);
const fingers=new Map();
function zoomBy(f){if(pics){pz=Math.max(1,Math.min(4,pz*f));place()}else{zoom=Math.max(.4,Math.min(1.8,zoom/f));draw()}}
view.addEventListener('pointerdown',e=>{if(e.target.tagName!='BUTTON')fingers.set(e.pointerId,[e.clientX,e.clientY])});
addEventListener('pointermove',e=>{const o=fingers.get(e.pointerId);if(!o)return;hide();const dx=e.clientX-o[0],dy=e.clientY-o[1];
 if(fingers.size==2){const q=[...fingers].find(f=>f[0]!=e.pointerId)[1],was=Math.hypot(o[0]-q[0],o[1]-q[1]);if(was)zoomBy(Math.hypot(e.clientX-q[0],e.clientY-q[1])/was)}
 else if(pics){px+=dx;py+=dy;place()}else{az-=dx/200;el=Math.min(1.2,Math.max(.1,el+dy/250));draw()}
 fingers.set(e.pointerId,[e.clientX,e.clientY])});
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>fingers.delete(e.pointerId));
view.addEventListener('wheel',e=>{e.preventDefault();hide();zoomBy(Math.exp(-e.deltaY/600))},{passive:false});
addEventListener('resize',()=>{place();draw()});go(0);
