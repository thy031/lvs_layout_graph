/* ============ LVS layout graph · scenes (1920x1080) ============ */
const PINKS='#EC5C9A',GRN='#2DBE7F',RED='#E5484D',OKG='#16A34A',BLUF='#D6E4FF';
const SC=[];
const mono=(s,x,y,size,fill,o={})=>T(s,x,y,size,fill,Object.assign({w:700,f:'M'},o));
/* Layout graph. g={ox,oy,s}; base coordinates are card-local (card 1330x660).
   o: devs,nets,pins (0..1 reveal), edges (float count visible), names (override net labels), miss (edge idx drawn dashed red), hlNet, hlDev */
const NCX=[160,460,760,1060],NCY=140,DCX=[310,910],DCY=500;
function graph(g,o={}){
  const X=x=>g.ox+g.s*x,Y=y=>g.oy+g.s*y,S=g.s;let out='';
  const dv=o.devs===undefined?1:o.devs,nv=o.nets===undefined?1:o.nets,pv=o.pins===undefined?1:o.pins,ev=o.edges===undefined?0:o.edges;
  const pinPos=(di,p)=>{const d=DEV[di];return[DCX[di]+(d.pins.indexOf(p)-1)*90,DCY-55]};
  /* edges first (under nodes) */
  EDGES.forEach((e,i)=>{const k=clamp(ev-i,0,1);if(k<=0)return;const a=pinPos(e.dev,e.pin),bx=NCX[e.net],by=NCY+31,mx=a[0]+(bx-a[0])*k,my=a[1]+(by-a[1])*k,miss=o.miss===i;
    out+=`<line x1="${f1(X(a[0]))}" y1="${f1(Y(a[1]))}" x2="${f1(X(mx))}" y2="${f1(Y(my))}" stroke="${miss?RED:PINC[e.pin]}" stroke-width="${f1(7*S)}" stroke-linecap="round" ${miss?'stroke-dasharray="14 10"':''} opacity=".9"/>`});
  /* nets */
  NETS.forEach((n,i)=>{const lab=(o.names&&o.names[i])||n,hl=o.hlNet===i,bad=o.badNet===i;
    out+=`<g opacity="${nv}">`+rect(X(NCX[i]-95),Y(NCY-31),190*S,62*S,31*S,bad?'#FFE3E5':YELBG,`stroke="${bad?RED:hl?NAVY:YEL}" stroke-width="${f1((hl?7:4)*S)}"`)+mono(lab,X(NCX[i]),Y(NCY)+9*S,26*S,NAVY,{a:'middle'})+'</g>'});
  /* devices */
  DEV.forEach((d,di)=>{const hl=o.hlDev===di;
    out+=`<g opacity="${dv}">`+rect(X(DCX[di]-150),Y(DCY-55),300*S,110*S,16*S,BLUF,`stroke="${hl?NAVY:BLUE}" stroke-width="${f1((hl?8:5)*S)}"`)+mono(d.n,X(DCX[di]),Y(DCY)+4*S,42*S,NAVY,{a:'middle'})+T(d.type,X(DCX[di]),Y(DCY)+42*S,24*S,GREY,{w:700,a:'middle',f:'M'})+'</g>'});
  /* pins */
  DEV.forEach((d,di)=>d.pins.forEach(p=>{const a=pinPos(di,p);out+=`<g opacity="${pv}">`+circ(X(a[0]),Y(a[1]),22*S,PINC[p],`stroke="#fff" stroke-width="${f1(4*S)}"`)+T(p,X(a[0]),Y(a[1])+9*S,26*S,'#fff',{w:700,a:'middle',f:'M'})+'</g>'}));
  return out}
const G0={ox:110,oy:190,s:1};

/* 0 title */
SC[0]=(t,l)=>{
  let o=FU(l,.2,T('Layout graph',100,430,112,NAVY,{w:700,f:'P'}))+FU(l,.6,rect(104,462,430,12,6,YEL))
   +FU(l,1,TW('Devices joined to nets by pin edges, mirroring the schematic',104,550,780,42,GREY,{lh:56}));
  o+=FU(l,.5,card(950,290,840,540,'#fff',26)+graph({ox:970,oy:300,s:.62},{edges:clamp((l-1.5)*1.6,0,6)}));
  return o}
