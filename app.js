
const DEMO_PATIENTS = [
  {
    id:"3B-10", room:"3B-10", preferredName:"Ms. Smith", hospitalDay:2,
    diet:"Heart Healthy", activity:"As Tolerated", oxygen:"Room Air",
    rn:"Sarah L.", na:"Mike R.", provider:"Dr. Williams", charge:"Brittany K.",
    matters:"Get stronger and go home.",
    goals:[{t:"Walk 3 times",done:true},{t:"Sit in chair for meals",done:true},{t:"Pain controlled",done:true}],
    mobility:"Independent", ambGoal:3, ambDone:3, fallRisk:"Low",
    painGoal:3, pain:2, painMed:"9:00 AM", painReassess:"10:00 AM", painReassessed:true,
    neuro:"Q4 Hours", bpGoal:"< 140/90",
    lines:["Peripheral IV","Telemetry"], tests:[],
    lastBM:"5/19 8:00 PM", weight:"154.8 lbs", discharge:"Today", dischargeGoal:"Home",
    barriers:[], educationComplete:true, carePlanCurrent:true, hapi:false, fall:false
  },
  {
    id:"3B-11", room:"3B-11", preferredName:"Mr. Johnson", hospitalDay:3,
    diet:"Regular", activity:"Assist x1", oxygen:"Room Air",
    rn:"Alex P.", na:"Jordan C.", provider:"Dr. Lee", charge:"Brittany K.",
    matters:"Walk safely with less help.",
    goals:[{t:"Walk 3 times",done:true},{t:"Work with PT",done:true},{t:"Prepare for discharge",done:false}],
    mobility:"Assist x1", ambGoal:3, ambDone:1, fallRisk:"Moderate",
    painGoal:4, pain:4, painMed:"9:15 AM", painReassess:"10:15 AM", painReassessed:true,
    neuro:"Q4 Hours", bpGoal:"< 160/90",
    lines:["Peripheral IV"], tests:["Echo 1:00 PM"],
    lastBM:"5/19 6:20 PM", weight:"182.1 lbs", discharge:"2+ Days", dischargeGoal:"Home",
    barriers:["Mobility"], educationComplete:true, carePlanCurrent:true, hapi:false, fall:false
  },
  {
    id:"3B-12", room:"3B-12", preferredName:"John", hospitalDay:3,
    diet:"Heart Healthy", activity:"As Tolerated", oxygen:"Room Air",
    rn:"Sarah L.", na:"Mike R.", provider:"Dr. Williams", charge:"Brittany K.",
    matters:"Go home and be independent again.",
    goals:[{t:"Walk 3 times",done:true},{t:"Sit in chair for meals",done:true},{t:"Pain controlled",done:true},{t:"Complete testing",done:false},{t:"Work with PT",done:false},{t:"Prepare for discharge",done:false}],
    mobility:"Assist x1", ambGoal:3, ambDone:1, fallRisk:"High",
    painGoal:3, pain:5, painMed:"9:15 AM", painReassess:"11:15 AM", painReassessed:false,
    neuro:"Q4 Hours", bpGoal:"< 140/90",
    lines:["Peripheral IV – Left Forearm","Telemetry"], tests:["Echocardiogram 2:00 PM","CT Head 4:30 PM"],
    lastBM:"5/19 8:00 PM", weight:"195.4 lbs", discharge:"Tomorrow", dischargeGoal:"Home with Home Health",
    barriers:["Pain","Mobility"], educationComplete:false, carePlanCurrent:true, hapi:false, fall:false
  },
  {
    id:"3B-13", room:"3B-13", preferredName:"Mrs. Davis", hospitalDay:1,
    diet:"Regular", activity:"As Tolerated", oxygen:"2L NC",
    rn:"Tina S.", na:"Mark H.", provider:"Dr. Carter", charge:"Brittany K.",
    matters:"Understand what happened.",
    goals:[{t:"Stroke education",done:true},{t:"Walk 3 times",done:true},{t:"Pain controlled",done:true}],
    mobility:"Assist x1", ambGoal:3, ambDone:3, fallRisk:"Moderate",
    painGoal:3, pain:1, painMed:"8:00 AM", painReassess:"9:00 AM", painReassessed:true,
    neuro:"Q2 Hours", bpGoal:"< 180/105",
    lines:["Peripheral IV","Telemetry"], tests:[],
    lastBM:"5/18 9:00 PM", weight:"168.0 lbs", discharge:"Today", dischargeGoal:"Home",
    barriers:[], educationComplete:true, carePlanCurrent:true, hapi:false, fall:false
  },
  {
    id:"3C-01", room:"3C-01", preferredName:"Mr. Brown", hospitalDay:4,
    diet:"Carb Controlled", activity:"Assist x1", oxygen:"Room Air",
    rn:"Kim R.", na:"Leslie M.", provider:"Dr. Green", charge:"Brittany K.",
    matters:"Get my strength back.",
    goals:[{t:"Walk 3 times",done:true},{t:"Blood sugar controlled",done:true},{t:"Prepare for discharge",done:false},{t:"Education complete",done:false}],
    mobility:"Assist x1", ambGoal:3, ambDone:2, fallRisk:"Moderate",
    painGoal:3, pain:3, painMed:"8:30 AM", painReassess:"9:30 AM", painReassessed:true,
    neuro:"Q4 Hours", bpGoal:"< 140/90",
    lines:["Peripheral IV"], tests:["Labs 8:00 AM"],
    lastBM:"5/19 2:00 PM", weight:"210.6 lbs", discharge:"2+ Days", dischargeGoal:"Rehab",
    barriers:["Placement"], educationComplete:false, carePlanCurrent:true, hapi:false, fall:false
  },
  {
    id:"3C-02", room:"3C-02", preferredName:"Ms. Wilson", hospitalDay:2,
    diet:"Regular", activity:"Assist x2", oxygen:"Room Air",
    rn:"Chris T.", na:"Nora D.", provider:"Dr. Lee", charge:"Brittany K.",
    matters:"Be able to walk to the bathroom.",
    goals:[{t:"Walk 3 times",done:false},{t:"Work with PT",done:false},{t:"Pain controlled",done:false}],
    mobility:"Assist x2", ambGoal:3, ambDone:0, fallRisk:"High",
    painGoal:3, pain:6, painMed:"8:45 AM", painReassess:"9:45 AM", painReassessed:true,
    neuro:"Q4 Hours", bpGoal:"< 140/90",
    lines:["Peripheral IV","Telemetry"], tests:["CT 2:00 PM"],
    lastBM:"5/18 7:00 PM", weight:"144.2 lbs", discharge:"2+ Days", dischargeGoal:"Rehab",
    barriers:["Mobility"], educationComplete:true, carePlanCurrent:true, hapi:false, fall:false
  },
  {
    id:"3C-03", room:"3C-03", preferredName:"Mr. Lee", hospitalDay:5,
    diet:"Low Sodium", activity:"As Tolerated", oxygen:"Room Air",
    rn:"Kim R.", na:"Leslie M.", provider:"Dr. Green", charge:"Brittany K.",
    matters:"Go home today.",
    goals:[{t:"Walk 3 times",done:true},{t:"Education complete",done:true},{t:"Discharge ready",done:true}],
    mobility:"Independent", ambGoal:3, ambDone:3, fallRisk:"Low",
    painGoal:3, pain:2, painMed:"7:30 AM", painReassess:"8:30 AM", painReassessed:true,
    neuro:"Q4 Hours", bpGoal:"< 140/90",
    lines:[], tests:[],
    lastBM:"5/19 10:00 PM", weight:"171.4 lbs", discharge:"Today", dischargeGoal:"Home",
    barriers:[], educationComplete:true, carePlanCurrent:true, hapi:false, fall:false
  },
  {
    id:"3C-04", room:"3C-04", preferredName:"Mrs. Garcia", hospitalDay:2,
    diet:"Heart Healthy", activity:"Assist x1", oxygen:"2L NC",
    rn:"Tina S.", na:"Mark H.", provider:"Dr. Carter", charge:"Brittany K.",
    matters:"Breathe easier and get home.",
    goals:[{t:"Walk 3 times",done:true},{t:"Wean oxygen",done:false},{t:"Education complete",done:false}],
    mobility:"Assist x1", ambGoal:3, ambDone:2, fallRisk:"Moderate",
    painGoal:3, pain:4, painMed:"9:00 AM", painReassess:"10:00 AM", painReassessed:true,
    neuro:"Q4 Hours", bpGoal:"< 140/90",
    lines:["Peripheral IV"], tests:["Echo Tomorrow"],
    lastBM:"5/19 3:10 PM", weight:"186.9 lbs", discharge:"2+ Days", dischargeGoal:"Home",
    barriers:["Oxygen"], educationComplete:false, carePlanCurrent:true, hapi:false, fall:false
  },
  {
    id:"3C-05", room:"3C-05", preferredName:"Mr. Martinez", hospitalDay:2,
    diet:"Regular", activity:"As Tolerated", oxygen:"Room Air",
    rn:"Chris T.", na:"Nora D.", provider:"Dr. Lee", charge:"Brittany K.",
    matters:"Get home to my family.",
    goals:[{t:"Walk 3 times",done:true},{t:"Pain controlled",done:true},{t:"Discharge ready",done:true}],
    mobility:"Independent", ambGoal:3, ambDone:3, fallRisk:"Low",
    painGoal:3, pain:1, painMed:"PRN", painReassess:"N/A", painReassessed:true,
    neuro:"Q4 Hours", bpGoal:"< 140/90",
    lines:[], tests:[],
    lastBM:"5/20 6:00 AM", weight:"176.2 lbs", discharge:"Today", dischargeGoal:"Home",
    barriers:[], educationComplete:true, carePlanCurrent:true, hapi:false, fall:false
  },
  {
    id:"3C-06", room:"3C-06", preferredName:"Ms. Taylor", hospitalDay:3,
    diet:"Cardiac", activity:"Assist x1", oxygen:"Room Air",
    rn:"Alex P.", na:"Jordan C.", provider:"Dr. Williams", charge:"Brittany K.",
    matters:"Get the pain under control.",
    goals:[{t:"Walk 3 times",done:false},{t:"Pain controlled",done:false},{t:"Prepare for discharge",done:false}],
    mobility:"Assist x1", ambGoal:3, ambDone:0, fallRisk:"High",
    painGoal:3, pain:7, painMed:"9:30 AM", painReassess:"10:30 AM", painReassessed:false,
    neuro:"Q4 Hours", bpGoal:"< 140/90",
    lines:["Peripheral IV","Telemetry"], tests:["Labs 6:00 AM"],
    lastBM:"5/18 9:30 PM", weight:"200.5 lbs", discharge:"2+ Days", dischargeGoal:"Home",
    barriers:["Pain","Mobility"], educationComplete:true, carePlanCurrent:true, hapi:false, fall:false
  }
];

