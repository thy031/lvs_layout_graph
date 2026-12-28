/* Labs for LVS layout graph. Canvas 1000x560. model.js: NETS, DEV, EDGES, GOLD, SCHEM_NAMES, PINC */
const NX=[140,400,660,920],NY=120,DX=[270,730],DYC=400;
const pinXY=(di,p)=>[DX[di]+(DEV[di].pins.indexOf(p)-1)*85,DYC-45];
function btn(kit,x,y,w,label,fill,onclick){const g=kit.h('g');g.style.cursor='pointer';kit.h('rect',{x,y,width:w,height:40,rx:20,fill,stroke:'#0A2A66','stroke-width':2},g);const t=kit.h('text',{x:x+w/2,y:y+26,'text-anchor':'middle','font-size':17,'font-weight':700,fill:'#0A2A66'},g);t.textContent=label;g.addEventListener('click',onclick);return g}
function netNode(kit,i,label,o={}){const g=kit.h('g');g.setAttribute('transform',`translate(${NX[i]-90} ${NY-28})`);const r=kit.h('rect',{x:0,y:0,width:180,height:56,rx:28,fill:o.bad?'#FFE3E5':'#FFF6D6',stroke:o.bad?'#E5484D':'#FFC400','stroke-width':4},g);const t=kit.h('text',{x:90,y:35,'text-anchor':'middle','font-size':20,'font-weight':700,'font-family':'monospace',fill:'#0A2A66'},g);t.textContent=label;return g}
function devNode(kit,di){const d=DEV[di];kit.h('rect',{x:DX[di]-140,y:DYC-45,width:280,height:100,rx:14,fill:'#D6E4FF',stroke:'#1F5FE0','stroke-width':4});
 kit.text(DX[di],DYC+10,d.n,{size:30,w:700,a:'middle',fill:'#0A2A66'});kit.text(DX[di],DYC+40,d.type,{size:17,a:'middle',fill:'#5B6F9C'})}
function pinDot(kit,di,p,parent){const g=kit.h('g',{},parent);kit.h('circle',{cx:0,cy:0,r:20,fill:PINC[p],stroke:'#fff','stroke-width':3},g);const t=kit.h('text',{x:0,y:7,'text-anchor':'middle','font-size':20,'font-weight':700,fill:'#fff','font-family':'monospace'},g);t.textContent=p;return g}
function edgeLine(kit,di,p,ni){const a=pinXY(di,p);return kit.h('line',{x1:a[0],y1:a[1],x2:NX[ni],y2:NY+28,stroke:PINC[p],'stroke-width':6,'stroke-linecap':'round',opacity:.9})}

/* ---- Lab 1: pick the layout nets ---- */
const LAB1={at:36.4,title:'Pick the nets',intro:'Click the four layout nets. Devices (X0, X1) and schematic names (A, Y, VDD, VSS) are not layout nets. Then press Check.',
 hint:'Layout nets start with net_ : net_vss, net_a, net_y, net_vdd.',
 build(kit){const toks=['X0','net_a','VDD','net_y','X1','A','net_vss','Y','net_vdd','VSS'],sel=new Set();
  toks.forEach((t,i)=>{const x=40+190*(i%5),y=110+(i<5?0:120),g=kit.h('g');g.style.cursor='pointer';const r=kit.h('rect',{x,y,width:170,height:80,rx:16,fill:'#fff',stroke:'#CFE0FF','stroke-width':4},g);
   const tx=kit.h('text',{x:x+85,y:y+49,'text-anchor':'middle','font-size':24,'font-weight':700,'font-family':'monospace',fill:'#0A2A66'},g);tx.textContent=t;
   g.addEventListener('click',()=>{if(sel.has(t)){sel.delete(t);r.setAttribute('stroke','#CFE0FF');r.setAttribute('fill','#fff')}else{sel.add(t);r.setAttribute('stroke','#FFC400');r.setAttribute('fill','#FFF6D6')}})});
  kit.text(40,70,'Which tokens are layout nets?',{size:22,w:700});
  btn(kit,40,370,140,'Check','#DDF8EA',()=>{const bad=[...sel].filter(t=>!NETS.includes(t)),miss=NETS.filter(n=>!sel.has(n));
   if(!bad.length&&!miss.length){kit.say('Correct: four layout nets. They match the golden net count of 4.','ok');kit.done();return}
   const b=bad[0];kit.say(b?(SCHEM_NAMES.includes(b)?b+' is a schematic name, not a layout net.':b+' is a device, not a net.'):'Not yet: '+miss.length+' layout net(s) still missing.','bad')})}};

