import { useState, useCallback, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════════════════════
// MISSIONBUILT DEPLOYMENTS — v6.1
// Full FBO ops: towing workflow, ramp tasks, expanded quick actions, checklists, timers, GPS
// ═══════════════════════════════════════════════════════════════════════════

const LIGHT={navy:"#0018C7",navyDark:"#000E7A",navyDeep:"#001052",bg:"#ECEEF2",white:"#F7F7F9",card:"#F7F7F9",border:"#DDE1EA",borderLight:"#E8EBF0",gold:"#B8941F",goldBg:"#FDF8E8",text:"#1A2035",textDim:"#5A6478",textMuted:"#8C95A8",green:"#16A34A",greenBg:"#ECFDF5",amber:"#D97706",amberBg:"#FFFBEB",red:"#DC2626",redBg:"#FEF2F2",blue:"#2563EB",blueBg:"#EFF6FF",purple:"#7C3AED",purpleBg:"#F5F3FF",orange:"#EA580C",orangeBg:"#FFF7ED"};
const DARK={navy:"#4D6AFF",navyDark:"#3A52CC",navyDeep:"#0D1533",bg:"#141824",white:"#1C2235",card:"#1C2235",border:"#2A3148",borderLight:"#252D42",gold:"#D4A82A",goldBg:"#2A2517",text:"#E2E6F0",textDim:"#9DA3B8",textMuted:"#6B7290",green:"#22C55E",greenBg:"#14261A",amber:"#F59E0B",amberBg:"#2A2210",red:"#EF4444",redBg:"#2A1414",blue:"#60A5FA",blueBg:"#141E2E",purple:"#A78BFA",purpleBg:"#1E1630",orange:"#FB923C",orangeBg:"#2A1E14"};
let C=LIGHT;

const Icon=({name,size=18,color=C.textDim,style:sx,...p})=>{const d={fuel:"M3 3h12v13H3V3zm2-2v2m8 0V1m2 5h2v6h-2l-1 3H4l-1-3H1V6h2m4 4h4",lav:"M12 2a3 3 0 00-3 3v3H7V5a5 5 0 0110 0v3h-2V5a3 3 0 00-3-3zM5 10h14l-1 10H6L5 10z",gpu:"M2 7h4v10H2V7zm6-4h4v14H8V3zm6 2h4v12h-4V5zM1 17h22",water:"M12 2L6 12a6 6 0 1012 0L12 2z",hangar:"M2 20V8l10-6 10 6v12M6 20v-6h4v6m4 0v-8h4v8",ice:"M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07",coffee:"M18 8h2a2 2 0 010 4h-2M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zm0-4h16",newspaper:"M4 2h12a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 00-2-2zm0 0a2 2 0 00-2 2v14a2 2 0 002 2m2-14h8m-8 4h8m-8 4h4",wash:"M12 2v4M4 8l2 2m12-2l-2 2M3 14h18M5 18h14M7 22h10",tow:"M5 17a2 2 0 100-4 2 2 0 000 4zm10 0a2 2 0 100-4 2 2 0 000 4zM3 15h2m10 0h2m-7 0V9m-4 0h8l2-4H6l2 4",marshal:"M12 2a3 3 0 110 6 3 3 0 010-6zm-4 8h8l1 12H7l1-12zm3-1v13m2-13v13",plane:"M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z",planeIn:"M2 12h6m-2-2l2 2-2 2M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z",planeOut:"M16 12h6m-2-2l2 2-2 2M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z",clock:"M12 2a10 10 0 100 20 10 10 0 000-20zm0 4v6l4 2",user:"M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 3a4 4 0 110 8 4 4 0 010-8z",check:"M20 6L9 17l-5-5",search:"M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",star:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",grid:"M3 3h7v7H3V3zm11 0h7v7h-7V3zM3 14h7v7H3v-7zm11 0h7v7h-7v-7z",list:"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",zap:"M13 2L3 14h9l-1 8 10-12h-9l1-8z",car:"M5 17a2 2 0 100-4 2 2 0 000 4zm10 0a2 2 0 100-4 2 2 0 000 4zM3 11l2-6h14l2 6M3 11h18v4H3v-4z",plus:"M12 5v14M5 12h14",pause:"M6 4h4v16H6V4zm8 0h4v16h-4V4z",play:"M5 3l14 9-14 9V3z",helpCircle:"M12 2a10 10 0 100 20 10 10 0 000-20zm0 14h.01M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3",mapPin:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1118 0z M12 7a3 3 0 100 6 3 3 0 000-6z",x:"M18 6L6 18M6 6l12 12",alert:"M12 2L2 22h20L12 2zm0 7v5m0 3h.01",clipboard:"M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2M9 2h6a1 1 0 011 1v1a1 1 0 01-1 1H9a1 1 0 01-1-1V3a1 1 0 011-1z",timer:"M12 2v4m0 12v4M2 12h4m12 0h4M12 8a4 4 0 100 8 4 4 0 000-8z",chevUp:"M18 15l-6-6-6 6",chevDown:"M6 9l6 6 6-6",settings:"M12 15a3 3 0 100-6 3 3 0 000 6z",camera:"M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2zM12 17a5 5 0 100-10 5 5 0 000 10z",image:"M21 15l-5-5L5 21M3 3h18v18H3V3zm5 5a2 2 0 100-4 2 2 0 000 4z",truck:"M1 3h15v13H1V3zm15 8h4l3 3v5h-7v-8zM5.5 21a2.5 2.5 0 100-5 2.5 2.5 0 000 5zm11 0a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",broom:"M12 2v8m-4 2l4-2 4 2-1 3H9l-1-3zm-2 5h8l1 7c0 1-2 2-5 2s-5-1-5-2l1-7z",trash2:"M3 6h18M8 6V4h8v2m-9 0v12h10V6",gate:"M3 3v18m18-18v18M7 12h10M3 8h4m10 0h4M3 16h4m10 0h4",cone:"M12 2l6 16H6L12 2zM4 22h16",moon:"M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z",sun:"M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41M12 6a6 6 0 100 12 6 6 0 000-12z"};return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" style={sx} {...p}><path d={d[name]||d.plane}/></svg>};

const SVC={fuel:{label:"Fuel (Jet-A)",icon:"fuel",color:C.amber},lav:{label:"Lav Service",icon:"lav",color:C.blue},gpu:{label:"GPU",icon:"gpu",color:C.purple},water:{label:"Potable Water",icon:"water",color:C.blue},hangar:{label:"Hangar",icon:"hangar",color:C.textDim},ice:{label:"Ice & Catering",icon:"ice",color:C.green},coffee:{label:"Coffee/Refreshments",icon:"coffee",color:C.gold},newspaper:{label:"Newspapers",icon:"newspaper",color:C.textDim},wash:{label:"Windshield Wash",icon:"wash",color:C.blue},tow:{label:"Tow",icon:"tow",color:C.amber},terminal_ride:{label:"Terminal Ride",icon:"car",color:C.green},marshal_in:{label:"Marshal In",icon:"marshal",color:C.green},marshal_out:{label:"Marshal Out",icon:"marshal",color:C.amber}};

const CHECKLISTS={fuel:["Verify tail number matches work order","Verify placard states correct fuel type","Confirm FSII requirement — if pilots available","Verify fuel quantity requested — if pilots available","Ground aircraft before connecting","Check panel — if applicable","Disconnect nozzle — if single point","Replace caps and close panels (overwing: ensure FWD faces front of A/C)","Remove grounding","Fill out clipboard"],lav:["Verify aircraft tail number","Locate lav service panel","PPE — gloves and apron","Connect dump hose securely","Open valve — begin dump","If fill: connect fill hose, add specified gal back in","Close valve, disconnect, wipe area clean","Verify no leaks"],gpu:["Verify aircraft tail number","Position GPU near aircraft","Confirm voltage/frequency compatible","Connect GPU cable to receptacle","Power on — verify stable output","Turn on if aircrew is ready for start"],water:["Verify aircraft tail number","Locate potable water panel","Connect potable water hose","Fill to level / top off","Disconnect, close panel","Check for leaks"],marshal_in:["Verify arriving tail number","Confirm assigned spot is clear","Position — visible to pilot","Guide to stop point","Signal engines safe to shut down","Chock wheels"],marshal_out:["Verify departing tail number","Ramp area clear","Remove chocks","Signal clear to start engines","Guide to taxiway","Hand off"],terminal_ride:["Verify PAX count & tail","Vehicle clean and fueled","Drive to aircraft/terminal","Assist with luggage","All PAX accounted for"],ice:["Verify tail number","Prepare items","Deliver to cabin","Confirm with crew"],coffee:["Prepare beverages","Deliver to cabin/lounge","Confirm order correct"],wash:["Verify tail number","Use approved solution","Clean — no streaks","Inspect for damage"],hangar:["Verify tail & hangar assignment","Confirm space clear","Position aircraft","Chock & secure"],newspaper:["Gather publications","Deliver to cabin"]};

// ─── TOW CHECKLIST (separate, more detailed) ───────────────────────────────
const TOW_CHECKLIST = [
  { text: "Brakes off placard showing / pilot confirmed", hasNA: true },
  { text: "Torque links disconnected", hasNA: false },
  { text: "Propeller covers attached", hasNA: true },
  { text: "Tow bar attached — pin locked & verified", hasNA: false },
  { text: "Wheel chocks removed from current position", hasNA: false },
  { text: "Wing walkers in position and confirmed", hasNA: false },
  { text: "Path clear — no vehicles, equipment, or debris", hasNA: false },
  { text: "Tow at safe speed — monitor wingtips", hasNA: false },
  { text: "Arrived at destination — chock wheels", hasNA: false },
  { text: "Tow bar removed — aircraft secured", hasNA: false },
];

const TF_OPTS=[{v:"arrival",l:"On Arrival"},{v:"departure",l:"Before Dep"},{v:"asap",l:"ASAP"},{v:"tonight",l:"Tonight"},{v:"before_1800",l:"Before 1800"},{v:"before_2000",l:"Before 2000"},{v:"no_rush",l:"No Rush"},{v:"custom",l:"Custom Time"}];
const STATUS={pending:{bg:C.bg,text:C.textMuted,dot:C.textMuted,l:"Pending"},claimed:{bg:C.blueBg,text:C.blue,dot:C.blue,l:"Claimed"},in_progress:{bg:C.amberBg,text:C.amber,dot:C.amber,l:"In Progress"},paused:{bg:C.orangeBg,text:C.orange,dot:C.orange,l:"Paused"},assist:{bg:C.redBg,text:C.red,dot:C.red,l:"Needs Assist"},complete:{bg:C.greenBg,text:C.green,dot:C.green,l:"Complete"}};
const FS={inbound:{l:"Inbound",c:C.blue,bg:C.blueBg,i:"planeIn"},on_ramp:{l:"On Ramp",c:C.green,bg:C.greenBg,i:"plane"},departing:{l:"Departing",c:C.amber,bg:C.amberBg,i:"planeOut"},overnight:{l:"Overnight",c:C.purple,bg:C.purpleBg,i:"hangar"}};

const TECHS=[{id:"lt1",name:"Marcus R.",ini:"MR",zone:"North Ramp - Position 1"},{id:"lt2",name:"Jake T.",ini:"JT",zone:"Transient Parking - East"},{id:"lt3",name:"Devon S.",ini:"DS",zone:"North Ramp - Position 3"},{id:"lt4",name:"Brianna K.",ini:"BK",zone:"FBO Front Apron"},{id:"lt5",name:"Carlos M.",ini:"CM",zone:"South Ramp - Position 2"}];

const ALL_LOCATIONS=["North Ramp 1","North Ramp 2","North Ramp 3","South Ramp 1","South Ramp 2","South Ramp 3","Main Apron A","Main Apron B","Main Apron C","Transient East","Transient West","Heavy Pad","FBO Front","Hangar 1","Hangar 2","Hangar 3"];

const TOW_LOCATIONS=[
  {v:"north_ramp_1",l:"North Ramp - Position 1"},
  {v:"north_ramp_2",l:"North Ramp - Position 2"},
  {v:"north_ramp_3",l:"North Ramp - Position 3"},
  {v:"south_ramp_1",l:"South Ramp - Position 1"},
  {v:"south_ramp_2",l:"South Ramp - Position 2"},
  {v:"south_ramp_3",l:"South Ramp - Position 3"},
  {v:"main_apron_a",l:"Main Apron - Row A"},
  {v:"main_apron_b",l:"Main Apron - Row B"},
  {v:"main_apron_c",l:"Main Apron - Row C"},
  {v:"transient_east",l:"Transient Parking - East"},
  {v:"transient_west",l:"Transient Parking - West"},
  {v:"heavy_pad",l:"Heavy Aircraft Pad"},
  {v:"fuel_island",l:"Fuel Island / Farm"},
  {v:"wash_rack",l:"Wash Rack"},
  {v:"run_up",l:"Run-Up Area"},
  {v:"taxiway_alpha",l:"Taxiway Alpha Hold"},
  {v:"fbo_front",l:"FBO Front Apron"},
  {v:"maintenance",l:"Maintenance Area"},
  {v:"hangar_1",l:"Hangar 1"},
  {v:"hangar_2",l:"Hangar 2"},
  {v:"hangar_3",l:"Hangar 3"},
];

const fmtLoc=c=>c||"—";

// ─── RAMP TASKS merged into QUICK_ACTIONS ─────────────────────────────────

// ─── FLIGHT DATA ───────────────────────────────────────────────────────────
const mkS=(id,type,detail,tf,st,as,ex={})=>({id,type,detail,timeframe:tf,status:st,assignee:as,startedAt:st==="in_progress"?Date.now()-300000:null,elapsed:st==="complete"?Math.floor(Math.random()*600+120):0,paused:false,checksDone:st==="complete"?Array.from({length:(CHECKLISTS[type]||[]).length},(_,i)=>i):st==="in_progress"?Array.from({length:Math.floor((CHECKLISTS[type]||[]).length*.7)},(_,i)=>i):[],
...ex});

const makeFlights=()=>[
  {id:"f1",tail:"N523CP",type:"Gulfstream G650",status:"inbound",eta:"1430",location:"North Ramp 2",pilot:"Capt. Reynolds",paxArr:6,paxDep:4,depDate:"21 MAR",depTime:"0800",onlineTime:"0745",loyalty:"Contract",notes:"VIP client — 3rd visit this month",hangarReq:true,hangarPriority:1,
    services:[mkS("s1","fuel","750 gal, +FSII","arrival","pending",null,{fuelAmt:"750 gal",fsii:"+FSII"}),mkS("s2","lav","Dump & Fill — 3 gal back in","arrival","pending",null,{lavMode:"dump_fill",lavBackIn:"3"}),mkS("s3","gpu","GPU on at 1430","arrival","pending",null,{gpuTime:"1430"}),mkS("s4","water","Top off potable","tonight","pending",null),mkS("s5","ice","Ice + 6 waters + fruit tray","departure","pending",null),mkS("s6","hangar","Hangar 1 — overnight","tonight","pending",null),mkS("s37","marshal_in","Marshal to North Ramp 2","arrival","pending",null),mkS("s38","terminal_ride","6 PAX to terminal","arrival","pending",null)]},
  {id:"f2",tail:"N891TH",type:"Bombardier Global 7500",status:"on_ramp",eta:"1115",location:"North Ramp 1",pilot:"Capt. Okonkwo",paxArr:4,paxDep:4,depDate:"20 MAR",depTime:"1800",onlineTime:"1745",loyalty:"Tenant",notes:"Contract client — fuel discount",hangarReq:false,hangarPriority:0,
    services:[mkS("s7","fuel","Top Off, +FSII","asap","in_progress","lt1",{fuelAmt:"Top Off",fsii:"+FSII"}),mkS("s8","lav","Dump only","arrival","complete","lt3",{lavMode:"dump",lavBackIn:null}),mkS("s9","coffee","Fresh coffee to cabin","asap","claimed","lt4"),mkS("s10","wash","Windshield wash","before_1800","pending",null),mkS("s11","newspaper","WSJ, FT, local","departure","pending",null)]},
  {id:"f3",tail:"N456WR",type:"Cessna Citation X",status:"departing",eta:"1200",location:"South Ramp 2",pilot:"Capt. Walsh",paxArr:2,paxDep:2,depDate:"20 MAR",depTime:"1600",onlineTime:"1545",loyalty:"Transient",notes:"Depart ASAP — crew in lounge",hangarReq:false,hangarPriority:0,
    services:[mkS("s12","fuel","Panel Set, -FSII","asap","complete","lt2",{fuelAmt:"Panel Set",fsii:"-FSII"}),mkS("s13","lav","Dump & Fill — 1 gal","departure","complete","lt3",{lavMode:"dump_fill",lavBackIn:"1"}),mkS("s14","tow","Tow Hangar 2 → South Ramp 2","asap","in_progress","lt5"),mkS("s39","marshal_out","Marshal out","departure","pending",null),mkS("s40","terminal_ride","2 PAX from terminal","departure","complete","lt4")]},
  {id:"f4",tail:"N172KL",type:"Dassault Falcon 8X",status:"inbound",eta:"1545",location:"Main Apron A",pilot:"Capt. Dubois",paxArr:8,paxDep:6,depDate:"23 MAR",depTime:"1000",onlineTime:"0945",loyalty:"Contract",notes:"International — customs",hangarReq:true,hangarPriority:2,
    services:[mkS("s15","fuel","900 gal, +FSII","arrival","pending",null,{fuelAmt:"900 gal",fsii:"+FSII"}),mkS("s16","lav","Dump & Fill — 4 gal","arrival","pending",null,{lavMode:"dump_fill",lavBackIn:"4"}),mkS("s17","gpu","GPU 1545 — APU issue","arrival","pending",null,{gpuTime:"1545"}),mkS("s18","water","Full potable","arrival","pending",null),mkS("s19","ice","Ice, 8 waters, snacks","tonight","pending",null),mkS("s20","coffee","Espresso","tonight","pending",null),mkS("s21","hangar","Hangar 1 — 3 nights","tonight","pending",null),mkS("s41","marshal_in","Marshal to Main Apron A","arrival","pending",null),mkS("s42","terminal_ride","8 PAX — customs","arrival","pending",null)]},
  {id:"f5",tail:"N334JP",type:"Embraer Phenom 300",status:"overnight",eta:"0930",location:"Hangar 2",pilot:"Capt. Park",paxArr:3,paxDep:3,depDate:"22 MAR",depTime:"1100",onlineTime:"1045",loyalty:"None",notes:"Extended stay",hangarReq:false,hangarPriority:0,
    services:[mkS("s22","fuel","Top Off, -FSII","before_1800","claimed","lt2",{fuelAmt:"Top Off",fsii:"-FSII"}),mkS("s23","hangar","Hangar 2 — extended","no_rush","complete","lt1"),mkS("s24","wash","Full wash","before_2000","pending",null)]},
  {id:"f6",tail:"N778AM",type:"Pilatus PC-24",status:"departing",eta:"1700",location:"South Ramp 1",pilot:"Capt. Mendez",paxArr:2,paxDep:2,depDate:"20 MAR",depTime:"1730",onlineTime:"1715",loyalty:"Contract",notes:"Quick turn — 45 min max",hangarReq:false,hangarPriority:0,
    services:[mkS("s25","fuel","350 gal, +FSII","asap","in_progress","lt5",{fuelAmt:"350 gal",fsii:"+FSII"}),mkS("s26","lav","Dump only — if time","departure","pending",null,{lavMode:"dump",lavBackIn:null}),mkS("s27","ice","2 bags ice + waters","asap","claimed","lt4"),mkS("s43","marshal_out","Marshal out","departure","pending",null)]},
  {id:"f7",tail:"N205RC",type:"Hawker 800XP",status:"inbound",eta:"1615",location:"Heavy Pad",pilot:"Capt. Chen",paxArr:5,paxDep:3,depDate:"21 MAR",depTime:"1400",onlineTime:"1345",loyalty:"Transient",notes:"First visit — great impression",hangarReq:true,hangarPriority:3,
    services:[mkS("s28","fuel","600 gal, -FSII","arrival","pending",null,{fuelAmt:"600 gal",fsii:"-FSII"}),mkS("s29","lav","Dump & Fill — 2 gal","arrival","pending",null,{lavMode:"dump_fill",lavBackIn:"2"}),mkS("s30","gpu","GPU 1615","arrival","pending",null,{gpuTime:"1615"}),mkS("s31","coffee","Coffee + snacks","arrival","pending",null),mkS("s32","wash","Windshield wash","tonight","pending",null),mkS("s44","marshal_in","Marshal to Heavy Pad","arrival","pending",null),mkS("s45","terminal_ride","5 PAX to terminal","arrival","pending",null)]},
  {id:"f8",tail:"N610BV",type:"Challenger 350",status:"on_ramp",eta:"1245",location:"North Ramp 3",pilot:"Capt. Brooks",paxArr:6,paxDep:6,depDate:"21 MAR",depTime:"0900",onlineTime:"0845",loyalty:"Tenant",notes:"Based tenant — home pricing",hangarReq:true,hangarPriority:4,
    services:[mkS("s33","fuel","Top Off, +FSII — Resident","before_1800","pending",null,{fuelAmt:"Top Off",fsii:"+FSII"}),mkS("s34","lav","Dump only","asap","complete","lt1",{lavMode:"dump",lavBackIn:null}),mkS("s35","water","Potable top off","before_1800","in_progress","lt3"),mkS("s36","hangar","Hangar 2 — overnight","tonight","pending",null),mkS("s46","newspaper","WSJ + USA Today","departure","pending",null)]},
];

const QUICK_ACTIONS=[
  {cat:"Marshalling",items:[
    {id:"qa1",l:"Marshal In",i:"marshal",c:C.green},
    {id:"qa2",l:"Marshal Out",i:"marshal",c:C.amber},
    {id:"qa3",l:"Marshal Out with GPU",i:"gpu",c:C.purple},
  ]},
  {cat:"GPU",items:[
    {id:"qa4",l:"GPU Stage",i:"gpu",c:C.purple},
    {id:"qa5",l:"GPU On",i:"gpu",c:C.green},
  ]},
  {cat:"Fuel",items:[
    {id:"qa7",l:"Fuel Service",i:"fuel",c:C.gold},
    {id:"qa8",l:"Fuel Truck Staging",i:"truck",c:C.amber},
    {id:"qa30",l:"Truck Top-Off",i:"truck",c:C.amber},
  ]},
  {cat:"Services",items:[
    {id:"qa9",l:"Lav Service",i:"lav",c:C.blue},
    {id:"qa11",l:"Windshield Wash",i:"wash",c:C.blue},
    {id:"qa12",l:"Coffee Delivery",i:"coffee",c:C.gold},
    {id:"qa13",l:"Ice Delivery",i:"ice",c:C.green},
    {id:"qa14",l:"Newspaper Delivery",i:"newspaper",c:C.textDim},
  ]},
  {cat:"Ground Ops",items:[
    {id:"qa15",l:"Chocks & Cones",i:"cone",c:C.green},
    {id:"qa17",l:"Operate Gate",i:"gate",c:C.navy},
    {id:"qa19",l:"Move Vehicle",i:"car",c:C.purple},
    {id:"qa20",l:"Move Equipment",i:"tow",c:C.purple},
    {id:"qa31",l:"Cleaning Ramp",i:"broom",c:C.blue},
    {id:"qa32",l:"Taking Trash",i:"trash2",c:C.textDim},
    {id:"qa33",l:"Sweeping FOD",i:"broom",c:C.green},
    {id:"qa34",l:"Ramp Inspection Walk",i:"search",c:C.navy},
  ]},
  {cat:"Transport",items:[
    {id:"qa21",l:"Terminal Drop-Off",i:"car",c:C.blue},
    {id:"qa22",l:"Terminal Pick-Up",i:"car",c:C.green},
    {id:"qa27",l:"Hotel Run",i:"car",c:C.purple},
  ]},
  {cat:"Hangar",items:[
    {id:"qa23",l:"Hangar Doors Open",i:"hangar",c:C.navy},
    {id:"qa24",l:"Hangar Doors Close",i:"hangar",c:C.navy},
  ]},
  {cat:"Other",items:[
    {id:"qa99",l:"Miscellaneous",i:"clipboard",c:C.textDim,hasMemo:true},
  ]},
];

// ─── HELPERS ───────────────────────────────────────────────────────────────
const gt=id=>TECHS.find(t=>t.id===id);
const gtl=tf=>{const opt=TF_OPTS.find(o=>o.v===tf);if(opt)return opt.l;if(/^\d{4}$/.test(tf))return tf;return tf};
const cbs=(fl,st)=>fl.reduce((n,f)=>n+f.services.filter(s=>s.status===st).length,0);
const fmtS=s=>{const m=Math.floor(s/60);return`${m}:${String(s%60).padStart(2,"0")}`};
const getEl=sv=>{if(sv.status==="complete"||sv.paused)return sv.elapsed;if(sv.startedAt)return sv.elapsed+Math.floor((Date.now()-sv.startedAt)/1000);return 0};

// ─── SHARED STYLES ─────────────────────────────────────────────────────────
const bdg=(bg,c)=>({display:"inline-flex",alignItems:"center",gap:4,padding:"3px 9px",borderRadius:6,background:bg,color:c,fontSize:11,fontWeight:600});
const dt2=c=>({width:7,height:7,borderRadius:"50%",background:c,flexShrink:0});
const bt=(bg,c)=>({padding:"7px 14px",borderRadius:8,background:bg,color:c,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,display:"inline-flex",alignItems:"center",gap:5});
const btSm=(bg,c)=>({...bt(bg,c),padding:"5px 10px",fontSize:11});
const chp2=()=>({padding:"4px 9px",borderRadius:5,background:C.bg,border:`1px solid ${C.border}`,color:C.textDim,fontSize:11,fontWeight:500});
const av2=bg=>({width:26,height:26,borderRadius:"50%",background:bg||C.navy,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,color:C.white,flexShrink:0});
const sl2=()=>({background:C.white,color:C.text,border:`1px solid ${C.border}`,borderRadius:6,padding:"5px 8px",fontSize:12,cursor:"pointer",outline:"none"});
const cardS=()=>({background:C.white,borderRadius:10,padding:"12px 14px",marginBottom:6,border:`1px solid ${C.border}`});

// ─── CUSTOM DROPDOWN (no parent re-render can close it) ─────────────────
function Drop({value,onChange,options,placeholder,disabled,style:sx}){
  const[open,setOpen]=useState(false);
  const ref=useRef(null);
  useEffect(()=>{if(!open)return;const h=e=>{if(ref.current&&!ref.current.contains(e.target))setOpen(false)};document.addEventListener("mousedown",h);return()=>document.removeEventListener("mousedown",h)},[open]);
  const sel=options.find(o=>o.v===value);
  return (
    <div ref={ref} style={{position:"relative",display:"inline-block",...(sx||{})}}>
      <div onClick={()=>{if(!disabled)setOpen(!open)}} style={{...sl2(),display:"flex",alignItems:"center",justifyContent:"space-between",gap:6,minWidth:0,cursor:disabled?"not-allowed":"pointer",opacity:disabled?.5:1,background:C.white,userSelect:"none",...(sx||{})}}>
        <span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",color:sel?C.text:C.textMuted,fontSize:12}}>{sel?sel.l:placeholder||"Select..."}</span>
        <span style={{fontSize:8,color:C.textMuted,flexShrink:0}}>{open?"▲":"▼"}</span>
      </div>
      {open&&<div style={{position:"absolute",top:"100%",left:0,marginTop:2,background:C.white,border:`1px solid ${C.border}`,borderRadius:8,boxShadow:"0 8px 24px rgba(0,0,0,0.12)",zIndex:999,maxHeight:220,overflowY:"auto",minWidth:"100%",width:"max-content",maxWidth:320}}>
        {options.map(o=>(
          <div key={o.v} onClick={()=>{onChange(o.v);setOpen(false)}} style={{padding:"7px 10px",fontSize:12,cursor:"pointer",color:o.v===value?C.navy:C.text,fontWeight:o.v===value?700:400,background:o.v===value?C.bg:"transparent",borderBottom:`1px solid ${C.borderLight}`,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}
            onMouseEnter={e=>{e.currentTarget.style.background=C.bg}}
            onMouseLeave={e=>{e.currentTarget.style.background=o.v===value?C.bg:"transparent"}}
          >{o.l}</div>
        ))}
      </div>}
    </div>
  );
}

// ─── SELF-UPDATING TIMER (no global re-render needed) ───────────────────
function LiveTimer({startedAt,elapsed,status,paused}){
  const[,setT]=useState(0);
  useEffect(()=>{if(status!=="in_progress"||paused)return;const id=setInterval(()=>setT(t=>t+1),1000);return()=>clearInterval(id)},[status,paused]);
  const el=status==="complete"||paused?elapsed:startedAt?elapsed+Math.floor((Date.now()-startedAt)/1000):0;
  if(!el&&status!=="in_progress")return null;
  const run=status==="in_progress"&&!paused;
  return <span style={{...bdg(run?C.amberBg:status==="complete"?C.greenBg:C.orangeBg,run?C.amber:status==="complete"?C.green:C.orange),fontFamily:"monospace",fontSize:13,fontWeight:700,letterSpacing:1}}><Icon name="timer" size={12} color={run?C.amber:status==="complete"?C.green:C.orange}/>{fmtS(el)}</span>;
}

// ─── ACTIVE TASK CARD (self-updating, with pause/assist/complete buttons) ──
function ActiveTaskCard({task,onPause,onAssist,onComplete,onAircraftChange,onCustomAircraftChange,flights}){
  const[,setT]=useState(0);
  useEffect(()=>{const id=setInterval(()=>setT(t=>t+1),1000);return()=>clearInterval(id)},[]);
  const el=Math.floor((Date.now()-task.startedAt)/1000);
  const acFlights=flights||[];
  return (
    <div style={{...cardS(),background:C.white,position:"relative",paddingBottom:14}}>
      <div style={{display:"flex",alignItems:"flex-start",gap:8,marginBottom:8}}>
        <div style={{width:34,height:34,borderRadius:6,background:`${task.color}12`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name={task.icon} size={16} color={task.color}/></div>
        <div style={{flex:1}}>
          <div style={{fontSize:13,fontWeight:700,color:C.text}}>{task.label}</div>
          <div style={{fontSize:11,color:C.textDim}}>{task.tail}</div>
        </div>
        <span style={{...bdg((task.paused===true)?C.orangeBg:C.amberBg,(task.paused===true)?C.orange:C.amber),fontFamily:"monospace",fontSize:12,fontWeight:700}}><Icon name="timer" size={11} color={(task.paused===true)?C.orange:C.amber}/>{fmtS(el)}</span>
      </div>
      {task.type==="quick"&&(
        <div style={{marginBottom:10}}>
          <label style={{fontSize:10,color:C.textMuted,fontWeight:600,textTransform:"uppercase",display:"block",marginBottom:4}}>Aircraft</label>
          <Drop value={task.aircraftId||""} onChange={onAircraftChange} options={[{v:"",l:"(No A/C)"},...acFlights.map(f=>({v:f.id,l:f.tail+" — "+f.type}))]} placeholder="(No A/C)" style={{width:"100%"}}/>
          {task.aircraftId==="custom"&&<input type="text" placeholder="or other tail number" value={task.customTail||""} onChange={e=>onCustomAircraftChange(e.target.value)} style={{...sl2(),width:"100%",marginTop:6}}/>}
        </div>
      )}
      <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
        <button onClick={()=>onPause()} style={btSm((task.paused===true)?C.amber:C.orange,C.white)}><Icon name={(task.paused===true)?"play":"pause"} size={11} color={C.white}/>{(task.paused===true)?"Resume":"Pause"}</button>
        <button onClick={()=>onAssist()} style={btSm(C.red,C.white)}><Icon name="helpCircle" size={11} color={C.white}/>Assist</button>
        <button onClick={()=>onComplete()} style={btSm(C.green,C.white)}><Icon name="check" size={11} color={C.white}/>Complete</button>
      </div>
    </div>
  );
}

// ─── DISCLAIMER TEXT ────────────────────────────────────────────────────
const DISCL="This application is a non-production demonstration environment created for conceptual evaluation only. It is not connected to any live operational, dispatch, fueling, customer, or company systems. Any aircraft identifiers, schedules, assignments, checklists, fuel loads, or records displayed are fictitious, simulated, or illustrative only and must not be used for real-world operational decision-making. This demo does not contain or rely on internal company data, production records, or live system integrations.";

// ─── SPLASH SCREEN (requires acknowledgment) ───────────────────────────
const SplashScreen=({onDone})=>{const[fade,setFade]=useState(false);const dismiss=()=>{setFade(true);setTimeout(onDone,600)};return (
  <div style={{position:"fixed",inset:0,zIndex:9999,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:`linear-gradient(145deg, ${C.navyDeep} 0%, ${C.navy} 50%, ${C.navyDark} 100%)`,opacity:fade?0:1,transition:"opacity 0.6s ease-out",pointerEvents:fade?"none":"all"}}>
    <div style={{width:80,height:80,background:`linear-gradient(135deg,${C.navy},${C.gold})`,borderRadius:20,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:40,color:C.white,boxShadow:"0 8px 40px rgba(0,0,0,0.4)",marginBottom:24,animation:"splashPulse 1.5s ease-in-out infinite"}}>M</div>
    <div style={{fontSize:28,fontWeight:800,letterSpacing:6,color:C.white,textTransform:"uppercase",marginBottom:4}}>MissionBuilt</div>
    <div style={{fontSize:14,color:C.gold,letterSpacing:8,textTransform:"uppercase",marginBottom:32}}>Deployments</div>
    <div style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:12,padding:"20px 28px",maxWidth:560,margin:"0 24px 28px",textAlign:"center"}}>
      <div style={{fontSize:13,fontWeight:700,color:C.gold,letterSpacing:2,textTransform:"uppercase",marginBottom:12}}>Simulation / Proof of Concept Only</div>
      <div style={{fontSize:11,color:"rgba(255,255,255,0.55)",lineHeight:1.7}}>{DISCL}</div>
    </div>
    <button onClick={dismiss} style={{background:`linear-gradient(135deg,${C.gold},#D4A82A)`,color:C.navyDeep,border:"none",borderRadius:10,padding:"12px 36px",fontSize:14,fontWeight:700,cursor:"pointer",letterSpacing:1,textTransform:"uppercase",boxShadow:"0 4px 20px rgba(184,148,31,0.4)"}}>I Understand</button>
    <style>{`@keyframes splashPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}`}</style>
  </div>)};

// ─── PERSISTENT WATERMARK (always visible, non-blocking) ────────────────
const PersistentWatermark=({bottomOffset=0})=>(<div style={{position:"fixed",bottom:bottomOffset,left:0,right:0,zIndex:48,pointerEvents:"none",display:"flex",justifyContent:"center",padding:"4px 16px",background:"linear-gradient(transparent, rgba(0,14,122,0.08) 40%, rgba(0,14,122,0.15))"}}>
  <div style={{background:"rgba(0,16,82,0.88)",backdropFilter:"blur(8px)",borderRadius:"8px 8px 0 0",padding:"5px 20px",display:"flex",alignItems:"center",gap:8,boxShadow:"0 -2px 12px rgba(0,0,0,0.1)"}}>
    <span style={{fontSize:9,fontWeight:700,color:"rgba(255,255,255,0.5)",letterSpacing:2,textTransform:"uppercase"}}>Simulation / Proof of Concept</span>
    <span style={{width:1,height:10,background:"rgba(255,255,255,0.15)"}}/>
    <span style={{fontSize:8,color:"rgba(255,255,255,0.35)"}}>Not connected to live systems — all data is fictitious</span>
  </div>
</div>);

// ═══════════════════════════════════════════════════════════════════════════
export default function MissionBuiltOps(){
  const[splashDone,setSplashDone]=useState(false);
  const[darkMode,setDarkMode]=useState(false);
  C=darkMode?DARK:LIGHT;
  const[view,setView]=useState("dispatch");
  const[sidebarOpen,setSidebarOpen]=useState(true);
  const[flights,setFlights]=useState(makeFlights);
  const[selFlight,setSelFlight]=useState("f1");
  const[mTab,setMTab]=useState("tasks");
  const[curTech,setCurTech]=useState("lt2");
  const[toast,setToast]=useState(null);
  const[searchQ,setSearchQ]=useState("");
  const[filterSt,setFilterSt]=useState("all");
  const[qAircraft,setQAircraft]=useState("");
  const[clModal,setClModal]=useState(null);
  const[taskFilter,setTaskFilter]=useState("all");
  const[gpsOpen,setGpsOpen]=useState(false);
  const[dispTab,setDispTab]=useState("services");
  const[towOpen,setTowOpen]=useState(false);
  const[activeQAs,setActiveQAs]=useState([]);
  const[qaPickerOpen,setQaPickerOpen]=useState(null);
  const[qaPickerAC,setQaPickerAC]=useState("");
  const[qaPickerCustom,setQaPickerCustom]=useState("");
  const[notifications,setNotifications]=useState([]);
  const[assistAlert,setAssistAlert]=useState(null);
  const[assignResponses,setAssignResponses]=useState({});
  const[towCustomAC,setTowCustomAC]=useState("");
  const[qaPickerMemo,setQaPickerMemo]=useState("");
  const[messages,setMessages]=useState([{id:1,from:"dispatch",to:"lt2",text:"Jake — heads up, N523CP VIP inbound 1430, priority service",time:"1400"},{id:2,from:"lt2",to:"dispatch",text:"Copy, I'll be ready at L23",time:"1402"},{id:3,from:"dispatch",to:"all",text:"Reminder: FOD walk at 1500 today",time:"1345"}]);
  const[msgTo,setMsgTo]=useState("dispatch");
  const[msgText,setMsgText]=useState("");
  const[shiftData,setShiftData]=useState(TECHS.map(t=>({...t,onShift:true,startTime:"0600",endTime:"1800"})));
  const[shiftOpen,setShiftOpen]=useState(false);
  const[svcNotes,setSvcNotes]=useState({});
  const[noteViewSvc,setNoteViewSvc]=useState(null);

  // Tow form state
  const[towAircraft,setTowAircraft]=useState("");
  const[towFrom,setTowFrom]=useState("");
  const[towTo,setTowTo]=useState("");
  const[towWalkers,setTowWalkers]=useState([]);
  const[towCustomWalker,setTowCustomWalker]=useState("");
  const[towChecks,setTowChecks]=useState(TOW_CHECKLIST.map(()=>({done:false,na:false})));
  const[towPhotos,setTowPhotos]=useState([]);
  const[towStarted,setTowStarted]=useState(false);
  const[towStartTime,setTowStartTime]=useState(null);

  const[rampLogs,setRampLogs]=useState([]);

  const[log,setLog]=useState([
    {t:"1422",x:"Marcus R. started fuel N891TH — Top Off +FSII"},
    {t:"1418",x:"Devon S. completed lav N891TH — Dump only"},
    {t:"1410",x:"Carlos M. began tow N456WR from Hangar 2 to South Ramp 2"},
    {t:"1355",x:"Jake T. completed fuel N456WR — Panel Set -FSII"},
    {t:"1342",x:"Brianna K. claimed coffee N891TH"},
    {t:"1330",x:"Front desk added N523CP — ETA 1430, North Ramp 2"},
  ]);

  const sToast=useCallback(m=>{setToast(m);setTimeout(()=>setToast(null),2500)},[]);
  const addLog=useCallback(x=>{const now=new Date();const t=`${String(now.getHours()).padStart(2,"0")}${String(now.getMinutes()).padStart(2,"0")}`;setLog(p=>[{t,x},...p].slice(0,50))},[]);
  const upSvc=useCallback((fId,sId,u)=>{setFlights(p=>p.map(f=>f.id===fId?{...f,services:f.services.map(s=>s.id===sId?{...s,...u}:s)}:f))},[]);
  const upFlight=useCallback((fId,u)=>{setFlights(p=>p.map(f=>f.id===fId?{...f,...u}:f))},[]);

  const claimS=useCallback((fId,sId,techId)=>{const assignee=techId||curTech;const t=gt(assignee);upSvc(fId,sId,{status:"claimed",assignee});const fl=flights.find(f=>f.id===fId);const sv=fl?.services.find(s=>s.id===sId);addLog(`${t.name} claimed ${SVC[sv?.type]?.label} on ${fl.tail}`);sToast(`Claimed — ${fl.tail}`);setNotifications(p=>[...p,{id:Date.now(),type:"assigned",fId,sId,tail:fl.tail,svcLabel:SVC[sv?.type]?.label,from:"Dispatch",forTech:assignee,time:new Date().toLocaleTimeString(),dismissed:false}])},[curTech,flights,addLog,sToast,upSvc]);

  const startS=useCallback((fId,sId)=>{const t=gt(curTech);upSvc(fId,sId,{status:"in_progress",assignee:curTech,startedAt:Date.now(),paused:false,checksDone:[]});const fl=flights.find(f=>f.id===fId);const sv=fl?.services.find(s=>s.id===sId);addLog(`${t.name} started ${SVC[sv?.type]?.label} on ${fl.tail}`);sToast(`Started — timer running`)},[curTech,flights,addLog,sToast,upSvc]);

  const pauseS=useCallback((fId,sId)=>{const fl=flights.find(f=>f.id===fId);const sv=fl?.services.find(s=>s.id===sId);if(!sv)return;const el=sv.elapsed+Math.floor((Date.now()-(sv.startedAt||Date.now()))/1000);upSvc(fId,sId,{paused:true,elapsed:el,startedAt:null,status:"paused"});addLog(`${gt(curTech).name} paused ${SVC[sv.type]?.label} on ${fl.tail}`);sToast("Paused")},[curTech,flights,addLog,sToast,upSvc]);

  const resumeS=useCallback((fId,sId)=>{upSvc(fId,sId,{paused:false,startedAt:Date.now(),status:"in_progress"});const fl=flights.find(f=>f.id===fId);const sv=fl?.services.find(s=>s.id===sId);addLog(`${gt(curTech).name} resumed ${SVC[sv?.type]?.label} on ${fl.tail}`);sToast("Resumed")},[curTech,flights,addLog,sToast,upSvc]);

  const assistS=useCallback((fId,sId)=>{upSvc(fId,sId,{status:"assist"});const fl=flights.find(f=>f.id===fId);const sv=fl?.services.find(s=>s.id===sId);addLog(`⚠ ${gt(curTech).name} ASSIST — ${SVC[sv?.type]?.label} on ${fl.tail}`);sToast("Assistance requested");setAssistAlert({techName:gt(curTech).name,label:SVC[sv?.type]?.label,tail:fl.tail,target:null,time:new Date().toLocaleTimeString()})},[curTech,flights,addLog,sToast,upSvc]);

  const completeS=useCallback((fId,sId)=>{const fl=flights.find(f=>f.id===fId);const sv=fl?.services.find(s=>s.id===sId);if(!sv)return;const items=CHECKLISTS[sv.type]||[];if(items.length>0&&!items.every((_,i)=>sv.checksDone.includes(i))){sToast("Complete all checklist items first");return}const el=sv.startedAt?sv.elapsed+Math.floor((Date.now()-sv.startedAt)/1000):sv.elapsed;upSvc(fId,sId,{status:"complete",elapsed:el,startedAt:null,paused:false});addLog(`${gt(curTech).name} completed ${SVC[sv.type]?.label} on ${fl.tail} (${fmtS(el)})`);sToast(`Done — ${fmtS(el)}`)},[curTech,flights,addLog,sToast,upSvc]);

  const togCk=useCallback((fId,sId,i)=>{setFlights(p=>p.map(f=>f.id===fId?{...f,services:f.services.map(s=>{if(s.id!==sId)return s;const cd=s.checksDone.includes(i)?s.checksDone.filter(x=>x!==i):[...s.checksDone,i];return{...s,checksDone:cd}})}:f))},[]);

  const moveHP=useCallback((fId,dir)=>{setFlights(prev=>{const reqs=[...prev.filter(f=>f.hangarReq)].sort((a,b)=>a.hangarPriority-b.hangarPriority);const idx=reqs.findIndex(f=>f.id===fId);const sw=idx+dir;if(sw<0||sw>=reqs.length)return prev;const cp=[...prev];const a=cp.find(f=>f.id===reqs[idx].id);const b=cp.find(f=>f.id===reqs[sw].id);const tmp=a.hangarPriority;a.hangarPriority=b.hangarPriority;b.hangarPriority=tmp;return cp})},[]);

  // ─── TOW FUNCTIONS ────────────────────────────────────────────────────
  const resetTow=()=>{setTowAircraft("");setTowFrom("");setTowTo("");setTowWalkers([]);setTowCustomWalker("");setTowChecks(TOW_CHECKLIST.map(()=>({done:false,na:false})));setTowPhotos([]);setTowStarted(false);setTowStartTime(null)};
  const toggleTowCheck=(i,field)=>{setTowChecks(p=>p.map((c,j)=>j===i?{...c,[field]:field==="na"?!c.na:!c.done,...(field==="na"?{done:false}:{})}:c))};
  const addTowWalker=(id)=>{if(!towWalkers.includes(id))setTowWalkers(p=>[...p,id])};
  const removeTowWalker=(id)=>setTowWalkers(p=>p.filter(w=>w!==id));
  const addCustomWalker=()=>{if(towCustomWalker.trim()){setTowWalkers(p=>[...p,"custom:"+towCustomWalker.trim()]);setTowCustomWalker("")}};
  const simPhoto=()=>{const id=`photo_${Date.now()}`;setTowPhotos(p=>[...p,{id,name:`tow_photo_${p.length+1}.jpg`,time:new Date().toLocaleTimeString()}]);sToast("Photo captured")};
  const fmtTowLoc=v=>{const loc=TOW_LOCATIONS.find(l=>l.v===v);return loc?loc.l:v||"?"};
  const startTow=()=>{const allReady=towChecks.every(c=>c.done||c.na);if(!allReady){sToast("Complete all checklist items first");return}setTowStarted(true);setTowStartTime(Date.now());const ac=flights.find(f=>f.id===towAircraft);addLog(`${gt(curTech).name} started tow — ${ac?.tail||"?"} from ${fmtTowLoc(towFrom)} → ${fmtTowLoc(towTo)}, ${towWalkers.length} wing walkers`);sToast("Tow started — timer running")};
  const completeTow=()=>{const elapsed=Math.floor((Date.now()-(towStartTime||Date.now()))/1000);const ac=flights.find(f=>f.id===towAircraft);addLog(`${gt(curTech).name} completed tow — ${ac?.tail||"?"} → ${fmtTowLoc(towTo)} (${fmtS(elapsed)}) — ${towPhotos.length} photos`);sToast(`Tow complete — ${fmtS(elapsed)}`);resetTow();setTowOpen(false)};

  const flight=flights.find(f=>f.id===selFlight);
  const filtered=flights.filter(f=>{if(searchQ.trim()&&!`${f.tail} ${f.type} ${f.pilot} ${f.location}`.toLowerCase().includes(searchQ.toLowerCase().trim()))return false;if(filterSt!=="all"&&f.status!==filterSt)return false;return true});
  const hangarQ=flights.filter(f=>f.hangarReq).sort((a,b)=>a.hangarPriority-b.hangarPriority);
  const tasksAll=flights.flatMap(f=>f.services.filter(s=>["pending","claimed","in_progress","paused","assist"].includes(s.status)&&(s.status==="pending"||s.assignee===curTech)).map(s=>({...s,fId:f.id,tail:f.tail,loc:f.location,gate:fmtLoc(f.location)}))).sort((a,b)=>{const o={assist:0,in_progress:1,paused:2,claimed:3,pending:4};return(o[a.status]??5)-(o[b.status]??5)});
  const tasks=taskFilter==="all"?tasksAll:tasksAll.filter(t=>t.type===taskFilter);

  const SB=({s})=>{const st=STATUS[s]||STATUS.pending;return <span style={bdg(st.bg,st.text)}><span style={dt2(st.dot)}/>{st.l}</span>};
  const SD=({s})=>{if(s.type==="fuel")return <span style={{fontSize:12,color:C.textDim}}>{s.fuelAmt||"—"} · <span style={{color:s.fsii==="+FSII"?C.green:C.red,fontWeight:600}}>{s.fsii}</span>{s.detail.includes("Resident")?" · Resident":""}</span>;if(s.type==="lav")return <span style={{fontSize:12,color:C.textDim}}>{s.lavMode==="dump"?"Dump only":`Dump & Fill — ${s.lavBackIn||"?"} gal back in`}</span>;if(s.type==="gpu")return <span style={{fontSize:12,color:C.textDim}}>GPU on at {s.gpuTime||"—"}{s.detail.includes("APU")?" — APU issue":""}</span>;return <span style={{fontSize:12,color:C.textDim}}>{s.detail}</span>};

  // ─── CHECKLIST MODAL (removed — checklist is now inline during in_progress) ──
  const CLM=()=>null;

  // ─── GPS MODAL ────────────────────────────────────────────────────────
  const GPSM=()=>{if(!gpsOpen)return null;const pos=TECHS.map(t=>{const qa=activeQAs.find(a=>a.tech===t.id);const svcTask=(()=>{for(const f of flights){const s=f.services.find(sv=>sv.assignee===t.id&&["in_progress","paused"].includes(sv.status));if(s)return`${SVC[s.type]?.label} — ${f.tail}`}return null})();return{...t,active:!!svcTask||!!qa,task:svcTask||(qa?qa.label+" — "+(qa.tail||""):"Available")}});return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div style={{background:C.white,borderRadius:16,maxWidth:420,width:"100%",boxShadow:"0 20px 60px rgba(0,0,0,0.3)"}}>
        <div style={{padding:"14px 20px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between"}}>
          <div style={{fontSize:15,fontWeight:700,color:C.text,display:"flex",alignItems:"center",gap:8}}><Icon name="mapPin" size={16} color={C.navy}/>Crew Locations</div>
          <button onClick={()=>setGpsOpen(false)} style={{background:"none",border:"none",cursor:"pointer"}}><Icon name="x" size={20} color={C.textMuted}/></button>
        </div>
        <div style={{padding:"8px 20px 16px"}}>{pos.map(t=>(
          <div key={t.id} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:`1px solid ${C.borderLight}`}}>
            <div style={{position:"relative"}}><div style={av2(t.active?C.green:C.navy)}>{t.ini}</div><div style={{position:"absolute",bottom:-1,right:-1,width:10,height:10,borderRadius:"50%",background:t.active?C.green:C.textMuted,border:`2px solid ${C.white}`}}/></div>
            <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600,color:C.text}}>{t.name}</div><div style={{fontSize:10,color:C.textDim}}><Icon name="mapPin" size={10} color={C.textDim}/> {t.zone}</div></div>
            <span style={bdg(t.task==="Available"?C.greenBg:C.amberBg,t.task==="Available"?C.green:C.amber)}>{t.task}</span>
          </div>))}</div>
      </div>
    </div>)};

  // ─── TOWING MODAL ─────────────────────────────────────────────────────
  const TowM=()=>{if(!towOpen)return null;const allReady=towChecks.every(c=>c.done||c.na);const towElapsed=towStartTime?Math.floor((Date.now()-towStartTime)/1000):0;return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:10}}>
      <div style={{background:C.white,borderRadius:16,maxWidth:480,width:"100%",maxHeight:"92vh",overflow:"auto",boxShadow:"0 20px 60px rgba(0,0,0,0.3)"}}>
        <div style={{padding:"14px 18px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:C.navyDeep}}>
          <div style={{fontSize:16,fontWeight:700,color:C.white,display:"flex",alignItems:"center",gap:8}}><Icon name="tow" size={18} color={C.gold}/>Tow Operation</div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            {towStarted&&<span style={{...bdg(C.amberBg,C.amber),fontFamily:"monospace",fontSize:14,fontWeight:700}}><Icon name="timer" size={13} color={C.amber}/>{fmtS(towElapsed)}</span>}
            <button onClick={()=>{resetTow();setTowOpen(false)}} style={{background:"none",border:"none",cursor:"pointer"}}><Icon name="x" size={20} color={C.white}/></button>
          </div>
        </div>

        <div style={{padding:"14px 18px"}}>
          {/* Aircraft / From / To — stacked vertically */}
          <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:14}}>
            <div>
              <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1,color:C.textMuted,marginBottom:4}}>Aircraft</div>
              <Drop value={towAircraft} onChange={v=>setTowAircraft(v)} options={flights.map(f=>({v:f.id,l:f.tail+" — "+f.type}))} placeholder="Select tail..." disabled={towStarted} style={{width:"100%",padding:"8px"}}/>
              {!towStarted&&<input value={towCustomAC} onChange={e=>setTowCustomAC(e.target.value)} placeholder="or other tail number" style={{...sl2(),width:"100%",marginTop:6,padding:"7px"}}/>}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
              <div>
                <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1,color:C.textMuted,marginBottom:4}}>From</div>
                <Drop value={towFrom} onChange={v=>setTowFrom(v)} options={TOW_LOCATIONS} placeholder="Location..." disabled={towStarted} style={{width:"100%",padding:"8px"}}/>
              </div>
              <div>
                <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1,color:C.textMuted,marginBottom:4}}>To</div>
                <Drop value={towTo} onChange={v=>setTowTo(v)} options={TOW_LOCATIONS} placeholder="Destination..." disabled={towStarted} style={{width:"100%",padding:"8px"}}/>
              </div>
            </div>
          </div>

          {/* Wing Walkers */}
          <div style={{marginBottom:14}}>
            <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1,color:C.textMuted,marginBottom:6}}>Wing Walkers</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:8}}>
              {towWalkers.map(w=>{const isCustom=w.startsWith("custom:");const name=isCustom?w.replace("custom:",""):gt(w)?.name||w;return(
                <span key={w} style={{...bdg(C.blueBg,C.blue),paddingRight:4}}>
                  {name}
                  {!towStarted&&<button onClick={()=>removeTowWalker(w)} style={{background:"none",border:"none",cursor:"pointer",padding:0,marginLeft:2}}><Icon name="x" size={12} color={C.blue}/></button>}
                </span>)})}
              {!towWalkers.length&&<span style={{fontSize:11,color:C.textMuted}}>None added yet</span>}
            </div>
            {!towStarted&&<div style={{display:"flex",gap:6}}>
              <Drop value="" onChange={v=>{addTowWalker(v)}} options={TECHS.filter(t=>!towWalkers.includes(t.id)).map(t=>({v:t.id,l:t.name}))} placeholder="Add crew member..." style={{flex:1,padding:"7px"}}/>
              <input value={towCustomWalker} onChange={e=>setTowCustomWalker(e.target.value)} placeholder="Other person..." style={{...sl2(),flex:1,padding:"7px"}} onKeyDown={e=>{if(e.key==="Enter")addCustomWalker()}}/>
              <button style={btSm(C.blue,C.white)} onClick={addCustomWalker} disabled={!towCustomWalker.trim()}><Icon name="plus" size={12} color={C.white}/>Add</button>
            </div>}
          </div>

          {/* Tow Checklist */}
          <div style={{marginBottom:14}}>
            <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1,color:C.textMuted,marginBottom:6}}>Pre-Tow Checklist</div>
            <div style={{background:C.bg,borderRadius:10,padding:"8px 12px"}}>
              {TOW_CHECKLIST.map((item,i)=>{const c=towChecks[i];return(
                <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 0",borderBottom:i<TOW_CHECKLIST.length-1?`1px solid ${C.borderLight}`:"none"}}>
                  <div onClick={()=>!towStarted&&toggleTowCheck(i,"done")} style={{width:22,height:22,borderRadius:4,flexShrink:0,cursor:towStarted?"default":"pointer",background:c.done?C.green:c.na?"#E5E7EB":C.white,border:c.done?`2px solid ${C.green}`:c.na?`2px solid #9CA3AF`:`2px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                    {c.done&&<Icon name="check" size={14} color={C.white}/>}
                    {c.na&&<span style={{fontSize:9,fontWeight:700,color:"#6B7280"}}>N/A</span>}
                  </div>
                  <span style={{flex:1,fontSize:12,color:c.done||c.na?C.textMuted:C.text,textDecoration:c.done?"line-through":"none"}}>{item.text}</span>
                  {item.hasNA&&!towStarted&&<button onClick={()=>toggleTowCheck(i,"na")} style={{...btSm(c.na?C.amberBg:C.bg,c.na?C.amber:C.textMuted),border:`1px solid ${C.border}`}}>N/A</button>}
                </div>)})}
              <div style={{display:"flex",justifyContent:"flex-end",marginTop:6}}>
                <span style={{fontSize:11,fontWeight:600,color:allReady?C.green:C.textMuted}}>
                  {towChecks.filter(c=>c.done||c.na).length}/{TOW_CHECKLIST.length} verified
                </span>
              </div>
            </div>
          </div>

          {/* Photos */}
          <div style={{marginBottom:14}}>
            <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1,color:C.textMuted,marginBottom:6}}>Photos ({towPhotos.length})</div>
            {towPhotos.length>0&&<div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:8}}>
              {towPhotos.map(p=>(
                <div key={p.id} style={{background:C.bg,borderRadius:8,padding:"8px 10px",border:`1px solid ${C.border}`,display:"flex",alignItems:"center",gap:6}}>
                  <Icon name="image" size={14} color={C.green}/>
                  <span style={{fontSize:11,color:C.text}}>{p.name}</span>
                  <span style={{fontSize:9,color:C.textMuted}}>{p.time}</span>
                </div>))}
            </div>}
            <div style={{display:"flex",gap:8}}>
              <button style={bt(C.navyDeep,C.white)} onClick={simPhoto}><Icon name="camera" size={14} color={C.white}/>Take Photo</button>
              <button style={bt(C.bg,C.navy)} onClick={simPhoto}><Icon name="image" size={14} color={C.navy}/>Upload Photo</button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{padding:"12px 18px",borderTop:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:C.bg}}>
          <button style={bt(C.bg,C.textDim)} onClick={()=>{resetTow();setTowOpen(false)}}>Cancel</button>
          {!towStarted?(
            <button disabled={!towAircraft||!towFrom||!towTo||!allReady} style={{...bt(allReady&&towAircraft&&towFrom&&towTo?C.amber:C.border,allReady&&towAircraft&&towFrom&&towTo?C.white:C.textMuted),cursor:allReady&&towAircraft&&towFrom&&towTo?"pointer":"not-allowed",opacity:allReady&&towAircraft&&towFrom&&towTo?1:.5}} onClick={startTow}>
              <Icon name="play" size={14} color={allReady&&towAircraft?C.white:C.textMuted}/>Begin Tow
            </button>
          ):(
            <button style={bt(C.green,C.white)} onClick={completeTow}><Icon name="check" size={14} color={C.white}/>Complete Tow</button>
          )}
        </div>
      </div>
    </div>)};

  // ═════════════════════════════════════════════════════════════════════════
  // DISPATCH VIEW (abbreviated for space — same as v4 with minor updates)
  // ═════════════════════════════════════════════════════════════════════════
  const DV=()=>(
    <div>
      <div style={{display:"flex",gap:6,padding:"8px 10px",background:C.white,borderBottom:`1px solid ${C.border}`,flexWrap:"wrap",alignItems:"center"}}>
        {[{n:flights.length,l:"Aircraft",c:C.navy},{n:cbs(flights,"pending"),l:"Pending",c:C.textMuted},{n:cbs(flights,"in_progress")+cbs(flights,"claimed"),l:"Active",c:C.amber},{n:cbs(flights,"assist"),l:"Assist",c:C.red},{n:cbs(flights,"complete"),l:"Done",c:C.green}].map(s=>(
          <div key={s.l} style={{display:"flex",alignItems:"center",gap:6,padding:"5px 12px",borderRadius:8,background:s.n>0&&s.l==="Assist"?C.redBg:C.bg}}>
            <span style={{fontSize:18,fontWeight:700,color:s.c}}>{s.n}</span>
            <span style={{fontSize:10,color:s.l==="Assist"&&s.n>0?C.red:C.textMuted,textTransform:"uppercase",letterSpacing:.5,fontWeight:s.l==="Assist"&&s.n>0?700:400}}>{s.l}</span>
          </div>))}
        <div style={{flex:1}}/>
        <button style={btSm(C.navyDeep,C.white)} onClick={()=>setGpsOpen(true)}><Icon name="mapPin" size={13} color={C.white}/>GPS</button>
        <button style={btSm(C.gold,C.white)} onClick={()=>setShiftOpen(true)}><Icon name="user" size={13} color={C.white}/>Shift</button>
        <button style={btSm(C.blue,C.white)} onClick={()=>setDispMsgOpen(true)}><Icon name="clipboard" size={13} color={C.white}/>Msg{messages.length>0?` (${messages.length})`:""}</button>
        <div style={{position:"relative"}}><input placeholder="Search..." value={searchQ} onChange={e=>setSearchQ(e.target.value)} style={{...sl2(),width:120,padding:"6px 10px 6px 28px",background:C.bg}}/><Icon name="search" size={13} color={C.textMuted} style={{position:"absolute",left:8,top:8}}/></div>
        <Drop value={filterSt} onChange={v=>setFilterSt(v)} options={[{v:"all",l:"All"},{v:"inbound",l:"Inbound"},{v:"on_ramp",l:"On Ramp"},{v:"departing",l:"Departing"},{v:"overnight",l:"Overnight"}]}/>
      </div>
      <div style={{display:"flex",height:"calc(100vh - 115px)",position:"relative"}}>
        {/* Sidebar toggle button (mobile) */}
        {!sidebarOpen&&<button onClick={()=>setSidebarOpen(true)} style={{position:"absolute",top:8,left:8,zIndex:60,background:C.navy,color:C.white,border:"none",borderRadius:8,padding:"8px 12px",fontSize:11,fontWeight:700,cursor:"pointer",boxShadow:"0 2px 12px rgba(0,0,0,0.2)",display:"flex",alignItems:"center",gap:5}}><Icon name="list" size={14} color={C.white}/>Aircraft ({filtered.length})</button>}
        {/* Sidebar overlay backdrop on mobile */}
        {sidebarOpen&&<div onClick={()=>setSidebarOpen(false)} style={{display:"none",position:"fixed",inset:0,background:"rgba(0,0,0,0.3)",zIndex:54}} className="sb-backdrop"/>}
        <div style={{width:310,minWidth:310,borderRight:`1px solid ${C.border}`,overflowY:"auto",background:C.white,zIndex:55,transition:"transform 0.25s ease",transform:sidebarOpen?"translateX(0)":"translateX(-100%)",position:sidebarOpen?"relative":"absolute",top:0,bottom:0,left:0,boxShadow:sidebarOpen?"2px 0 12px rgba(0,0,0,0.08)":"none"}}>
          <div style={{display:"flex",borderBottom:`1px solid ${C.borderLight}`,alignItems:"center"}}>
            {[{t:"services",l:`Flights (${filtered.length})`},{t:"hangar",l:`Hangar (${hangarQ.length})`}].map(tb=>(
              <button key={tb.t} onClick={()=>setDispTab(tb.t)} style={{flex:1,padding:"9px",fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1,color:dispTab===tb.t?C.navy:C.textMuted,background:dispTab===tb.t?C.bg:C.white,border:"none",borderBottom:dispTab===tb.t?`2px solid ${C.navy}`:"2px solid transparent",cursor:"pointer"}}>{tb.l}</button>))}
            <button onClick={()=>setSidebarOpen(false)} style={{background:"none",border:"none",cursor:"pointer",padding:"6px 10px",flexShrink:0}}><Icon name="x" size={16} color={C.textMuted}/></button>
          </div>
          {dispTab==="services"&&filtered.map(f=>{const fs=FS[f.status];const done=f.services.filter(s=>s.status==="complete").length;const total=f.services.length;const hasA=f.services.some(s=>s.status==="assist");return(
            <div key={f.id} onClick={()=>{setSelFlight(f.id);if(window.innerWidth<768)setSidebarOpen(false)}} style={{padding:"11px 14px",cursor:"pointer",borderBottom:`1px solid ${C.borderLight}`,borderLeft:selFlight===f.id?`3px solid ${C.navy}`:"3px solid transparent",background:hasA?C.redBg:selFlight===f.id?C.bg:C.white}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:15,fontWeight:700,letterSpacing:1,color:C.text}}>{f.tail}</span><div style={{display:"flex",gap:3}}>{hasA&&<span style={bdg(C.redBg,C.red)}>!</span>}<span style={bdg(fs.bg,fs.c)}><Icon name={fs.i} size={10} color={fs.c}/>{fs.l}</span></div></div>
              <div style={{fontSize:11,color:C.textDim,marginTop:1}}>{f.type}</div>
              <div style={{display:"flex",gap:8,marginTop:4,fontSize:10,color:C.textDim,flexWrap:"wrap"}}><span><b>{f.status==="inbound"?"ETA":"ARR"}</b> {f.eta}</span><span>{f.location}</span><span>{f.paxArr}in/{f.paxDep}out</span><span><b>DEP</b> {f.depDate} {f.depTime}</span></div>
              <div style={{display:"flex",gap:1,marginTop:5}}>{f.services.map(s=><div key={s.id} style={{flex:1,height:3,borderRadius:2,background:(STATUS[s.status]||STATUS.pending).dot,opacity:s.status==="pending"?.2:1}}/>)}</div>
            </div>)})}
          {dispTab==="hangar"&&<div style={{padding:10}}>{hangarQ.map((f,i)=>(
            <div key={f.id} style={{...cardS(),display:"flex",alignItems:"center",gap:8}}>
              <div style={{display:"flex",flexDirection:"column",gap:1}}><button disabled={i===0} onClick={()=>moveHP(f.id,-1)} style={{background:"none",border:"none",cursor:i===0?"default":"pointer",opacity:i===0?.3:1}}><Icon name="chevUp" size={13} color={C.navy}/></button><button disabled={i===hangarQ.length-1} onClick={()=>moveHP(f.id,1)} style={{background:"none",border:"none",cursor:i===hangarQ.length-1?"default":"pointer",opacity:i===hangarQ.length-1?.3:1}}><Icon name="chevDown" size={13} color={C.navy}/></button></div>
              <span style={{fontSize:11,fontWeight:700,color:C.navy,width:18,textAlign:"center"}}>{i+1}</span>
              <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700}}>{f.tail} <span style={{fontWeight:400,fontSize:11,color:C.textDim}}>{f.type}</span></div><div style={{fontSize:10,color:C.textDim}}>DEP {f.depDate} {f.depTime} · Online {f.onlineTime}</div></div>
              <span style={bdg(FS[f.status].bg,FS[f.status].c)}>{FS[f.status].l}</span>
            </div>))}</div>}
        </div>
        {/* Detail Panel */}
        {flight?(<div style={{flex:1,overflowY:"auto",overflowX:"hidden",padding:"12px 10px",paddingTop:!sidebarOpen?48:12,paddingBottom:200,background:C.bg}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14,flexWrap:"wrap"}}>
            <span style={{fontSize:24,fontWeight:800,letterSpacing:2,color:C.text}}>{flight.tail}</span>
            <span style={bdg(FS[flight.status].bg,FS[flight.status].c)}><Icon name={FS[flight.status].i} size={12} color={FS[flight.status].c}/>{FS[flight.status].l}</span>
            {flight.loyalty!=="None"&&<span style={bdg(C.goldBg,C.gold)}><Icon name="star" size={10} color={C.gold}/>{flight.loyalty}</span>}
            <span style={{fontSize:12,color:C.textDim}}>{flight.type}</span>
          </div>
          {/* Location — full width */}
          <div style={{background:C.white,borderRadius:8,padding:"7px 10px",border:`1px solid ${C.border}`,marginBottom:8,overflow:"hidden"}}><div style={{fontSize:9,textTransform:"uppercase",letterSpacing:1,color:C.textMuted,marginBottom:2}}>Location</div><select value={flight.location} onChange={e=>upFlight(flight.id,{location:e.target.value})} style={{...sl2(),width:"100%",fontSize:12,fontWeight:600,padding:"4px 6px",boxSizing:"border-box"}}>{ALL_LOCATIONS.map(l=>(<option key={l} value={l}>{l}</option>))}</select></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:8,marginBottom:8}}>
            <div style={{background:C.white,borderRadius:8,padding:"7px 10px",border:`1px solid ${C.border}`,overflow:"hidden",minWidth:0}}><div style={{fontSize:9,textTransform:"uppercase",letterSpacing:1,color:C.textMuted}}>{flight.status==="inbound"?"ETA":"ARR"}</div><input value={flight.eta} onChange={e=>upFlight(flight.id,{eta:e.target.value})} style={{...sl2(),width:"100%",fontSize:13,fontWeight:600,padding:"2px 4px",border:"none",borderBottom:`1px solid ${C.border}`,borderRadius:0,boxSizing:"border-box"}}/></div>
            <div style={{background:C.white,borderRadius:8,padding:"7px 10px",border:`1px solid ${C.border}`,overflow:"hidden",minWidth:0}}><div style={{fontSize:9,textTransform:"uppercase",letterSpacing:1,color:C.textMuted}}>Pilot</div><div style={{fontSize:12,fontWeight:600,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{flight.pilot}</div></div>
            <div style={{background:C.white,borderRadius:8,padding:"7px 10px",border:`1px solid ${C.border}`,overflow:"hidden",minWidth:0}}><div style={{fontSize:9,textTransform:"uppercase",letterSpacing:1,color:C.textMuted}}>PAX</div><div style={{display:"flex",gap:2,alignItems:"center"}}><input value={flight.paxArr} onChange={e=>upFlight(flight.id,{paxArr:e.target.value})} style={{...sl2(),width:28,fontSize:11,fontWeight:600,padding:"2px",textAlign:"center",border:"none",borderBottom:`1px solid ${C.border}`,borderRadius:0}}/><span style={{fontSize:9,color:C.textMuted}}>in</span><span style={{color:C.textMuted,fontSize:9}}>/</span><input value={flight.paxDep} onChange={e=>upFlight(flight.id,{paxDep:e.target.value})} style={{...sl2(),width:28,fontSize:11,fontWeight:600,padding:"2px",textAlign:"center",border:"none",borderBottom:`1px solid ${C.border}`,borderRadius:0}}/><span style={{fontSize:9,color:C.textMuted}}>out</span></div></div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:14}}>
            <div style={{background:C.white,borderRadius:8,padding:"7px 10px",border:`1px solid ${C.border}`,overflow:"hidden",minWidth:0}}><div style={{fontSize:9,textTransform:"uppercase",letterSpacing:1,color:C.textMuted}}>Dep Date</div><input type="date" value={(()=>{const p=flight.depDate.split(" ");const months={JAN:"01",FEB:"02",MAR:"03",APR:"04",MAY:"05",JUN:"06",JUL:"07",AUG:"08",SEP:"09",OCT:"10",NOV:"11",DEC:"12"};return`2026-${months[p[1]]||"01"}-${p[0]}`})()} onChange={e=>{const d=new Date(e.target.value+"T12:00:00");const months=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];upFlight(flight.id,{depDate:`${String(d.getDate()).padStart(2,"0")} ${months[d.getMonth()]}`})}} style={{...sl2(),width:"100%",fontSize:11,fontWeight:600,padding:"2px 2px",border:"none",borderBottom:`1px solid ${C.border}`,borderRadius:0,boxSizing:"border-box"}}/></div>
            <div style={{background:C.white,borderRadius:8,padding:"7px 10px",border:`1px solid ${C.border}`,overflow:"hidden",minWidth:0}}><div style={{fontSize:9,textTransform:"uppercase",letterSpacing:1,color:C.textMuted}}>Dep Time</div><input value={flight.depTime} onChange={e=>upFlight(flight.id,{depTime:e.target.value})} style={{...sl2(),width:"100%",fontSize:13,fontWeight:600,padding:"2px 4px",border:"none",borderBottom:`1px solid ${C.border}`,borderRadius:0,boxSizing:"border-box"}}/></div>
            <div style={{background:C.white,borderRadius:8,padding:"7px 10px",border:`1px solid ${C.border}`,overflow:"hidden",minWidth:0}}><div style={{fontSize:9,textTransform:"uppercase",letterSpacing:1,color:C.textMuted}}>Online</div><input value={flight.onlineTime||""} onChange={e=>upFlight(flight.id,{onlineTime:e.target.value})} style={{...sl2(),width:"100%",fontSize:13,fontWeight:600,padding:"2px 4px",border:"none",borderBottom:`1px solid ${C.border}`,borderRadius:0,boxSizing:"border-box"}}/></div>
          </div>
          {flight.notes&&<div style={{background:C.goldBg,borderRadius:8,padding:"7px 12px",border:`1px solid ${C.gold}30`,marginBottom:14}}><span style={{fontSize:10,textTransform:"uppercase",letterSpacing:1,color:C.gold,fontWeight:700}}>Notes </span><span style={{fontSize:12,color:C.gold}}>{flight.notes}</span></div>}
          {flight.services.filter(s=>s.status==="assist").map(s=>(<div key={s.id} style={{background:C.redBg,borderRadius:8,padding:"7px 12px",border:`1px solid ${C.red}30`,marginBottom:5,display:"flex",alignItems:"center",gap:6}}><Icon name="alert" size={14} color={C.red}/><span style={{fontSize:12,fontWeight:700,color:C.red}}>ASSIST — {SVC[s.type]?.label} — {gt(s.assignee)?.name}</span></div>))}
          <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,color:C.navy,marginBottom:8}}>Services ({flight.services.length})</div>
          {flight.services.map(svc=>{const sT=SVC[svc.type];const as=svc.assignee?gt(svc.assignee):null;return(
            <div key={svc.id} style={{...cardS(),background:svc.status==="assist"?C.redBg:C.white,border:`1px solid ${svc.status==="assist"?C.red+"40":C.border}`}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:28,height:28,borderRadius:6,background:`${sT.color}12`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name={sT.icon} size={14} color={sT.color}/></div>
                <div style={{flex:1,minWidth:0}}><div style={{fontSize:13,fontWeight:600,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{sT.label}</div><SD s={svc}/></div>
                <SB s={svc.status}/>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:6,marginTop:6,flexWrap:"wrap"}}>
                <LiveTimer startedAt={svc.startedAt} elapsed={svc.elapsed} status={svc.status} paused={svc.paused}/>
                <Drop value={svc.timeframe} onChange={v=>{if(v==="custom"){const t=prompt("Enter military time (e.g. 1430, 0800):");if(t&&/^\d{4}$/.test(t.trim())){upSvc(flight.id,svc.id,{timeframe:t.trim()});addLog(`Dispatch changed ${sT.label} timeframe → ${t.trim()}`)}}else{upSvc(flight.id,svc.id,{timeframe:v});addLog(`Dispatch changed ${sT.label} timeframe → ${gtl(v)}`)}}} options={[...TF_OPTS,...(svc.timeframe&&/^\d{4}$/.test(svc.timeframe)&&!TF_OPTS.find(o=>o.v===svc.timeframe)?[{v:svc.timeframe,l:svc.timeframe}]:[])]} style={{fontSize:10,minWidth:80}}/>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:6,marginTop:4,flexWrap:"wrap"}}>
                {as&&<span style={{...bdg(C.blueBg,C.blue),fontSize:10}}><div style={av2(C.navy)}>{as.ini}</div>{as.name}</span>}
                {(()=>{const notif=notifications.find(n=>n.sId===svc.id&&n.dismissed&&n.response);if(!notif)return null;const rL={omw:"On My Way",started:"Started",busy:"Busy",need_assist:"Needs Assist",acknowledged:"Ack"};const rC={omw:C.blue,started:C.green,busy:C.orange,need_assist:C.red,acknowledged:C.textMuted};return <span style={bdg(rC[notif.response]+"18",rC[notif.response])}><span style={dt2(rC[notif.response])}/>{rL[notif.response]}</span>})()}
                <Drop value={svc.assignee||""} onChange={v=>{if(svc.status==="pending"){claimS(flight.id,svc.id,v)}else{upSvc(flight.id,svc.id,{assignee:v});addLog(`Dispatch reassigned ${sT.label} ${flight.tail} → ${gt(v)?.name}`);sToast(`Reassigned → ${gt(v)?.name}`)}}} options={shiftData.filter(t=>t.onShift).map(t=>({v:t.id,l:t.name}))} placeholder="Assign" style={{fontSize:10,minWidth:90}}/>
                {svc.status!=="complete"&&<button style={btSm(C.green,C.white)} onClick={()=>{const el=svc.startedAt?svc.elapsed+Math.floor((Date.now()-svc.startedAt)/1000):svc.elapsed;upSvc(flight.id,svc.id,{status:"complete",elapsed:el,startedAt:null,paused:false});addLog(`Dispatch force-completed ${sT.label} on ${flight.tail}`);sToast("Force completed")}}><Icon name="check" size={11} color={C.white}/>Complete</button>}
                <button style={btSm(C.red,C.white)} onClick={()=>{setFlights(p=>p.map(f=>f.id===flight.id?{...f,services:f.services.filter(s=>s.id!==svc.id)}:f));addLog(`Dispatch removed ${sT.label} from ${flight.tail}`);sToast("Service removed")}}><Icon name="x" size={11} color={C.white}/>Remove</button>
                {svcNotes[svc.id]?.length>0&&<button onClick={()=>setNoteViewSvc(svc.id)} style={{position:"relative",...btSm(C.purple,C.white)}}><Icon name="clipboard" size={11} color={C.white}/>Notes ({svcNotes[svc.id].length}){svcNotes[svc.id].some(n=>!n.read)&&<span style={{position:"absolute",top:-4,right:-4,width:16,height:16,borderRadius:"50%",background:C.red,color:C.white,fontSize:9,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center",animation:"notePulse 1s ease-in-out infinite"}}>!</span>}</button>}
              </div>
            </div>)})}

          {/* CREW ACTIVITY */}
          {activeQAs.length>0&&<div style={{marginTop:16}}><div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,color:C.navy,marginBottom:8}}>Crew Activity ({activeQAs.length})</div>
            {activeQAs.map(a=>{const tch=gt(a.tech);return (
              <div key={a.qaId} style={{...cardS(),display:"flex",alignItems:"center",gap:8,borderLeft:`3px solid ${a.color}`}}>
                <div style={av2(C.navy)}>{tch?.ini}</div>
                <div style={{flex:1}}><div style={{fontSize:12,fontWeight:600,color:C.text}}>{tch?.name}</div><div style={{fontSize:11,color:C.textDim}}>{a.label} — {a.tail}</div></div>
                <span style={{...bdg(C.amberBg,C.amber),fontFamily:"monospace",fontSize:11}}><Icon name="timer" size={10} color={C.amber}/>Active</span>
              </div>)})}
          </div>}

          <div style={{marginTop:16}}><div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,color:C.navy,marginBottom:8}}>Activity</div>
            <div style={{background:C.white,borderRadius:8,border:`1px solid ${C.border}`,padding:"6px 10px",maxHeight:160,overflowY:"auto"}}>{log.slice(0,12).map((l,i)=>(<div key={i} style={{display:"flex",gap:8,padding:"5px 0",borderBottom:i<11?`1px solid ${C.borderLight}`:"none"}}><span style={{fontSize:10,color:l.x.includes("ASSIST")?C.red:C.textMuted,minWidth:34,fontWeight:600,fontFamily:"monospace"}}>{l.t}</span><span style={{fontSize:11,color:l.x.includes("ASSIST")?C.red:C.textDim}}>{l.x}</span></div>))}</div>
          </div>
        </div>):(<div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",background:C.bg}}><div style={{textAlign:"center",color:C.textMuted}}><Icon name="plane" size={40} color={C.textMuted}/><div style={{marginTop:10}}>Select an aircraft</div></div></div>)}
      </div>
    </div>);

  // ═════════════════════════════════════════════════════════════════════════
  // RAMP OPERATOR VIEW
  // ═════════════════════════════════════════════════════════════════════════
  const LTV=()=>(
    <div style={{maxWidth:480,margin:"0 auto",background:C.bg,minHeight:"100vh",width:"100%",boxSizing:"border-box"}}>
      <div style={{background:C.white,padding:"8px 12px",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:`1px solid ${C.border}`,position:"sticky",top:0,zIndex:50,gap:6}}>
        <div style={{minWidth:0}}><div style={{fontSize:13,fontWeight:700,color:C.navy,letterSpacing:1}}>MISSIONBUILT</div><div style={{fontSize:9,color:C.gold,letterSpacing:2}}>RAMP OPERATOR</div></div>
        <div style={{display:"flex",alignItems:"center",gap:6}}>
          <button style={{...btSm(C.bg,C.navy),border:`1px solid ${C.border}`}} onClick={()=>setGpsOpen(true)}><Icon name="mapPin" size={12} color={C.navy}/></button>
          <Drop value={curTech} onChange={v=>setCurTech(v)} options={TECHS.map(t=>({v:t.id,l:t.name}))} style={{fontSize:11}}/>
          <div style={av2(C.navy)}>{gt(curTech)?.ini}</div>
        </div>
      </div>
      <div style={{padding:"10px 14px",paddingBottom:activeQAs.length>0?300:80}}>
        {/* ASSIGNMENT BANNER */}
        {AssignmentBanner()}
        {/* TASKS TAB */}
        {mTab==="tasks"&&<div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
            <div style={{fontSize:11,fontWeight:700,color:C.textMuted,textTransform:"uppercase",letterSpacing:1}}>Tasks ({tasks.length})</div>
            <Drop value={taskFilter} onChange={v=>setTaskFilter(v)} options={[{v:"all",l:"All Services"},...Object.entries(SVC).filter(([k])=>tasksAll.some(t=>t.type===k)).map(([k,v])=>({v:k,l:v.label+" ("+tasksAll.filter(t=>t.type===k).length+")"}))]} style={{fontSize:11,padding:"4px 8px"}}/>
          </div>
          {!tasks.length&&<div style={{textAlign:"center",padding:40,color:C.textMuted}}><Icon name="check" size={32} color={C.green}/><div style={{marginTop:8,fontWeight:600}}>{taskFilter==="all"?"All caught up!":"No "+SVC[taskFilter]?.label+" tasks"}</div></div>}
          {tasks.map(tk=>{const sT=SVC[tk.type];const mine=tk.assignee===curTech;const el=getEl(tk);return(
            <div key={tk.id} style={{background:tk.status==="assist"?C.redBg:C.white,borderRadius:12,padding:11,marginBottom:7,border:`1px solid ${tk.status==="assist"?C.red+"40":C.border}`,borderLeft:`3px solid ${sT.color}`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:32,height:32,borderRadius:7,background:`${sT.color}12`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name={sT.icon} size={16} color={sT.color}/></div><div><div style={{fontSize:13,fontWeight:700,color:C.text}}>{sT.label}</div><div style={{fontSize:10,color:C.textDim}}>{tk.tail} · {fmtLoc(tk.loc)}</div></div></div>
                <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:3}}><SB s={tk.status}/>{el>0&&<LiveTimer startedAt={tk.startedAt} elapsed={tk.elapsed} status={tk.status} paused={tk.paused}/>}</div>
              </div>
              <div style={{fontSize:11,color:C.textDim,marginBottom:5}}><SD s={tk}/></div>
              {["in_progress","paused"].includes(tk.status)&&(CHECKLISTS[tk.type]?.length>0)&&(<div style={{background:C.bg,borderRadius:8,padding:"5px 8px",marginBottom:6}}><div style={{fontSize:9,fontWeight:700,color:C.textMuted,textTransform:"uppercase",marginBottom:3}}>Checklist {tk.checksDone.length}/{CHECKLISTS[tk.type].length}</div>{CHECKLISTS[tk.type].map((item,i)=>{const done=tk.checksDone.includes(i);return(<div key={i} onClick={()=>togCk(tk.fId,tk.id,i)} style={{display:"flex",alignItems:"center",gap:6,padding:"3px 0",cursor:"pointer"}}><div style={{width:16,height:16,borderRadius:3,flexShrink:0,background:done?C.green:C.white,border:done?`2px solid ${C.green}`:`2px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"center"}}>{done&&<Icon name="check" size={10} color={C.white}/>}</div><span style={{fontSize:11,color:done?C.textMuted:C.text,textDecoration:done?"line-through":"none"}}>{item}</span></div>)})}</div>)}
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:4}}>
                <span style={chp2()}>{gtl(tk.timeframe)}</span>
                <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                  <button style={btSm(C.purple,C.white)} onClick={()=>{const note=prompt("Write a note for dispatch:");if(note&&note.trim()){const now=new Date();const t=`${String(now.getHours()).padStart(2,"0")}${String(now.getMinutes()).padStart(2,"0")}`;setSvcNotes(p=>({...p,[tk.id]:[...(p[tk.id]||[]),{from:curTech,text:note.trim(),time:t,read:false}]}));addLog(`${gt(curTech).name} note on ${SVC[tk.type]?.label} ${tk.tail}`);sToast("Note sent to dispatch")}}}><Icon name="clipboard" size={11} color={C.white}/>Note</button>
                  {tk.status==="pending"&&<button style={bt(C.blue,C.white)} onClick={()=>claimS(tk.fId,tk.id)}>Claim</button>}
                  {tk.status==="claimed"&&mine&&<button style={bt(C.amber,C.white)} onClick={()=>startS(tk.fId,tk.id)}><Icon name="play" size={12} color={C.white}/>Start</button>}
                  {tk.status==="in_progress"&&mine&&(()=>{const ckItems=CHECKLISTS[tk.type]||[];const ckDone=ckItems.length===0||ckItems.every((_,i)=>tk.checksDone.includes(i));return <><button style={bt(C.orange,C.white)} onClick={()=>pauseS(tk.fId,tk.id)}><Icon name="pause" size={12} color={C.white}/></button><button style={bt(C.red,C.white)} onClick={()=>assistS(tk.fId,tk.id)}><Icon name="helpCircle" size={12} color={C.white}/></button><button disabled={!ckDone} style={{...bt(ckDone?C.green:"#ccc",C.white),opacity:ckDone?1:.5,cursor:ckDone?"pointer":"not-allowed"}} onClick={()=>completeS(tk.fId,tk.id)}><Icon name="check" size={12} color={C.white}/>Done</button></>})()}
                  {tk.status==="paused"&&mine&&<><button style={bt(C.amber,C.white)} onClick={()=>resumeS(tk.fId,tk.id)}><Icon name="play" size={12} color={C.white}/></button><button style={bt(C.red,C.white)} onClick={()=>assistS(tk.fId,tk.id)}><Icon name="helpCircle" size={12} color={C.white}/></button></>}
                  {tk.status==="assist"&&mine&&<button style={bt(C.amber,C.white)} onClick={()=>resumeS(tk.fId,tk.id)}><Icon name="play" size={12} color={C.white}/>Resume</button>}
                </div>
              </div>
            </div>)})}
        </div>}

        {/* TOW TAB */}
        {mTab==="tow"&&<div>
          <div style={{fontSize:11,fontWeight:700,color:C.textMuted,textTransform:"uppercase",letterSpacing:1,marginBottom:8}}>Tow Operation</div>
          <button style={{...bt(C.amber,C.white),width:"100%",justifyContent:"center",padding:"14px",fontSize:14}} onClick={()=>{resetTow();setTowOpen(true)}}><Icon name="tow" size={18} color={C.white}/>Start New Tow</button>
          {rampLogs.length>0&&<div style={{marginTop:12}}><div style={{fontSize:10,fontWeight:700,color:C.textMuted,textTransform:"uppercase",marginBottom:6}}>Recent Tows</div>{rampLogs.map((r,i)=>(<div key={i} style={cardS}><span style={{fontSize:11,color:C.text}}>{r}</span></div>))}</div>}
        </div>}

        {/* QUICK TAB */}
        {mTab==="quick"&&<div>
          <div style={{fontSize:11,fontWeight:700,color:C.textMuted,textTransform:"uppercase",letterSpacing:1,marginBottom:8}}>Quick Actions</div>
          {QUICK_ACTIONS.map(grp=>(
            <div key={grp.cat} style={{marginBottom:12}}>
              <div style={{fontSize:10,fontWeight:700,color:C.navy,textTransform:"uppercase",letterSpacing:1.5,marginBottom:6,paddingLeft:2}}>{grp.cat}</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:6}}>
                {grp.items.map(qa=>{const running=activeQAs.find(a=>a.qaId===qa.id);return(<button key={qa.id} onClick={()=>{if(running){const elapsed=Math.floor((Date.now()-running.startedAt)/1000);const ac=flights.find(f=>f.id===running.fId);addLog(`${gt(curTech).name} stopped ${qa.l} — ${ac?.tail||"—"} (${fmtS(elapsed)})`);sToast(`${qa.l} done — ${fmtS(elapsed)}`);setActiveQAs(p=>p.filter(a=>a.qaId!==qa.id))}else{setQaPickerOpen(qa);setQaPickerAC("");setQaPickerCustom("")}}} style={{background:running?`${qa.c}18`:C.white,border:`1px solid ${running?qa.c:C.border}`,borderRadius:10,padding:"10px 6px",display:"flex",flexDirection:"column",alignItems:"center",gap:5,cursor:"pointer",position:"relative"}}>{running&&<div style={{position:"absolute",top:3,right:3,width:8,height:8,borderRadius:"50%",background:C.green,boxShadow:"0 0 4px "+C.green}}/>}<Icon name={qa.i} size={20} color={running?qa.c:qa.c}/><span style={{fontSize:10,fontWeight:600,color:C.text,textAlign:"center",lineHeight:"1.2"}}>{running?"Stop":"Start"}</span><span style={{fontSize:9,fontWeight:500,color:C.textDim,textAlign:"center",lineHeight:"1.1"}}>{qa.l}</span></button>)})}
              </div>
            </div>))}
        </div>}

        {/* MESSAGES TAB */}
        {mTab==="msg"&&<div>
          <div style={{fontSize:11,fontWeight:700,color:C.textMuted,textTransform:"uppercase",letterSpacing:1,marginBottom:8}}>Messages</div>
          <div style={{display:"flex",gap:6,marginBottom:10}}>
            <Drop value={msgTo} onChange={v=>setMsgTo(v)} options={[{v:"dispatch",l:"Dispatch"},{v:"all",l:"All On Shift"},...shiftData.filter(t=>t.onShift&&t.id!==curTech).map(t=>({v:t.id,l:t.name}))]} style={{flex:1}}/>
          </div>
          <div style={{display:"flex",gap:6,marginBottom:12}}>
            <input value={msgText} onChange={e=>setMsgText(e.target.value)} placeholder="Type a message..." style={{...sl2(),flex:1,padding:"8px 10px"}} onKeyDown={e=>{if(e.key==="Enter"&&msgText.trim()){const now=new Date();const t=`${String(now.getHours()).padStart(2,"0")}${String(now.getMinutes()).padStart(2,"0")}`;setMessages(p=>[...p,{id:Date.now(),from:curTech,to:msgTo,text:msgText.trim(),time:t}]);setMsgText("")}}}/>
            <button style={bt(C.navy,C.white)} onClick={()=>{if(!msgText.trim())return;const now=new Date();const t=`${String(now.getHours()).padStart(2,"0")}${String(now.getMinutes()).padStart(2,"0")}`;setMessages(p=>[...p,{id:Date.now(),from:curTech,to:msgTo,text:msgText.trim(),time:t}]);setMsgText("")}}><Icon name="plane" size={12} color={C.white}/>Send</button>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:4}}>
            {messages.filter(m=>m.from===curTech||m.to===curTech||m.to==="all"||m.from==="dispatch").sort((a,b)=>b.id-a.id).map(m=>{const isMe=m.from===curTech;const sender=m.from==="dispatch"?"Dispatch":gt(m.from)?.name||m.from;const recipient=m.to==="all"?"All":m.to==="dispatch"?"Dispatch":gt(m.to)?.name||m.to;return (
              <div key={m.id} style={{...cardS(),borderLeft:`3px solid ${isMe?C.navy:C.gold}`}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
                  <span style={{fontSize:10,fontWeight:700,color:isMe?C.navy:C.gold}}>{isMe?"You":sender} → {isMe?recipient:m.to==="all"?"All":"You"}</span>
                  <span style={{fontSize:9,color:C.textMuted,fontFamily:"monospace"}}>{m.time}</span>
                </div>
                <div style={{fontSize:12,color:C.text}}>{m.text}</div>
              </div>)})}
          </div>
        </div>}

        {/* LOG TAB */}
        {mTab==="log"&&<div>
          <div style={{fontSize:11,fontWeight:700,color:C.textMuted,textTransform:"uppercase",letterSpacing:1,marginBottom:8}}>Activity</div>
          {log.map((l,i)=>(<div key={i} style={{background:l.x.includes("ASSIST")?C.redBg:C.white,borderRadius:8,display:"flex",gap:8,padding:"8px 10px",marginBottom:4,border:`1px solid ${l.x.includes("ASSIST")?C.red+"30":C.border}`}}><span style={{fontSize:10,color:l.x.includes("ASSIST")?C.red:C.navy,fontWeight:700,minWidth:34,fontFamily:"monospace"}}>{l.t}</span><span style={{fontSize:11,color:l.x.includes("ASSIST")?C.red:C.text}}>{l.x}</span></div>))}
        </div>}

        {/* LEADERBOARD TAB */}
        {mTab==="board"&&(()=>{const techStats=TECHS.map(t=>{const svcs=flights.flatMap(f=>f.services.filter(s=>s.assignee===t.id));const completed=svcs.filter(s=>s.status==="complete");const inProg=svcs.filter(s=>s.status==="in_progress"||s.status==="paused");const claimed=svcs.filter(s=>s.status==="claimed");const totalElapsed=completed.reduce((sum,s)=>sum+s.elapsed,0);const avgTime=completed.length>0?Math.floor(totalElapsed/completed.length):0;const byType={};completed.forEach(s=>{if(!byType[s.type])byType[s.type]={count:0,totalTime:0};byType[s.type].count++;byType[s.type].totalTime+=s.elapsed});const activeTime=inProg.reduce((sum,s)=>sum+getEl(s),0)+totalElapsed;const qaActive=activeQAs.filter(a=>a.tech===t.id);return{...t,completed:completed.length,inProgress:inProg.length,claimed:claimed.length,totalElapsed,avgTime,activeTime,byType,qaActive:qaActive.length,total:svcs.length}}).sort((a,b)=>b.completed-a.completed);return <div>
          <div style={{fontSize:11,fontWeight:700,color:C.textMuted,textTransform:"uppercase",letterSpacing:1,marginBottom:10}}>Leaderboard</div>
          {techStats.map((t,rank)=>(<div key={t.id} style={{...cardS(),borderLeft:`3px solid ${rank===0?C.gold:rank===1?"#9CA3AF":rank===2?"#B87333":C.border}`}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
              <div style={{width:28,height:28,borderRadius:"50%",background:rank===0?C.gold:rank===1?"#9CA3AF":rank===2?"#B87333":C.navy,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:C.white}}>{rank+1}</div>
              <div style={av2(C.navy)}>{t.ini}</div>
              <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:C.text}}>{t.name}</div><div style={{fontSize:10,color:C.textDim}}>{t.zone}</div></div>
              {t.inProgress>0&&<span style={bdg(C.amberBg,C.amber)}>{t.inProgress} active</span>}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:6,marginBottom:6}}>
              <div style={{background:C.greenBg,borderRadius:6,padding:"5px 7px",textAlign:"center"}}><div style={{fontSize:16,fontWeight:800,color:C.green}}>{t.completed}</div><div style={{fontSize:8,color:C.green,textTransform:"uppercase",fontWeight:600}}>Done</div></div>
              <div style={{background:C.blueBg,borderRadius:6,padding:"5px 7px",textAlign:"center"}}><div style={{fontSize:16,fontWeight:800,color:C.blue}}>{t.claimed}</div><div style={{fontSize:8,color:C.blue,textTransform:"uppercase",fontWeight:600}}>Claimed</div></div>
              <div style={{background:C.amberBg,borderRadius:6,padding:"5px 7px",textAlign:"center"}}><div style={{fontSize:14,fontWeight:700,color:C.amber,fontFamily:"monospace"}}>{fmtS(t.avgTime)}</div><div style={{fontSize:8,color:C.amber,textTransform:"uppercase",fontWeight:600}}>Avg Time</div></div>
              <div style={{background:C.purpleBg,borderRadius:6,padding:"5px 7px",textAlign:"center"}}><div style={{fontSize:14,fontWeight:700,color:C.purple,fontFamily:"monospace"}}>{fmtS(t.activeTime)}</div><div style={{fontSize:8,color:C.purple,textTransform:"uppercase",fontWeight:600}}>Total</div></div>
            </div>
            {Object.keys(t.byType).length>0&&<div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{Object.entries(t.byType).map(([type,d])=>(<span key={type} style={{...bdg((SVC[type]?.color||C.navy)+"18",SVC[type]?.color||C.navy),fontSize:10}}><Icon name={SVC[type]?.icon||"plane"} size={10} color={SVC[type]?.color||C.navy}/>{SVC[type]?.label||type}: {d.count} ({fmtS(Math.floor(d.totalTime/d.count))} avg)</span>))}</div>}
          </div>))}
        </div>})()}
      </div>

      {/* ACTIVE TASKS PANEL */}
      {activeQAs.length>0&&<div style={{position:"fixed",bottom:52,left:0,right:0,maxWidth:480,margin:"0 auto",background:C.bg,maxHeight:240,overflowY:"auto",zIndex:49,padding:"8px 10px",borderTop:`1px solid ${C.border}`,display:"flex",flexDirection:"column",gap:8}}>
        {activeQAs.map(a=>(<ActiveTaskCard key={a.qaId} task={a} flights={flights} onPause={()=>{if(a.paused){setActiveQAs(p=>p.map(x=>x.qaId===a.qaId?{...x,paused:false,startedAt:Date.now()}:x))}else{const el=a.elapsed+Math.floor((Date.now()-a.startedAt)/1000);setActiveQAs(p=>p.map(x=>x.qaId===a.qaId?{...x,paused:true,elapsed:el,startedAt:null}:x))}}} onAssist={()=>{setAssistAlert({techName:gt(curTech).name,label:a.label,tail:a.tail,target:null,time:new Date().toLocaleTimeString()})}} onComplete={()=>{const elapsed=Math.floor((Date.now()-a.startedAt)/1000);addLog(`${gt(curTech).name} stopped ${a.label} — ${a.tail} (${fmtS(elapsed)})`);sToast(`${a.label} done — ${fmtS(elapsed)}`);setActiveQAs(p=>p.filter(x=>x.qaId!==a.qaId))}} onAircraftChange={v=>{setActiveQAs(p=>p.map(x=>x.qaId===a.qaId?{...x,aircraftId:v,customTail:""}:x))}} onCustomAircraftChange={v=>{setActiveQAs(p=>p.map(x=>x.qaId===a.qaId?{...x,customTail:v}:x))}}/>))}
      </div>}

      {/* BOTTOM NAV — 6 tabs */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,maxWidth:480,margin:"0 auto",background:C.white,borderTop:`1px solid ${C.border}`,display:"flex",justifyContent:"space-around",padding:"6px 0",zIndex:50}}>
        {[{t:"tasks",i:"list",l:"Tasks"},{t:"tow",i:"tow",l:"Tow"},{t:"quick",i:"zap",l:"Quick"},{t:"msg",i:"clipboard",l:"Msg"},{t:"board",i:"star",l:"Board"},{t:"log",i:"clock",l:"Log"}].map(n=>(
          <button key={n.t} onClick={()=>setMTab(n.t)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:1,background:"none",border:"none",color:mTab===n.t?C.navy:C.textMuted,cursor:"pointer",fontSize:9,fontWeight:600,padding:"3px 6px"}}>
            <Icon name={n.i} size={18} color={mTab===n.t?C.navy:C.textMuted}/>{n.l}
          </button>))}
      </div>
    </div>);

  // ─── SHIFT MANAGEMENT MODAL ──────────────────────────────────────────
  const ShiftM=()=>{if(!shiftOpen)return null;return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div style={{background:C.white,borderRadius:16,maxWidth:440,width:"100%",boxShadow:"0 20px 60px rgba(0,0,0,0.3)"}}>
        <div style={{padding:"14px 20px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:C.navyDeep}}>
          <div style={{fontSize:15,fontWeight:700,color:C.white,display:"flex",alignItems:"center",gap:8}}><Icon name="user" size={16} color={C.gold}/>Shift Management</div>
          <button onClick={()=>setShiftOpen(false)} style={{background:"none",border:"none",cursor:"pointer"}}><Icon name="x" size={20} color={C.white}/></button>
        </div>
        <div style={{padding:"12px 20px"}}>
          {shiftData.map((t,i)=>(
            <div key={t.id} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 0",borderBottom:i<shiftData.length-1?`1px solid ${C.borderLight}`:"none"}}>
              <div onClick={()=>setShiftData(p=>p.map(x=>x.id===t.id?{...x,onShift:!x.onShift}:x))} style={{width:22,height:22,borderRadius:4,background:t.onShift?C.green:C.bg,border:`2px solid ${t.onShift?C.green:C.border}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}>
                {t.onShift&&<Icon name="check" size={14} color={C.white}/>}
              </div>
              <div style={av2(t.onShift?C.navy:C.textMuted)}>{t.ini}</div>
              <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600,color:t.onShift?C.text:C.textMuted}}>{t.name}</div><div style={{fontSize:10,color:C.textDim}}>{t.zone}</div></div>
              <input type="text" value={t.startTime} onChange={e=>setShiftData(p=>p.map(x=>x.id===t.id?{...x,startTime:e.target.value}:x))} style={{...sl2(),width:55,textAlign:"center",fontSize:11,padding:"4px"}}/>
              <span style={{fontSize:10,color:C.textMuted}}>—</span>
              <input type="text" value={t.endTime} onChange={e=>setShiftData(p=>p.map(x=>x.id===t.id?{...x,endTime:e.target.value}:x))} style={{...sl2(),width:55,textAlign:"center",fontSize:11,padding:"4px"}}/>
            </div>))}
        </div>
        <div style={{padding:"10px 20px",borderTop:`1px solid ${C.border}`,background:C.bg,display:"flex",justifyContent:"flex-end"}}>
          <button style={bt(C.navy,C.white)} onClick={()=>{setShiftOpen(false);sToast("Shift updated")}}>Done</button>
        </div>
      </div>
    </div>)};

  // ─── DISPATCH MESSAGING MODAL ────────────────────────────────────────
  const[dispMsgOpen,setDispMsgOpen]=useState(false);
  const DispMsgM=()=>{if(!dispMsgOpen)return null;return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div style={{background:C.white,borderRadius:16,maxWidth:400,width:"100%",boxShadow:"0 20px 60px rgba(0,0,0,0.3)",maxHeight:"80vh",display:"flex",flexDirection:"column"}}>
        <div style={{padding:"14px 20px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:C.navyDeep}}>
          <div style={{fontSize:15,fontWeight:700,color:C.white,display:"flex",alignItems:"center",gap:8}}><Icon name="clipboard" size={16} color={C.gold}/>Messages</div>
          <button onClick={()=>setDispMsgOpen(false)} style={{background:"none",border:"none",cursor:"pointer"}}><Icon name="x" size={20} color={C.white}/></button>
        </div>
        <div style={{padding:"12px 16px",borderBottom:`1px solid ${C.border}`}}>
          <div style={{display:"flex",gap:6}}>
            <Drop value={msgTo} onChange={v=>setMsgTo(v)} options={[{v:"all",l:"All On Shift"},...shiftData.filter(t=>t.onShift).map(t=>({v:t.id,l:t.name}))]} style={{flex:1}}/>
            <input value={msgText} onChange={e=>setMsgText(e.target.value)} placeholder="Type a message..." style={{...sl2(),flex:2,padding:"6px 10px"}} onKeyDown={e=>{if(e.key==="Enter"&&msgText.trim()){const now=new Date();const tm=`${String(now.getHours()).padStart(2,"0")}${String(now.getMinutes()).padStart(2,"0")}`;setMessages(p=>[...p,{id:Date.now(),from:"dispatch",to:msgTo,text:msgText.trim(),time:tm}]);setMsgText("")}}}/>
            <button style={bt(C.navy,C.white)} onClick={()=>{if(!msgText.trim())return;const now=new Date();const tm=`${String(now.getHours()).padStart(2,"0")}${String(now.getMinutes()).padStart(2,"0")}`;setMessages(p=>[...p,{id:Date.now(),from:"dispatch",to:msgTo,text:msgText.trim(),time:tm}]);setMsgText("")}}>Send</button>
          </div>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"8px 16px"}}>
          {messages.sort((a,b)=>b.id-a.id).map(m=>{const sender=m.from==="dispatch"?"Dispatch":gt(m.from)?.name||m.from;const recipient=m.to==="all"?"All":m.to==="dispatch"?"Dispatch":gt(m.to)?.name||m.to;const isDisp=m.from==="dispatch";return (
            <div key={m.id} style={{...cardS(),borderLeft:`3px solid ${isDisp?C.navy:C.gold}`}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
                <span style={{fontSize:10,fontWeight:700,color:isDisp?C.navy:C.gold}}>{sender} → {recipient}</span>
                <span style={{fontSize:9,color:C.textMuted,fontFamily:"monospace"}}>{m.time}</span>
              </div>
              <div style={{fontSize:12,color:C.text}}>{m.text}</div>
            </div>)})}
        </div>
      </div>
    </div>)};

  // ─── QA PICKER MODAL ───────────────────────────────────────────────────
  const QAPickerM=()=>{if(!qaPickerOpen)return null;const allFlights=flights;const isMisc=qaPickerOpen.hasMemo;return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div style={{background:C.white,borderRadius:16,maxWidth:320,width:"100%",boxShadow:"0 20px 60px rgba(0,0,0,0.3)"}}>
        <div style={{padding:"14px 20px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{fontSize:15,fontWeight:700,color:C.text,display:"flex",alignItems:"center",gap:8}}><Icon name={qaPickerOpen.i} size={16} color={qaPickerOpen.c}/>{qaPickerOpen.l}</div><button onClick={()=>{setQaPickerOpen(null);setQaPickerMemo("")}} style={{background:"none",border:"none",cursor:"pointer"}}><Icon name="x" size={20} color={C.textMuted}/></button></div>
        <div style={{padding:"14px 20px"}}>
          {isMisc&&<div style={{marginBottom:12}}><label style={{fontSize:10,fontWeight:600,color:C.textMuted,textTransform:"uppercase",display:"block",marginBottom:6}}>What are you doing?</label><input type="text" placeholder="Describe the task..." value={qaPickerMemo} onChange={e=>setQaPickerMemo(e.target.value)} style={{...sl2(),width:"100%"}}/></div>}
          <label style={{fontSize:10,fontWeight:600,color:C.textMuted,textTransform:"uppercase",display:"block",marginBottom:6}}>Aircraft (optional)</label>
          <Drop value={qaPickerAC} onChange={v=>setQaPickerAC(v)} options={[{v:"",l:"(No A/C)"},...allFlights.map(f=>({v:f.id,l:f.tail+" — "+f.type}))]} style={{width:"100%",marginBottom:10}}/>
          <input type="text" placeholder="or other tail number" value={qaPickerCustom} onChange={e=>setQaPickerCustom(e.target.value)} style={{...sl2(),width:"100%",marginBottom:12}}/>
          <button disabled={isMisc&&!qaPickerMemo.trim()} onClick={()=>{const fId=qaPickerAC||null;const tail=qaPickerCustom||flights.find(f=>f.id===qaPickerAC)?.tail||"—";const lbl=isMisc&&qaPickerMemo.trim()?`Misc: ${qaPickerMemo.trim()}`:qaPickerOpen.l;addLog(`${gt(curTech).name} started ${lbl} — ${tail}`);sToast(`${lbl}: started`);setActiveQAs(p=>[...p,{qaId:qaPickerOpen.id+Date.now(),label:lbl,icon:qaPickerOpen.i,color:qaPickerOpen.c,fId,tail,startedAt:Date.now(),tech:curTech,type:"quick",paused:false,elapsed:0}]);setQaPickerOpen(null);setQaPickerAC("");setQaPickerCustom("");setQaPickerMemo("")}} style={{...bt(qaPickerOpen.c,C.white),width:"100%",justifyContent:"center",opacity:isMisc&&!qaPickerMemo.trim()?.5:1,cursor:isMisc&&!qaPickerMemo.trim()?"not-allowed":"pointer"}}><Icon name="play" size={12} color={C.white}/>Start</button>
        </div>
      </div>
    </div>)};

  // ─── ASSIST ALERT OVERLAY (no hooks inside — auto-dismiss via setTimeout) ──
  const dismissAssist=useCallback(()=>setAssistAlert(null),[]);
  useEffect(()=>{if(!assistAlert)return;const id=setTimeout(dismissAssist,10000);return()=>clearTimeout(id)},[assistAlert,dismissAssist]);
  const AssistAlertM=()=>{if(!assistAlert)return null;return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.7)",zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={dismissAssist}>
      <div onClick={e=>e.stopPropagation()} style={{background:C.red,borderRadius:20,maxWidth:400,width:"100%",boxShadow:"0 20px 60px rgba(0,0,0,0.4)",padding:"28px 24px",textAlign:"center"}}>
        <div style={{width:56,height:56,borderRadius:"50%",background:"rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px"}}><Icon name="alert" size={32} color={C.white}/></div>
        <div style={{fontSize:18,fontWeight:800,color:C.white,marginBottom:6}}>ASSISTANCE NEEDED</div>
        <div style={{fontSize:15,fontWeight:600,color:C.white,marginBottom:4}}>{assistAlert.techName}</div>
        <div style={{fontSize:14,color:"rgba(255,255,255,0.9)",marginBottom:12}}>{assistAlert.label} on <b>{assistAlert.tail}</b></div>
        {assistAlert.target&&<div style={{background:"rgba(255,255,255,0.15)",borderRadius:8,padding:"6px 12px",display:"inline-block",marginBottom:10,fontSize:12,color:C.white}}>Requested: {gt(assistAlert.target)?.name||assistAlert.target}</div>}
        <div style={{fontSize:10,color:"rgba(255,255,255,0.6)",marginBottom:16}}>{assistAlert.time}</div>
        <div style={{display:"flex",gap:8}}>
          <button onClick={()=>{addLog(`${gt(curTech).name} responding to assist — ${assistAlert.label} on ${assistAlert.tail}`);sToast("On my way to assist");dismissAssist()}} style={{...bt(C.white,C.red),flex:1,justifyContent:"center",fontWeight:700}}>Respond</button>
          <button onClick={dismissAssist} style={{...bt("rgba(255,255,255,0.2)",C.white),flex:1,justifyContent:"center"}}>Dismiss</button>
        </div>
      </div>
    </div>)};

  // ─── ASSIGNMENT NOTIFICATION POPUP (large modal) ────────────────────────
  const unackNotifs=notifications.filter(n=>n.forTech===curTech&&!n.dismissed);
  const AssignmentPopup=()=>{if(unackNotifs.length===0)return null;const n=unackNotifs[0];const respond=(r)=>{const labels={omw:"On My Way",started:"Started",busy:"Busy",need_assist:"Will Need Assist",acknowledged:"Acknowledged"};addLog(`${gt(curTech).name} responded "${labels[r]}" to ${n.svcLabel} on ${n.tail}`);sToast(labels[r]);setNotifications(p=>p.map(x=>x.id===n.id?{...x,dismissed:true,response:r}:x))};return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:250,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div style={{background:C.white,borderRadius:20,maxWidth:380,width:"100%",boxShadow:"0 20px 60px rgba(0,0,0,0.3)",overflow:"hidden"}}>
        <div style={{background:C.navy,padding:"18px 20px",textAlign:"center"}}>
          <Icon name="clipboard" size={28} color={C.gold} style={{marginBottom:6}}/>
          <div style={{fontSize:16,fontWeight:800,color:C.white,letterSpacing:1}}>NEW ASSIGNMENT</div>
        </div>
        <div style={{padding:"18px 20px",textAlign:"center"}}>
          <div style={{fontSize:22,fontWeight:800,color:C.text,letterSpacing:2,marginBottom:4}}>{n.tail}</div>
          <div style={{fontSize:15,fontWeight:600,color:C.navy,marginBottom:4}}>{n.svcLabel}</div>
          <div style={{fontSize:11,color:C.textDim,marginBottom:16}}>Assigned by {n.from} at {n.time}</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            <button onClick={()=>respond("omw")} style={{...bt(C.blue,C.white),justifyContent:"center",padding:"12px"}}><Icon name="car" size={14} color={C.white}/>On My Way</button>
            <button onClick={()=>respond("started")} style={{...bt(C.green,C.white),justifyContent:"center",padding:"12px"}}><Icon name="play" size={14} color={C.white}/>Started</button>
            <button onClick={()=>respond("busy")} style={{...bt(C.orange,C.white),justifyContent:"center",padding:"12px"}}><Icon name="pause" size={14} color={C.white}/>Busy</button>
            <button onClick={()=>respond("need_assist")} style={{...bt(C.red,C.white),justifyContent:"center",padding:"12px"}}><Icon name="helpCircle" size={14} color={C.white}/>Will Need Assist</button>
          </div>
          <button onClick={()=>respond("acknowledged")} style={{...bt(C.bg,C.textDim),width:"100%",justifyContent:"center",marginTop:8,border:`1px solid ${C.border}`}}>Acknowledge</button>
        </div>
        {unackNotifs.length>1&&<div style={{padding:"8px 20px 14px",textAlign:"center",fontSize:11,color:C.textMuted}}>+{unackNotifs.length-1} more assignment{unackNotifs.length>2?"s":""}</div>}
      </div>
    </div>)};

  // ─── NOTE VIEW MODAL (dispatch reads ramp notes) ────────────────────
  const NoteViewM=()=>{if(!noteViewSvc)return null;const notes=svcNotes[noteViewSvc]||[];return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={()=>{setSvcNotes(p=>{const up={...p};if(up[noteViewSvc])up[noteViewSvc]=up[noteViewSvc].map(n=>({...n,read:true}));return up});setNoteViewSvc(null)}}>
      <div onClick={e=>e.stopPropagation()} style={{background:C.white,borderRadius:16,maxWidth:360,width:"100%",boxShadow:"0 20px 60px rgba(0,0,0,0.3)"}}>
        <div style={{padding:"14px 20px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:C.purple}}>
          <div style={{fontSize:15,fontWeight:700,color:C.white,display:"flex",alignItems:"center",gap:8}}><Icon name="clipboard" size={16} color={C.white}/>Ramp Notes</div>
          <button onClick={()=>{setSvcNotes(p=>{const up={...p};if(up[noteViewSvc])up[noteViewSvc]=up[noteViewSvc].map(n=>({...n,read:true}));return up});setNoteViewSvc(null)}} style={{background:"none",border:"none",cursor:"pointer"}}><Icon name="x" size={20} color={C.white}/></button>
        </div>
        <div style={{padding:"12px 20px",maxHeight:300,overflowY:"auto"}}>
          {notes.length===0&&<div style={{textAlign:"center",color:C.textMuted,padding:20}}>No notes</div>}
          {notes.map((n,i)=>(<div key={i} style={{...cardS(),borderLeft:`3px solid ${C.purple}`}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}><span style={{fontSize:11,fontWeight:700,color:C.purple}}>{gt(n.from)?.name||n.from}</span><span style={{fontSize:9,color:C.textMuted,fontFamily:"monospace"}}>{n.time}</span></div><div style={{fontSize:12,color:C.text}}>{n.text}</div></div>))}
        </div>
      </div>
    </div>)};

  // ─── PERSISTENT ASSIGNMENT BANNER (shows below header when popup dismissed but tasks not started) ──
  const pendingAssigns=notifications.filter(n=>n.forTech===curTech&&n.dismissed&&n.response!=="started");
  const AssignmentBanner=()=>{if(pendingAssigns.length===0)return null;return (
    <div style={{marginBottom:8}}>
      {pendingAssigns.slice(0,3).map(n=>(<div key={n.id} style={{background:C.blueBg,borderRadius:8,padding:"8px 12px",marginBottom:4,border:`1px solid ${C.blue}30`,display:"flex",alignItems:"center",justifyContent:"space-between",gap:8}}>
        <div><span style={{fontSize:12,fontWeight:700,color:C.blue}}>{n.tail}</span><span style={{fontSize:11,color:C.textDim}}> — {n.svcLabel}</span>{n.response&&<span style={{...bdg(C.amberBg,C.amber),marginLeft:6,fontSize:9}}>{{omw:"On My Way",busy:"Busy",need_assist:"Need Assist",acknowledged:"Ack"}[n.response]}</span>}</div>
        <button onClick={()=>{const fl=flights.find(f=>f.id===n.fId);const sv=fl?.services.find(s=>s.id===n.sId);if(sv&&sv.status==="claimed"){startS(n.fId,n.sId)}setNotifications(p=>p.filter(x=>x.id!==n.id))}} style={btSm(C.blue,C.white)}><Icon name="play" size={10} color={C.white}/>Go</button>
      </div>))}
    </div>)};

  // ═════════════════════════════════════════════════════════════════════════
  return (
    <div style={{fontFamily:"'Inter','Segoe UI',system-ui,sans-serif",background:C.bg,color:C.text,minHeight:"100vh",fontSize:14,overflowX:"hidden",maxWidth:"100vw"}}>
      <div style={{background:C.white,borderBottom:`1px solid ${C.border}`,padding:"6px 10px",display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:50,gap:6,flexWrap:"wrap"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,minWidth:0}}><div style={{width:30,height:30,background:`linear-gradient(135deg,${C.navy},${C.gold})`,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:15,color:C.white,flexShrink:0}}>M</div><div style={{minWidth:0}}><div style={{fontSize:13,fontWeight:700,letterSpacing:1.5,color:C.navy,textTransform:"uppercase",whiteSpace:"nowrap"}}>MissionBuilt</div><div style={{fontSize:9,color:C.gold,letterSpacing:2,textTransform:"uppercase",marginTop:-2}}>Deployments</div></div></div>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{display:"flex",background:C.bg,borderRadius:7,overflow:"hidden",border:`1px solid ${C.border}`}}>
            {["dispatch","linetech"].map(v=>(<button key={v} onClick={()=>setView(v)} style={{padding:"6px 10px",background:view===v?C.navy:"transparent",color:view===v?C.white:C.textDim,border:"none",cursor:"pointer",fontSize:11,fontWeight:600,display:"flex",alignItems:"center",gap:4}}><Icon name={v==="dispatch"?"grid":"user"} size={12} color={view===v?C.white:C.textDim}/>{v==="dispatch"?"Dispatch":"Ramp Op"}</button>))}
          </div>
          <button onClick={()=>setDarkMode(d=>!d)} style={{background:darkMode?"rgba(255,255,255,0.1)":C.bg,border:`1px solid ${C.border}`,borderRadius:7,padding:"5px 7px",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}} title={darkMode?"Light mode":"Dark mode"}><Icon name={darkMode?"sun":"moon"} size={14} color={darkMode?C.gold:C.navy}/></button>
          <div style={{display:"flex",alignItems:"center",gap:4}}><div style={{width:7,height:7,borderRadius:"50%",background:C.green}}/><span style={{fontSize:11,color:C.green,fontWeight:600}}>LIVE</span></div>
        </div>
      </div>
      {view==="dispatch"?DV():LTV()}
      <PersistentWatermark bottomOffset={view==="linetech"?46:0}/>
      {CLM()}{GPSM()}{TowM()}{QAPickerM()}{ShiftM()}{DispMsgM()}{NoteViewM()}{AssistAlertM()}{view==="linetech"&&AssignmentPopup()}
      {toast&&<div style={{position:"fixed",bottom:80,left:"50%",transform:"translateX(-50%)",background:C.green,color:C.white,padding:"10px 20px",borderRadius:10,fontSize:13,fontWeight:600,zIndex:300,boxShadow:"0 4px 20px rgba(0,0,0,0.15)",display:"flex",alignItems:"center",gap:8}}><Icon name="check" size={16} color={C.white}/>{toast}</div>}
      {!splashDone&&<SplashScreen onDone={()=>setSplashDone(true)}/>}
      <style>{`@media(max-width:768px){.sb-backdrop{display:block!important}}@keyframes notePulse{0%,100%{transform:scale(1)}50%{transform:scale(1.3)}}`}</style>
    </div>);
}