const defaultState = {
  view:"command",
  selectedPatient:"3B-12",
  patients:DEMO_PATIENTS,
  unit:{name:"3B/3C Stroke Telemetry Unit", capacity:24},
  lastUpdated:new Date().toISOString()
};

let state = loadState();
let serverConnected = false;
let suppressServerSave = false;

function loadState(){
  try{
    const saved = sessionStorage.getItem("digitalWhiteboardState");
    return saved ? JSON.parse(saved) : structuredClone(defaultState);
  }catch(e){ return structuredClone(defaultState); }
}
function saveState(){
  state.lastUpdated = new Date().toISOString();
  sessionStorage.setItem("digitalWhiteboardState", JSON.stringify(state));
}
function fmtTime(d=new Date()){
  return d.toLocaleTimeString([], {hour:"numeric", minute:"2-digit"});
}
function fmtDate(d=new Date()){
  return d.toLocaleDateString([], {weekday:"long", month:"short", day:"numeric", year:"numeric"});
}
function currentPatient(){
  return state.patients.find(p=>p.id===state.selectedPatient) || state.patients[0];
}
function overallStatus(p){
  const overdue = (!p.painReassessed && p.pain >= 4) || p.ambDone < Math.max(0,p.ambGoal-2);
  const attention = p.ambDone < p.ambGoal || !p.educationComplete || p.barriers.length>0 || p.pain>=4;
  if(overdue) return "overdue";
  if(attention) return "attention";
  return "ontrack";
}
function statusLabel(s){return s==="ontrack"?"ON TRACK":s==="attention"?"ATTENTION":"OVERDUE";}
function statusClass(s){return s==="ontrack"?"green":s==="attention"?"amber":"red";}