/* ---- Lab 2: connect every pin to its net ---- */
const LAB2={at:56.4,title:'Connect the pins',intro:'Drag each pin (G, D, S) onto the layout net it sits on. Table: X0 nmos S=net_vss G=net_a D=net_y. X1 pmos G=net_a D=net_y S=net_vdd.',
 hint:'Gates of both devices share net_a, drains share net_y. Only the sources differ: net_vss for X0, net_vdd for X1.',
 build(kit){NETS.forEach((n,i)=>netNode(kit,i,n));DEV.forEach((d,di)=>devNode(kit,di));let n=0;const cnt=kit.text(40,520,'edges: 0 / 6',{size:22,w:700,fill:'#0A2A66'});
  DEV.forEach((d,di)=>d.pins.forEach(p=>{const h=kit.h('g'),dot=pinDot(kit,di,p,h);const a=pinXY(di,p);
   kit.drag(h,{x:a[0],y:a[1],onDrop(x,y){let ni=-1;NETS.forEach((nn,i)=>{if(Math.abs(x-NX[i])<95&&Math.abs(y-NY)<50)ni=i});
    if(ni<0){kit.say('Drop the pin on a net node at the top.','bad');return false}
    if(NETS[ni]!==d.to[p]){kit.say(d.n+'.'+p+' does not sit on '+NETS[ni]+'. Check the table.','bad');return false}
    edgeLine(kit,di,p,ni);kit.lock(h,true);n++;cnt.textContent='edges: '+n+' / 6';kit.say(d.n+'.'+p+' \u2192 '+NETS[ni]+' ('+n+' of 6)','ok');if(n===6){kit.say('All six pin edges built: edge_count = 6 matches the golden.','ok');kit.done()}return{snap:[a[0],a[1]]}}})}))}};

/* ---- Lab 3: which graphs match the golden? ---- */
const TH=[{dev:2,e:[[0,0],[0,1],[0,2],[1,1],[1,2],[1,3]],ok:1,why:''},
 {dev:2,e:[[0,0],[0,1],[0,2],[1,1],[1,2]],why:'only 5 edges: one pin edge is missing.'},
 {dev:3,e:[[0,0],[0,1],[0,2],[1,1],[1,2],[1,3],[2,1],[2,2],[2,0]],why:'3 devices and 9 edges: an extra device.'},
 {dev:2,e:[[0,3],[0,1],[0,2],[1,1],[1,2],[1,0]],ok:1,mirror:1,why:''}];