/* 1 idea: golden counts */
SC[1]=(t,l)=>{
  let o=card(110,190,1330,660,'#fff',24)+graph(G0,{edges:6*ez((l-9)/3)});
  const chip=(i,t0,big,lab,col)=>FU(l,t0,card(1480,230+i*190,350,160,NAVY,22,'')+mono(big,1520,350+i*190-55,76,col)+T(lab,1520,380+i*190-18,30,'#CFE0FF',{w:700,f:'P'}));
  o+=T('GOLDEN',1480,212,24,GREY,{w:700,f:'M'});
  o+=chip(0,1.4,'2','devices',YEL)+chip(1,2.4,'4','nets',YEL)+chip(2,3.4,'6','edges',YEL);
  if(l>6.5)o+=FU(l,6.5,pill('step by step ▶',1480,800,350,YEL,NAVY,28));
  return o}
/* 2 devices */
SC[2]=(t,l)=>{
  const k=ez((l-.8)/1);let o=card(110,190,1330,660,'#fff',24)+graph(G0,{devs:k,nets:0,pins:0,hlDev:l>3.5&&l<6.5?0:(l>=6.5?1:-1)});
  o+=FU(l,1.5,pill('X0 · nmos',110+310-95,772,190,'#DDF8EA',OKG,26)+pill('X1 · pmos',110+910-95,772,190,'#FFE1EE',PINKS,26));
  o+=FU(l,5,note('Two layout devices: an nmos and a pmos.',1480,260,350,32));
  return o}
/* 3 nets */
SC[3]=(t,l)=>{
  let o=card(110,190,1330,660,'#fff',24)+graph(G0,{nets:1,pins:0});
  const n=clamp(Math.floor((l-1.2)/1.6)+1,0,4);
  /* hide nets not yet introduced by overlaying white box */
  o=card(110,190,1330,660,'#fff',24)+graph(G0,{nets:0,pins:0})+NETS.map((nn,i)=>FU(l,1.2+i*1.7,rect(110+NCX[i]-95,190+NCY-31,190,62,31,YELBG,`stroke="${YEL}" stroke-width="4"`)+mono(nn,110+NCX[i],190+NCY+9,26,NAVY,{a:'middle'}))).join('');
  o+=FU(l,1,card(1480,260,350,170,NAVY,20,'')+T('layout nets',1510,320,30,'#CFE0FF',{w:700,f:'P'})+mono(String(n),1510,400,80,YEL));
  return o}
/* 4 pins */
SC[4]=(t,l)=>{
  let o=card(110,190,1330,660,'#fff',24)+graph(G0,{nets:1,pins:ez((l-1)/1.2)});
  o+=FU(l,2.2,card(1480,230,350,330,NAVY,20,'')+T('pins',1510,290,30,'#CFE0FF',{w:700,f:'P'})+mono('G  gate',1510,352,32,'#7FB0FF')+mono('D  drain',1510,408,32,'#FF8CC0')+mono('S  source',1510,464,32,'#6FE3B0')+T('3 per device',1510,520,26,'#CFE0FF',{w:700,f:'P'}));
  if(l>5)o+=FU(l,5,note('Each pin sits on exactly one layout net.',1480,600,350,32));
  return o}
/* 5 edges */
SC[5]=(t,l)=>{
  const n=clamp((l-1.2)/1.1,0,6);
  let o=card(110,190,1330,660,'#fff',24)+graph(G0,{edges:n});
  o+=card(1480,260,350,200,NAVY,20,'')+T('edges',1510,320,30,'#CFE0FF',{w:700,f:'P'})+mono(String(Math.floor(n+.001)),1510,410,90,YEL)+mono('/ 6',1620,410,40,'#CFE0FF');
  if(l>8.2)o+=FU(l,8.2,note('3 pin edges per device, 6 in total.',1480,500,350,32));
  return o}
/* 6 golden */
SC[6]=(t,l)=>{
  let o=card(110,190,1330,660,'#fff',24)+graph(G0,{edges:6});
  const row=(i,t0,k,v)=>FU(l,t0,mono(k,1510,360+i*80,32,'#fff')+mono(v+'  ✓',1790,360+i*80,36,'#7CF0B0',{a:'end'}));
  o+=FU(l,.8,card(1480,230,350,330,NAVY,20,'')+T('GOLDEN',1510,290,30,'#CFE0FF',{w:700,f:'P'}))+row(0,1.6,'devices','2')+row(1,3.2,'edges','6');
  if(l>5)o+=FU(l,5,pill('layout == golden',1480,610,350,'#DDF8EA',OKG,28));
  return o}