function shell(inner, active){
  return `
  <div class="topbar">
    <div class="brand"><div class="logo-mark"></div><div><h1>ARNOT OGDEN MEDICAL CENTER</h1><small>3B/3C STROKE TELEMETRY UNIT</small></div></div>
    <div class="top-center"><h2>${active==="patient"?"DIGITAL PATIENT WHITEBOARD":active==="edit"?"STAFF EDIT MODE":"3B/3C UNIT COMMAND BOARD"}</h2><p>${active==="command"?"Real-Time Overview of Patient Care":"Safe, clear, patient-centered information"}</p></div>
    <div class="top-actions"><div class="staff-chip"><b>${escapeHtml(window.WhiteboardAuth?.name||"Staff")}</b><span>${escapeHtml(window.WhiteboardAuth?.role||"")}</span></div><div class="time-box">${fmtDate()}<strong id="clock">${fmtTime()}</strong></div>${active==="patient" && window.WhiteboardAuth?.canEdit()?`<button class="btn btn-gold" onclick="go('edit')">STAFF EDIT</button>`:`<button class="btn btn-light" onclick="go('patient')">PATIENT VIEW</button>`}<button class="btn btn-light" onclick="WhiteboardAuth.signOut('manual')">SIGN OUT</button></div>
  </div>
  <div class="layout">
    ${sidebar(active)}
    <main class="content">${inner}</main>
  </div>`;
}
function sidebar(active){
  const items=[
    ["command","▦","Unit Overview"],
    ["patient","⌂","Patient Board"]
  ];
  if(window.WhiteboardAuth?.canEdit()) items.push(["edit","✎","Staff Edit"]);
  return `<aside class="sidebar">
    ${items.map(([id,ic,label])=>`<a href="#" class="nav-item ${active===id?"active":""}" onclick="go('${id}');return false"><span>${ic}</span>${label}</a>`).join("")}
    ${window.WhiteboardAuth?.isAdmin()?`<a href="#" class="nav-item" onclick="exportData();return false"><span>⇩</span>Export Demo Data</a><a href="#" class="nav-item" onclick="resetDemo();return false"><span>↺</span>Reset Demo</a>`:""}
  </aside>`;
}