const LAB3={at:65.4,title:'Check the golden',intro:'GOLDEN: device_count = 2 and edge_count = 6. Select every graph that matches (there are two), then press Check.',
 hint:'Count the device boxes and the lines. The mirrored drawing still has 2 devices and 6 edges.',
 build(kit){const sel=new Set();
  TH.forEach((t,i)=>{const x=30+240*i,y=70;const g=kit.h('g');g.style.cursor='pointer';const frame=kit.h('rect',{x,y,width:220,height:300,rx:16,fill:'#fff',stroke:'#CFE0FF','stroke-width':4},g);
   const nx=j=>x+30+j*53,dxs=t.dev===3?[x+55,x+110,x+165]:[x+70,x+150];
   t.e.forEach(([d,n])=>{kit.h('line',{x1:dxs[d]+(n%2?6:-6),y1:y+210,x2:nx(n),y2:y+70,stroke:'#7FA6F5','stroke-width':3},g)});
   [0,1,2,3].forEach(j=>kit.h('circle',{cx:nx(j),cy:y+70,r:13,fill:'#FFF6D6',stroke:'#FFC400','stroke-width':3},g));
   dxs.forEach(cx=>kit.h('rect',{x:cx-24,y:y+210,width:48,height:34,rx:8,fill:'#D6E4FF',stroke:'#1F5FE0','stroke-width':3},g));
   const tt=kit.h('text',{x:x+110,y:y+284,'text-anchor':'middle','font-size':18,'font-weight':700,fill:'#0A2A66'},g);tt.textContent='Graph '+(i+1);
   g.addEventListener('click',()=>{if(sel.has(i)){sel.delete(i);frame.setAttribute('stroke','#CFE0FF')}else{sel.add(i);frame.setAttribute('stroke','#FFC400')}})});
  kit.text(30,50,'nodes: devices (boxes) and nets (circles). Lines are pin edges.',{size:16,fill:'#5B6F9C'});
  btn(kit,30,420,140,'Check','#DDF8EA',()=>{const wrong=[...sel].find(i=>!TH[i].ok),miss=TH.findIndex((t,i)=>t.ok&&!sel.has(i));
   if(wrong!==undefined){kit.say('Graph '+(wrong+1)+': '+TH[wrong].why,'bad');return}
   if(miss>=0){kit.say('Not complete: another graph also has 2 devices and 6 edges.','bad');return}
   kit.say('Graphs 1 and 4 match: 2 devices, 6 edges. Layout differences do not matter, counts and connections do.','ok');kit.done()})}};

/* ---- Lab 4: spot the two errors ---- */
const LAB4={at:86.5,title:'Spot the errors',intro:'This layout graph has two mistakes. Click each one: a wrong net name, and a pin with no edge.',
 hint:'One net uses a schematic name. One pin on X1 has no line to a net.',
 build(kit){const names=['net_vss','net_a','Y','net_vdd'];let f1=0,f2=0;
  EDGES.forEach((e,i)=>{if(i!==5)edgeLine(kit,e.dev,e.pin,e.net)});
  names.forEach((n,i)=>{const g=netNode(kit,i,n,{bad:0});g.style.cursor='pointer';g.addEventListener('click',()=>{if(i===2){if(!f1){f1=1;g.firstChild.setAttribute('fill','#FFE3E5');g.firstChild.setAttribute('stroke','#E5484D');kit.say('Found: Y is the schematic name. The layout net is net_y.','ok')}if(f1&&f2)kit.done()}else kit.say(n+' is a valid layout net.','bad')})});
  DEV.forEach((d,di)=>devNode(kit,di));
  DEV.forEach((d,di)=>d.pins.forEach(p=>{const a=pinXY(di,p),h=kit.h('g');h.setAttribute('transform',`translate(${a[0]} ${a[1]})`);pinDot(kit,di,p,h);h.style.cursor='pointer';
   h.addEventListener('click',()=>{if(di===1&&p==='S'){if(!f2){f2=1;kit.h('circle',{cx:0,cy:0,r:30,fill:'none',stroke:'#E5484D','stroke-width':4,'stroke-dasharray':'6 5'},h);kit.say('Found: X1.S has no edge to net_vdd, so edge_count is 5, not 6.','ok')}if(f1&&f2){kit.say('Both found: wrong net name and a missing pin edge.','ok');kit.done()}}else kit.say(d.n+'.'+p+' has its edge.','bad')})}));
  kit.text(40,520,'edges drawn: 5',{size:20,w:700,fill:'#E5484D'})}};
const LABS=[LAB1,LAB2,LAB3,LAB4];
