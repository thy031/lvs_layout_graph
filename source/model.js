/* LVS layout graph model (single source of truth). Inverter-like cell: X0 nmos, X1 pmos, 4 layout nets. */
const NETS=['net_vss','net_a','net_y','net_vdd'];
const DEV=[{n:'X0',type:'nmos',pins:['S','G','D'],to:{S:'net_vss',G:'net_a',D:'net_y'}},{n:'X1',type:'pmos',pins:['G','D','S'],to:{G:'net_a',D:'net_y',S:'net_vdd'}}];
const EDGES=[];DEV.forEach((d,di)=>d.pins.forEach(p=>EDGES.push({dev:di,pin:p,net:NETS.indexOf(d.to[p])})));
const GOLD={devices:2,nets:4,edges:6};
const SCHEM_NAMES=['A','Y','VDD','VSS'];           /* schematic names: NOT valid layout nets */
const PINC={G:'#1F5FE0',D:'#EC5C9A',S:'#2DBE7F'};