function render(){
  const app=document.getElementById("app");
  if(state.view==="patient") app.innerHTML=shell(patientView(),"patient");
  else if(state.view==="edit") app.innerHTML=shell(editView(),"edit");
  else app.innerHTML=shell(commandView(),"command");
}
function go(v){if(v==='edit' && !window.WhiteboardAuth?.canEdit()){toast('Editor access required.');return;} state.view=v;saveState();render();}
function selectPatient(id){state.selectedPatient=id;state.view="patient";saveState();render();}

function patientView(){
  const p=currentPatient();
  return `
  <div class="grid patient-grid">
    <section class="card span-12"><div class="body patient-header">
      <div><div class="small">ROOM</div><div class="patient-name">${p.room}</div><div class="small">PREFERRED NAME</div><div style="font-size:22px;font-weight:700">${p.preferredName}</div></div>
      <div class="meta"><label>Hospital Day</label><div>${p.hospitalDay}</div></div>
      <div class="meta"><label>Diet</label><div>${p.diet}</div><label>Activity</label><div>${p.activity}</div></div>
      <div class="callout"><b>CALL, DON'T FALL</b><br>Please call for help before getting out of bed.</div>
    </section>

    ${card("CARE TEAM", `
      <div class="team-row"><b>RN</b><span>${p.rn}</span></div>
      <div class="team-row"><b>Nursing Assistant</b><span>${p.na}</span></div>
      <div class="team-row"><b>Provider</b><span>${p.provider}</span></div>
      <div class="team-row"><b>Charge RN</b><span>${p.charge}</span></div>
      <div class="callout" style="margin-top:10px;text-align:center"><b>RN SHIFT</b><br>7 AM – 7 PM</div>`,3)}
    ${card("WHAT MATTERS MOST TO YOU TODAY?", `<div class="note">${p.matters}</div>`,3)}
    ${card("TODAY'S GOALS", p.goals.map(g=>`<div class="goal"><span class="status ${g.done?"green":"blue"}">${g.done?"✓":"○"}</span>${g.t}</div>`).join(""),3)}
    ${card("MOBILITY & SAFETY", `
      <div class="row"><b>Mobility Level</b><span class="status green">${p.mobility}</span></div>
      <div class="row"><b>Ambulation</b><span>${p.ambDone} / ${p.ambGoal}</span></div>
      <div class="row"><b>Fall Risk</b><span class="status ${p.fallRisk==="High"?"red":p.fallRisk==="Moderate"?"amber":"green"}">${p.fallRisk}</span></div>
      <div class="small" style="margin-top:12px">Call before getting up • Bed/chair alarm when ordered • Non-slip footwear</div>`,3)}

    ${card("PAIN", `
      <div class="row"><b>Pain Goal</b><span class="big-number">${p.painGoal}<span style="font-size:18px">/10</span></span></div>
      <div class="row"><b>Current Pain</b><span class="big-number" style="color:${p.pain>=4?"var(--red)":"var(--green)"}">${p.pain}<span style="font-size:18px">/10</span></span></div>
      <div class="callout ${!p.painReassessed?"danger":""}">Last pain medication: ${p.painMed}<br>Next reassessment: ${p.painReassess}</div>`,3)}
    ${card("STROKE / NEURO", `
      <div class="row"><b>Neuro Checks</b><span>${p.neuro}</span></div>
      <div class="row"><b>BP Goal</b><span>${p.bpGoal}</span></div>
      <div class="callout danger"><b>CALL STAFF IMMEDIATELY FOR NEW:</b><br>Face droop • Arm weakness • Speech difficulty • Vision change • Severe headache • New confusion</div>`,3)}
    ${card("TODAY'S CARE", `
      <div class="row"><b>Diet</b><span>${p.diet}</span></div>
      <div class="row"><b>Activity</b><span>${p.activity}</span></div>
      <div class="row"><b>Oxygen</b><span>${p.oxygen}</span></div>
      <div class="row"><b>Last BM</b><span>${p.lastBM}</span></div>
      <div class="row"><b>Daily Weight</b><span>${p.weight}</span></div>`,3)}
    ${card("LINES / DEVICES", p.lines.length?p.lines.map(x=>`<div class="goal"><span class="status green">✓</span>${x}</div>`).join(""):"<div>No active lines/devices shown.</div>",3)}
    ${card("TESTS / PROCEDURES", p.tests.length?p.tests.map(x=>`<div class="goal"><span class="status blue">•</span>${x}</div>`).join(""):"<div>No scheduled tests shown.</div>",3)}
    ${card("DISCHARGE PLANNING", `
      <div class="row"><b>Expected Discharge</b><span class="status amber">${p.discharge}</span></div>
      <div class="row"><b>Goal</b><span>${p.dischargeGoal}</span></div>
      <div class="row"><b>Barriers</b><span>${p.barriers.length?p.barriers.join(", "):"None identified"}</span></div>`,3)}

    <section class="card span-8"><div class="head">QUESTIONS FOR MY CARE TEAM</div><div class="body"><div class="note" style="text-align:left;font-size:20px">Ask us anything about your care, medications, tests, therapy, or discharge plan.</div></div></section>
    <section class="card span-4"><div class="head">BEFORE LEAVING THE ROOM</div><div class="body">
      <div class="goal"><span class="status green">✓</span>Call bell within reach</div>
      <div class="goal"><span class="status green">✓</span>Pain needs addressed</div>
      <div class="goal"><span class="status green">✓</span>Toileting needs addressed</div>
      <div class="goal"><span class="status green">✓</span>Safety needs addressed</div>
    </div></section>
  </div>`;
}

