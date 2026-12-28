const DUR=94;
const SL=[
 {s:0,e:7,title:'Layout graph'},
 {s:7,e:18,title:'The idea'},
 {s:18,e:27,title:'Devices'},
 {s:27,e:37,title:'Nets'},
 {s:37,e:47,title:'Pins'},
 {s:47,e:57,title:'Edges'},
 {s:57,e:66,title:'Golden'},
 {s:66,e:76,title:'Implement track'},
 {s:76,e:87,title:'Pitfalls'},
 {s:87,e:DUR,title:'Your turn'}];
const CAP=[
[0.8,6.4,"Layout graph. A layout graph mirrors the schematic: devices joined to nets by pin edges."],
[7.6,12.5,"The golden answer for our cell: two devices, four nets, six edges."],
[13,17.4,"Build it step by step, then check it against the golden."],
[18.6,26.2,"Devices: the layout has two. X0 is an nmos, and X1 is a pmos."],
[27.6,35.4,"Nets: four layout nets, net_a, net_y, net_vss and net_vdd."],
[37.6,45.6,"Pins: each device has gate, drain and source pins, and each pin sits on a layout net."],
[47.6,56,"Edges: every pin connects to its net, three per device, so six edges in total."],
[57.6,64.8,"Golden: device count is two and edge count is six. Both must match."],
[66.6,75.2,"In code: build the layout graph, assert two devices, and assert six edges."],
[76.6,81.5,"Pitfall one: use layout net names, not the schematic names."],
[82,86.4,"Pitfall two: a missing pin edge leaves the count at five."],
[87.6,93.4,"Your turn: build the graph and check the golden. Next: pin and name binding."]];
const BUB=[[1,"Hi! I'm Pip!",'h'],[7.8,'Golden counts','h'],[13.2,'Step by step','h'],[18.8,'Two devices','h'],[27.8,'Four nets','h'],[37.8,'G, D, S pins','h'],[47.8,'Pin to net','h'],[57.8,'2 and 6','h'],[66.8,'Two asserts','h'],[76.8,'Use layout names','w'],[82.2,'Missing edge!','w'],[87.8,'Next: binding','h']];