/* 7 implement */
SC[7]=(t,l)=>{
  const L=[['g = layout_graph(cell)','nodes: devices + nets, edges: pins',.8],['assert g.device_count == 2','matches GOLDEN devices',3.2],['assert g.edge_count == 6','matches GOLDEN edges',5.4]];
  let o=FU(l,.2,card(110,200,1560,560,NAVY,26,'')+T('implement',160,270,30,'#CFE0FF',{w:700,f:'P'}));
  L.forEach(([c,d,t0],i)=>{const y=380+i*130;o+=FU(l,t0,rect(150,y-58,1480,100,16,'rgba(255,255,255,.08)')+mono((i+1)+'',186,y+8,40,YEL)+mono(c,250,y+8,40,'#fff')+T(d,250,y+44,28,'#CFE0FF'))});
  return o}
/* 8 pitfalls */
SC[8]=(t,l)=>{
  let o=FU(l,.3,card(100,200,860,620,'#fff',24)+rect(100,200,860,10,5,RED)+T('Schematic names on the layout graph',140,268,38,NAVY,{w:700,f:'P'})+TW('layout nets are net_a, net_y ... not A, Y, VDD',140,312,780,28,GREY));
  o+=FU(l,1,graph({ox:135,oy:330,s:.62},{edges:0,names:['VSS','A','Y','VDD'],badNet:1})+pill('wrong names',560,780,220,'#FFE3E5',RED,26));
  o+=FU(l,5.4,card(980,200,840,620,'#fff',24)+rect(980,200,840,10,5,RED)+T('A missing pin edge',1020,268,38,NAVY,{w:700,f:'P'})+TW('X1.S has no edge: edge_count = 5, golden = 6',1020,312,760,28,GREY));
  o+=FU(l,6,graph({ox:1010,oy:330,s:.62},{edges:6,miss:5})+pill('5 ≠ 6',1450,780,160,'#FFE3E5',RED,26));
  return o}
/* 9 your turn */
SC[9]=(t,l)=>{
  let o=FU(l,.3,card(110,210,1260,430,'#fff',24)+rect(110,210,1260,10,5,YEL));
  [['Pick the layout nets',.8],['Connect every pin to its net',1.8],['Check device and edge counts',2.8]].forEach(([c,t0],i)=>{o+=FU(l,t0,check(170,310+i*100,BLUE,28)+T(c,224,324+i*100,40,NAVY,{w:700}))});
  o+=FU(l,4.4,pill('Next: pin / name binding  ▶',110,700,600,YEL,NAVY,32));
  return o}

/* ---- concept strips + "lab next" cues ---- */
const CONCEPT=[null,
 'Layout graph = devices + nets, joined by pin-to-net edges.',
 'A layout device is an instance: X0 (nmos) and X1 (pmos).',
 'Nets are the layout wires: net_a, net_y, net_vss, net_vdd.',
 'Pins: G, D, S. Each pin belongs to exactly one net.',
 'Edge count = pins: 3 per device × 2 devices = 6.',
 'Golden: device_count = 2 and edge_count = 6 must both match.',
 'Build, then assert the counts against the golden.',
 'Use layout names; every pin needs its edge.',null];
const LABAT={3:'Lab 1 next: pick the nets',5:'Lab 2 next: connect the pins',6:'Lab 3 next: check the golden',8:'Lab 4 next: spot the errors'};
SC.forEach((f,i)=>{SC[i]=(t,l)=>{let o=f(t,l);const sl=SL[i],len=sl.e-sl.s;
  if(CONCEPT[i]){const w=Math.min(1450,meas(CONCEPT[i],26,700,'P')+190);
    o+=FU(l,Math.min(1.2,len*.3),card(110,858,w,54,'#fff',16)+rect(110,858,10,54,5,BLUE)+T('CONCEPT',140,892,17,BLUE,{w:700,f:'P'})+T(CONCEPT[i],250,893,26,NAVY,{w:700,f:'P'}))}
  if(LABAT[i]&&l>len-2.2){const w=meas(LABAT[i],26,700,'P')+60;o+=FU(l,len-2.2,rect(1560-w,66,w,48,24,YEL)+T(LABAT[i],1560-w/2,99,26,NAVY,{w:700,a:'middle',f:'P'}))}
  return o}});