function roomManagementPanel(){
  if(!window.WhiteboardAuth?.isAdmin()) return "";
  return `
    <div class="card admin-room-card">
      <div class="head">ADMIN — ROOM MANAGEMENT</div>
      <div class="body">
        <div class="room-admin-add">
          <div class="field" style="margin:0;flex:1"><label>Add Room / Bed</label><input id="newRoomNumber" maxlength="20" placeholder="Example: 3B-13" onkeydown="if(event.key==='Enter'){event.preventDefault();addRoomFromAdmin();}"></div>
          <button class="btn btn-gold" onclick="addRoomFromAdmin()">+ ADD ROOM</button>
        </div>
        <div class="small" style="margin:8px 0 12px">Only administrators can change the unit room list. New rooms start with blank demo information.</div>
        <div class="room-admin-list">
          ${state.patients.map(x=>`<div class="room-admin-row"><b>${escapeHtml(x.room)}</b><button class="btn btn-light btn-danger-outline" onclick="removeRoomFromAdmin('${escapeHtml(x.room)}')">REMOVE</button></div>`).join("")}
        </div>
      </div>
    </div>`;
}

function editView(){
  const p=currentPatient();
  if(!p) return `${roomManagementPanel()}<div class="card"><div class="body">No rooms are configured. An administrator can add the first room above.</div></div>`;
  return `
    ${roomManagementPanel()}
    <div class="card"><div class="head">SELECT PATIENT</div><div class="body actions">
      ${state.patients.map(x=>`<button class="btn ${x.id===p.id?"btn-gold":"btn-light"}" onclick="editSelect('${x.id}')">${x.room}</button>`).join("")}
    </div></div>

    <div class="section-title">Patient & Encounter</div>
    <div class="card"><div class="body"><div class="form-grid">
      ${inputField("Room / Bed","room",p.room)}
      ${inputField("Preferred Name","preferredName",p.preferredName)}
      ${numberField("Hospital Day","hospitalDay",p.hospitalDay)}
      ${inputField("Diet","diet",p.diet)}
      ${inputField("Activity","activity",p.activity)}
      ${inputField("Oxygen","oxygen",p.oxygen)}
      ${inputField("RN","rn",p.rn)}
      ${inputField("Nursing Assistant","na",p.na)}
      ${inputField("Provider","provider",p.provider)}
      ${inputField("Charge RN","charge",p.charge)}
      ${inputField("Neuro Checks","neuro",p.neuro)}
      ${inputField("BP Goal","bpGoal",p.bpGoal)}
    </div></div></div>

    <div class="section-title">Patient Goal, Mobility & Pain</div>
    <div class="grid patient-grid">
      <div class="card span-4"><div class="head">WHAT MATTERS MOST</div><div class="body">
        <div class="field"><textarea onchange="updateField('matters',this.value)">${p.matters}</textarea></div>
      </div></div>
      <div class="card span-4"><div class="head">MOBILITY & SAFETY</div><div class="body">
        ${selectField("Mobility","mobility",p.mobility,["Independent","Assist x1","Assist x2","Bedrest"])}
        ${numberField("Ambulation Goal","ambGoal",p.ambGoal)}
        ${numberField("Ambulation Completed","ambDone",p.ambDone)}
        ${selectField("Fall Risk","fallRisk",p.fallRisk,["Low","Moderate","High"])}
      </div></div>
      <div class="card span-4"><div class="head">PAIN MANAGEMENT</div><div class="body">
        ${numberField("Pain Goal","painGoal",p.painGoal)}
        ${numberField("Current Pain","pain",p.pain)}
        ${inputField("Last Pain Medication","painMed",p.painMed)}
        ${inputField("Next Reassessment","painReassess",p.painReassess)}
        <div class="goal"><input type="checkbox" ${p.painReassessed?"checked":""} onchange="updateField('painReassessed',this.checked)"> Pain reassessment completed</div>
      </div></div>
    </div>

    <div class="section-title">Goals, Tests & Discharge</div>
    <div class="grid patient-grid">
      <div class="card span-4"><div class="head">TODAY'S GOALS</div><div class="body">
        ${p.goals.map((g,i)=>`<div class="goal"><input type="checkbox" ${g.done?"checked":""} onchange="toggleGoal(${i},this.checked)"><input style="flex:1;padding:8px;border:1px solid var(--border);border-radius:7px" value="${escapeHtml(g.t)}" onchange="renameGoal(${i},this.value)"></div>`).join("")}
        <button class="btn btn-light" onclick="addGoal()">+ Add Goal</button>
      </div></div>
      <div class="card span-4"><div class="head">TESTS / PROCEDURES</div><div class="body">
        ${p.tests.map((t,i)=>`<div class="goal"><input style="flex:1;padding:8px;border:1px solid var(--border);border-radius:7px" value="${escapeHtml(t)}" onchange="renameTest(${i},this.value)"><button class="btn btn-light" onclick="removeTest(${i})">Remove</button></div>`).join("")}
        <button class="btn btn-light" onclick="addTest()">+ Add Test / Procedure</button>
      </div></div>
      <div class="card span-4"><div class="head">DISCHARGE PLANNING</div><div class="body">
        ${inputField("Expected Discharge","discharge",p.discharge)}
        ${inputField("Discharge Goal","dischargeGoal",p.dischargeGoal)}
        ${inputField("Barriers (comma separated)","barriersText",p.barriers.join(", "),"updateBarriers(this.value)")}
        <div class="goal"><input type="checkbox" ${p.educationComplete?"checked":""} onchange="updateField('educationComplete',this.checked)"> Education complete</div>
        <div class="goal"><input type="checkbox" ${p.carePlanCurrent?"checked":""} onchange="updateField('carePlanCurrent',this.checked)"> Care plan current</div>
      </div></div>
    </div>

    <div class="actions" style="margin-top:14px">
      <button class="btn btn-gold" onclick="saveAndToast()">SAVE CHANGES</button>
      <button class="btn btn-navy" onclick="go('patient')">VIEW PATIENT BOARD</button>
      <button class="btn btn-light" onclick="go('command')">VIEW UNIT COMMAND BOARD</button>
    </div>
    <div class="small" style="margin-top:8px">Secure prototype mode: authenticated editor/admin changes are saved to Supabase. No Epic connection is enabled.</div>
  `;
}

function commandView(){
  const counts={ontrack:0,attention:0,overdue:0};
  state.patients.forEach(p=>counts[overallStatus(p)]++);
  const alerts=[];
  state.patients.forEach(p=>{
    if(!p.painReassessed && p.pain>=4) alerts.push(`${p.room}: Pain reassessment due`);
    if(p.ambDone<p.ambGoal) alerts.push(`${p.room}: Ambulation ${p.ambDone}/${p.ambGoal}`);
    if(!p.educationComplete) alerts.push(`${p.room}: Education incomplete`);
    if(p.barriers.length) alerts.push(`${p.room}: Discharge barrier – ${p.barriers.join(", ")}`);
  });
  const painCompliance=Math.round(state.patients.filter(p=>p.painReassessed).length/state.patients.length*100);
  const ambCompliance=Math.round(state.patients.filter(p=>p.ambDone>=p.ambGoal).length/state.patients.length*100);
  const eduCompliance=Math.round(state.patients.filter(p=>p.educationComplete).length/state.patients.length*100);
  const cpCompliance=Math.round(state.patients.filter(p=>p.carePlanCurrent).length/state.patients.length*100);
  const ready=state.patients.filter(p=>p.discharge==="Today" && p.barriers.length===0).length;
  return `
  <div class="card"><div class="body" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
    <b>View:</b>
    <button class="btn btn-navy" onclick="filterRooms('all')">All Rooms</button>
    <button class="btn btn-light" onclick="filterRooms('3B')">3B Only</button>
    <button class="btn btn-light" onclick="filterRooms('3C')">3C Only</button>
    <span class="badge">Census ${state.patients.length} / ${state.unit.capacity}</span>
    <span class="badge">On Track ${counts.ontrack}</span>
    <span class="badge">Attention ${counts.attention}</span>
    <span class="badge">Overdue ${counts.overdue}</span>
  </div></div>

  <div class="command-layout" style="margin-top:12px">
    <div><div id="roomGrid" class="room-grid">${state.patients.map(roomCard).join("")}</div></div>
    <div>
      ${card("UNIT OVERVIEW", `
        <div class="row"><b>Census</b><span class="big-number">${state.patients.length}/${state.unit.capacity}</span></div>
        <div class="row"><b>On Track</b><span class="status green">${counts.ontrack}</span></div>
        <div class="row"><b>Attention</b><span class="status amber">${counts.attention}</span></div>
        <div class="row"><b>Overdue</b><span class="status red">${counts.overdue}</span></div>`)}
      <div style="height:12px"></div>
      ${card("ACTIVE ALERTS", `<div class="alert-list">${alerts.slice(0,10).map(a=>`<div class="alert">• ${a}</div>`).join("")||"No active alerts."}</div>`)}
    </div>
  </div>

  <div class="section-title">Unit KPIs</div>
  <div class="kpi-grid">
    ${kpi("Pain Reassessment",painCompliance+"%")}
    ${kpi("Ambulation Goal Met",ambCompliance+"%")}
    ${kpi("Stroke / Education",eduCompliance+"%")}
    ${kpi("Care Plans Current",cpCompliance+"%")}
    ${kpi("Falls",state.patients.filter(p=>p.fall).length)}
    ${kpi("HAPI",state.patients.filter(p=>p.hapi).length)}
  </div>

  <div class="section-title">Discharge</div>
  <div class="kpi-grid">
    ${kpi("Expected Today",state.patients.filter(p=>p.discharge==="Today").length)}
    ${kpi("Ready for Discharge",ready)}
    ${kpi("With Barriers",state.patients.filter(p=>p.barriers.length).length)}
    ${kpi("Education Incomplete",state.patients.filter(p=>!p.educationComplete).length)}
    ${kpi("Pain Follow-up Due",state.patients.filter(p=>!p.painReassessed && p.pain>=4).length)}
    ${kpi("Ambulation Not Met",state.patients.filter(p=>p.ambDone<p.ambGoal).length)}
  </div>

  <div class="card" style="margin-top:14px"><div class="head">EPIC INTEGRATION STATUS</div><div class="body">
    <b>Mode:</b> <span id="syncMode">${serverConnected?"Authenticated Supabase":"Secure offline / locked"}</span> &nbsp; • &nbsp;
    <b>Epic Adapter:</b> Ready for hospital-approved API service &nbsp; • &nbsp;
    <b>Last updated:</b> ${new Date(state.lastUpdated).toLocaleString()}
    <div class="small" style="margin-top:8px">Production deployment should use secure server-side authentication, audit logging, role-based access, device management, automatic session timeout, and only the minimum necessary PHI.</div>
  </div>`;
}
function roomCard(p){
  const s=overallStatus(p);
  return `<div class="room-card ${s}" data-room="${p.room}" onclick="selectPatient('${p.id}')">
    <div class="room-top"><div class="room-num">${p.room}</div><span class="dot ${statusClass(s)}"></span></div>
    <div style="font-weight:700;margin:4px 0 10px">${p.preferredName}</div>
    <div class="row"><span>Goals</span><b>${p.goals.filter(g=>g.done).length}/${p.goals.length}</b></div>
    <div class="row"><span>Pain</span><b>${p.pain}/10</b></div>
    <div class="row"><span>Ambulation</span><b>${p.ambDone}/${p.ambGoal}</b></div>
    <div class="row"><span>Tests</span><b>${p.tests[0]||"None"}</b></div>
    <div class="row"><span>Discharge</span><b>${p.discharge}</b></div>
    <div style="margin-top:10px"><span class="status ${statusClass(s)}">${statusLabel(s)}</span></div>
  </div>`;
}
function card(title,body,span){
  return `<section class="card ${span?`span-${span}`:""}"><div class="head">${title}</div><div class="body">${body}</div></section>`;
}
function kpi(label,value){return `<div class="kpi"><div class="small">${label}</div><div class="value">${value}</div></div>`}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function inputField(label,key,val,custom){
  const onchange=custom||`updateField('${key}',this.value)`;
  return `<div class="field"><label>${label}</label><input value="${escapeHtml(val??"")}" onchange="${onchange}"></div>`;
}
function numberField(label,key,val){
  return `<div class="field"><label>${label}</label><input type="number" value="${Number(val)||0}" onchange="updateField('${key}',Number(this.value))"></div>`;
}
function selectField(label,key,val,opts){
  return `<div class="field"><label>${label}</label><select onchange="updateField('${key}',this.value)">${opts.map(o=>`<option ${o===val?"selected":""}>${o}</option>`).join("")}</select></div>`;
}
function queueServerSave(){
  saveState();
  if(serverConnected && !suppressServerSave){
    WhiteboardSync.savePatient(currentPatient()).then(r=>{
      if(!r.ok && !r.offline) console.warn("Server save failed",r);
    });
  }
}
function updateField(key,val){if(!window.WhiteboardAuth?.canEdit()) return; currentPatient()[key]=val;queueServerSave();}
function updateBarriers(v){currentPatient().barriers=v.split(",").map(x=>x.trim()).filter(Boolean);queueServerSave();}
function toggleGoal(i,val){currentPatient().goals[i].done=val;queueServerSave();}
function renameGoal(i,val){currentPatient().goals[i].t=val;queueServerSave();}
function addGoal(){currentPatient().goals.push({t:"New goal",done:false});queueServerSave();render();}
function renameTest(i,val){currentPatient().tests[i]=val;queueServerSave();}
function addTest(){currentPatient().tests.push("New test / procedure");queueServerSave();render();}
function removeTest(i){currentPatient().tests.splice(i,1);queueServerSave();render();}
function editSelect(id){state.selectedPatient=id;saveState();render();}
async function saveAndToast(){
  if(!window.WhiteboardAuth?.canEdit()){toast('Editor access required.');return;}
  saveState();
  if(serverConnected){
    const r=await WhiteboardSync.savePatient(currentPatient());
    toast(r.ok?"Changes saved to shared server.":"Saved locally; server unavailable.");
  }else toast("Changes saved locally.");
}
function toast(msg){
  const t=document.createElement("div");t.className="toast";t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),1800);
}
function filterRooms(prefix){
  document.querySelectorAll(".room-card").forEach(el=>{
    el.classList.toggle("hidden", prefix!=="all" && !el.dataset.room.startsWith(prefix));
  });
}
async function addRoomFromAdmin(){
  if(!window.WhiteboardAuth?.isAdmin()){toast('Admin access required.');return;}
  const input=document.getElementById('newRoomNumber');
  const room=(input?.value||'').trim().toUpperCase();
  if(!room){toast('Enter a room number.');return;}
  if(!/^[A-Z0-9]+[- ][A-Z0-9]+$/.test(room)){toast('Use a room format such as 3B-13.');return;}
  const r=await WhiteboardSync.addRoom(room);
  if(!r.ok){toast(r.error||'Unable to add room.');return;}
  await loadFromServer();
  state.selectedPatient=room;
  saveState();
  render();
  toast(`Room ${room} added.`);
}

async function removeRoomFromAdmin(room){
  if(!window.WhiteboardAuth?.isAdmin()){toast('Admin access required.');return;}
  const clean=String(room||'').trim().toUpperCase();
  if(!confirm(`Remove room ${clean} from this prototype?\n\nThis removes its current demo whiteboard record. The action is audit logged.`)) return;
  const r=await WhiteboardSync.removeRoom(clean);
  if(!r.ok){toast(r.error||'Unable to remove room.');return;}
  await loadFromServer();
  toast(`Room ${clean} removed.`);
}

async function resetDemo(){
  if(!window.WhiteboardAuth?.isAdmin()){toast('Admin access required.');return;}
  if(confirm("Reset all prototype data to the demo defaults?")){
    if(serverConnected){
      await WhiteboardSync.reset();
      await loadFromServer();
    }else{
      sessionStorage.removeItem("digitalWhiteboardState");
      state=structuredClone(defaultState);saveState();render();
    }
  }
}
async function exportData(){
  if(!window.WhiteboardAuth?.isAdmin()){toast('Admin access required.');return;}
  await window.WhiteboardAuth?.logEvent('demo_export',{format:'json'});
  const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="3B3C-whiteboard-data.json";
  a.click();
  URL.revokeObjectURL(a.href);
}
async function loadFromServer(){
  if(typeof WhiteboardSync==="undefined") return false;
  const remote=await WhiteboardSync.load();
  if(!remote) { serverConnected=false; return false; }
  serverConnected=true;
  suppressServerSave=true;
  state.patients=remote.patients;
  state.unit=remote.unit || state.unit;
  if(!state.patients.find(p=>p.id===state.selectedPatient) && state.patients[0]) state.selectedPatient=state.patients[0].id;
  saveState();
  suppressServerSave=false;
  render();
  return true;
}
async function boot(){
  const authenticated = await window.WhiteboardAuth.init();
  if(!authenticated) return;
  await startAuthenticatedApp();
}

async function startAuthenticatedApp(){
  render();
  const ok=await loadFromServer();
  if(ok){
    WhiteboardSync.startPolling(remote=>{
      if(state.view==="edit") return;
      suppressServerSave=true;
      state.patients=remote.patients;
      state.unit=remote.unit||state.unit;
      saveState();
      suppressServerSave=false;
      render();
    },5000);
  }
}

window.whiteboardAuthenticated = async function(){
  state = structuredClone(defaultState);
  await startAuthenticatedApp();
};

window.resetWhiteboardStateAfterLogout = function(){
  serverConnected=false;
  state=structuredClone(defaultState);
};

setInterval(()=>{const c=document.getElementById("clock");if(c)c.textContent=fmtTime();},1000);
boot();
