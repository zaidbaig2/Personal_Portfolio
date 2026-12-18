"use strict";
const $=id=>document.getElementById(id);
const esc=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const projects=[
 {id:"calculator",name:"Scientific Foundations Calculator",title:"C Calculator",categories:["c"],tech:["C","Arithmetic"],description:"A calculator for basic arithmetic operations, built as an early programming project.",color:"#204f95",bg:"#e6edf9",visual:'<div class="preview-header">Calculator</div><div class="preview-display"><span>128</span></div><div class="preview-grid"><b>7</b><b>8</b><b>9</b><b>÷</b><b>4</b><b>5</b><b>6</b><b>×</b><b>1</b><b>2</b><b>3</b><b>=</b></div>',demo:"Perform addition, subtraction, multiplication and division with a browser calculator."},
 {id:"voting",title:"Student Voting System",categories:["web"],tech:["University Societies","Voting Workflow"],description:"A university society-based voting system in which students can select candidates and view results.",color:"#357b6c",bg:"#e5f1ed",visual:'<div class="preview-header">Society election</div><div class="preview-status"><span>Votes cast</span><span>23</span></div><div class="preview-bars"><span style="height:95%"></span><span style="height:62%"></span><span style="height:46%"></span><span style="height:25%"></span></div><div class="preview-row"></div>',demo:"Choose a society, cast a demo vote, and view its live results. One demo vote per society."},
 {id:"cgpa",title:"CGPA Calculator",categories:["python"],tech:["Python","GPA Calculation"],description:"Calculates weighted CGPA from course credit hours and grade points.",color:"#4b56a0",bg:"#eceafa",visual:'<div class="preview-header">Grade calculation</div><div class="preview-metric">3.67 <small style="font-size:11px">/ 4.00</small></div><div class="preview-row"></div><div class="preview-row short"></div><div class="preview-status"><span>Credit hours</span><span>15</span></div>',demo:"Add course credit hours and grade points, then calculate your weighted CGPA."},
 {id:"students",title:"Student Management System",categories:["web"],tech:["CRUD","Student Records"],description:"Organizes student information, including names, roll numbers, and departments.",color:"#386ca0",bg:"#e5f1fc",visual:'<div class="preview-header">Student directory</div><div class="preview-status"><span>Name</span><span>Roll no.</span></div><div class="preview-chip">Ayesha · BIT-001</div><div class="preview-chip">Ahmed · BIT-002</div><div class="preview-row short"></div>',demo:"Create, search, edit and delete fictional student records in this interactive demo."},
 {id:"plant",title:"Doctor Plant",categories:["mobile"],tech:["Flutter","Dart"],description:"A mobile application concept for identifying plant care needs and encouraging healthier plants.",color:"#3c794d",bg:"#e2f2e4",visual:'<div class="preview-header">Doctor Plant</div><div class="preview-icon">🌿</div><div class="preview-chip">Plant care</div>',demo:"Upload a plant photo for preview and select visible symptoms to get basic care guidance. This web demo does not provide AI image diagnosis."},
 {id:"cipher",title:"Encryption & Decryption Tool",categories:["python"],tech:["Python","Caesar Cipher"],description:"An educational text transformation tool for encrypting and decrypting messages.",color:"#8b5f28",bg:"#f9ecda",visual:'<div class="preview-header">Text encryption</div><div class="preview-chip">HELLO</div><div class="preview-status"><span>Shift +3</span><span>Encrypt</span></div><div class="preview-chip">KHOOR</div>',demo:"Try an educational Caesar cipher. It is not secure encryption for sensitive information."},
 {id:"exam",title:"ExamSphere",categories:["web"],tech:["Online Exam","Distributed Systems"],description:"An online examination system with student assessment and teacher management workflows.",color:"#234e87",bg:"#e5edf9",visual:'<div class="preview-header">ExamSphere</div><div class="preview-status"><span>Question 1 of 3</span><span>Exam</span></div><div class="preview-row"></div><div class="preview-chip">◉ Option A</div><div class="preview-chip">○ Option B</div>',demo:"Try a student exam, see your score, then switch to teacher mode to add questions and inspect results."}
];
const renderProjects=(filter="all")=>{
 $("projectGrid").innerHTML=projects.filter(p=>filter==="all"||p.categories.includes(filter)).map(p=>`<article class="project-card"><div class="project-preview" style="--preview-bg:${p.bg};--preview-color:${p.color}"><div class="preview-object" aria-hidden="true">${p.visual}</div></div><div class="project-content"><h3>${p.title}</h3><p>${p.description}</p><div class="project-tech">${p.tech.map(t=>`<span>${t}</span>`).join("")}</div><button class="launch" data-project="${p.id}" type="button">Launch interactive demo</button></div></article>`).join("");
};
renderProjects();
$("projectFilters").addEventListener("click",e=>{
 const b=e.target.closest("button[data-filter]");if(!b)return;
 document.querySelectorAll(".filter").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b))});
 renderProjects(b.dataset.filter);
});
$("menuToggle").onclick=()=>{const open=$("navLinks").classList.toggle("open");$("menuToggle").setAttribute("aria-expanded",String(open))};
$("navLinks").addEventListener("click",e=>{if(e.target.tagName==="A"){$("navLinks").classList.remove("open");$("menuToggle").setAttribute("aria-expanded","false")}});
const cvURL=document.querySelector('a[download]').getAttribute("href");
$("viewCV").onclick=()=>{$("cvFrame").src=cvURL;$("cvDialog").showModal()};
$("closeCV").onclick=()=>$("cvDialog").close();
let toastTimer;function toast(message){$("toast").textContent=message;$("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),3000)}
let currentProject=null,cleanup=null;
function mountProject(id){
 if(cleanup){cleanup();cleanup=null}
 const p=projects.find(x=>x.id===id);if(!p)return;
 currentProject=id;$("demoTitle").textContent=p.title;$("demoTech").textContent=p.tech.join(" · ");$("demoDescription").textContent=p.demo;
 $("demoBody").innerHTML="";demos[id]();
}
$("projectGrid").addEventListener("click",e=>{const b=e.target.closest("[data-project]");if(b){mountProject(b.dataset.project);$("demoDialog").showModal()}});
$("closeDemo").onclick=()=>$("demoDialog").close();
$("resetDemo").onclick=()=>mountProject(currentProject);
$("demoDialog").addEventListener("close",()=>{if(cleanup){cleanup();cleanup=null}});
const demos={calculator:calculatorDemo,voting:votingDemo,cgpa:cgpaDemo,students:studentsDemo,plant:plantDemo,cipher:cipherDemo,exam:examDemo};

function calculatorDemo(){
 $("demoBody").innerHTML=`<div class="calc-container"><div id="calcDisplay" class="calc-display" aria-live="polite">0</div><div class="calc-keys" id="calcKeys">${["AC","±","%","÷","7","8","9","×","4","5","6","−","1","2","3","+","0",".","="].map(k=>`<button type="button" data-key="${k}" class="${k==="0"?"wide ": ""}${k==="="?"equal":(["AC","±","%","÷","×","−","+"].includes(k)?"operator":"")}">${k}</button>`).join("")}</div></div>`;
 let display="0",stored=null,op=null,fresh=false;
 const show=()=>$("calcDisplay").textContent=display;
 const calculate=(a,b,operator)=>operator==="+"?a+b:operator==="−"?a-b:operator==="×"?a*b:operator==="÷"?(b===0?NaN:a/b):b;
 const format=n=>Number.isFinite(n)?String(Number(n.toPrecision(12))):"Error";
 function input(k){
  if(k==="AC"){display="0";stored=null;op=null;fresh=false}
  else if(k==="±"){if(display!=="Error")display=format(-Number(display))}
  else if(k==="%"){if(display!=="Error")display=format(Number(display)/100)}
  else if(/[0-9.]/.test(k)){
    if(fresh||display==="Error"){display="0";fresh=false}
    if(k==="."){if(!display.includes("."))display+="."}
    else if(display==="0")display=k;else if(display.length<15)display+=k;
  }else if(["+","−","×","÷"].includes(k)){
    if(display==="Error"){display="0";stored=null;op=null}
    if(stored!==null&&op&&!fresh)display=format(calculate(stored,Number(display),op));
    if(display==="Error"){stored=null;op=null;fresh=true}
    else{stored=Number(display);op=k;fresh=true}
  }else if(k==="="&&stored!==null&&op){display=format(calculate(stored,Number(display),op));stored=null;op=null;fresh=true}
  show();
 }
 $("calcKeys").onclick=e=>{let k=e.target.closest("[data-key]");if(k)input(k.dataset.key)};
 const keyboard=e=>{if(!$("demoDialog").open)return;let key={"*":"×","/":"÷","-":"−","Enter":"=","Escape":null,"Backspace":"AC"}[e.key]??e.key;if("0123456789.+−×÷=".includes(key)||key==="AC"){e.preventDefault();input(key)}};
 document.addEventListener("keydown",keyboard);cleanup=()=>document.removeEventListener("keydown",keyboard);
}

function votingDemo(){
 const societies={"Technology Society":["Ayesha","Hamza","Sana"],"Sports Society":["Bilal","Haris","Noor"],"Arts & Culture Society":["Sara","Ahmed","Hiba"]};
 const counts={}; Object.keys(societies).forEach(s=>counts[s]=[0,0,0]);
 const votes={};
 $("demoBody").innerHTML='<h3>University society election</h3><label>Choose society<select id="societySelect">'+Object.keys(societies).map(s=>`<option>${s}</option>`).join("")+'</select></label><form id="voteForm"><div id="voteCandidates"></div><button class="demo-button" id="castVote" type="submit">Cast vote</button></form><div class="result-panel" id="voteResult"></div><p class="muted-note">Illustrative candidates only. Votes stay in this demonstration and are not university election records.</p>';
 function draw(){const s=$("societySelect").value;const voted=votes[s]!==undefined;
 $("voteCandidates").innerHTML=societies[s].map((c,i)=>`<label class="vote-option"><input type="radio" name="candidate" value="${i}" required ${voted?"disabled":""} ${votes[s]===i?"checked":""}><span>${c}</span></label>`).join("");
 $("castVote").disabled=voted;$("castVote").textContent=voted?"Vote submitted":"Cast vote";
 const total=counts[s].reduce((a,b)=>a+b,0);
 $("voteResult").innerHTML=`<h3>Live results — ${total} vote${total===1?"":"s"}</h3>`+societies[s].map((c,i)=>{const pct=total?Math.round(counts[s][i]/total*100):0;return `<div class="vote-line"><span>${c}</span><span>${counts[s][i]} (${pct}%)</span></div><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>`}).join("");
 }
 $("societySelect").onchange=draw;$("voteForm").onsubmit=e=>{e.preventDefault();let s=$("societySelect").value;if(votes[s]!==undefined)return;const chosen=new FormData(e.target).get("candidate");if(chosen===null)return;let i=Number(chosen);counts[s][i]++;votes[s]=i;draw();toast("Your demo vote has been submitted.")};draw();
}

function cgpaDemo(){
 $("demoBody").innerHTML='<h3>Course grades</h3><form id="cgpaForm"><div class="course-row"><b>Course</b><b>Credits</b><b>Grade point</b><span></span></div><div id="courses"></div><div class="demo-actions"><button class="demo-button secondary" id="addCourse" type="button">+ Add course</button><button class="demo-button" type="submit">Calculate CGPA</button></div></form><div class="result-panel"><p>Weighted CGPA (4.00 scale)</p><div id="cgpaResult" class="result-value">—</div><p id="cgpaCredits">Enter your courses and grades.</p></div>';
 let n=0;
 function add(name="",credits=3,grade="4"){n++;const row=document.createElement("div");row.className="course-row";row.innerHTML=`<input aria-label="Course ${n} name" placeholder="Course ${n}" value="${esc(name)}"><input aria-label="Course ${n} credit hours" class="credit" type="number" min="1" max="12" step="1" value="${credits}" required><select class="grade" aria-label="Course ${n} grade point">${[4,3.7,3.3,3,2.7,2.3,2,1.7,1.3,1,0].map(x=>`<option value="${x}" ${String(x)===String(grade)?"selected":""}>${x.toFixed(2)}</option>`).join("")}</select><button type="button" aria-label="Remove course ${n}" class="danger">×</button>`;row.querySelector("button").onclick=()=>{if($("courses").children.length>1)row.remove();else toast("At least one course is required.")};$("courses").appendChild(row)}
 add("Programming",3,4);add("Database",3,3.3);add("Cloud Computing",3,3.7);
 $("addCourse").onclick=()=>add();
 $("cgpaForm").onsubmit=e=>{e.preventDefault();let sum=0,credits=0;for(const row of $("courses").children){const c=Number(row.querySelector(".credit").value),g=Number(row.querySelector(".grade").value);credits+=c;sum+=c*g}$("cgpaResult").textContent=credits?(sum/credits).toFixed(2):"—";$("cgpaCredits").textContent=credits+" total credit hours · Weighted grade points: "+sum.toFixed(2)};
}

function studentsDemo(){
 let records=[{id:1,name:"Ayesha Khan",roll:"BIT-001",dept:"IT"},{id:2,name:"Ahmed Ali",roll:"BCS-002",dept:"CS"},{id:3,name:"Sara Noor",roll:"BBA-003",dept:"BBA"}],editing=null,nextId=4;
 $("demoBody").innerHTML='<h3>Student records</h3><form id="studentForm"><div class="form-grid"><label>Name<input id="studentName" required maxlength="80" placeholder="Full name"></label><label>Roll number<input id="studentRoll" required maxlength="25" placeholder="BIT-004"></label><label>Department<select id="studentDept"><option>IT</option><option>CS</option><option>BBA</option><option>SE</option><option>Other</option></select></label></div><div class="demo-actions"><button class="demo-button" id="saveStudent" type="submit">Add student</button><button class="demo-button secondary" id="cancelEdit" type="button" hidden>Cancel edit</button></div><p id="studentMessage" class="error-text"></p></form><label>Search students<input id="studentSearch" type="search" placeholder="Name, roll or department"></label><div class="table-scroll"><table class="demo-table"><thead><tr><th>Name</th><th>Roll</th><th>Department</th><th>Actions</th></tr></thead><tbody id="studentBody"></tbody></table></div><p id="studentCount" class="muted-note"></p>';
 function draw(){const q=$("studentSearch").value.trim().toLowerCase();let shown=records.filter(r=>[r.name,r.roll,r.dept].some(v=>v.toLowerCase().includes(q)));$("studentBody").innerHTML=shown.map(r=>`<tr><td>${esc(r.name)}</td><td>${esc(r.roll)}</td><td>${esc(r.dept)}</td><td><button class="table-action" data-edit="${r.id}">Edit</button><button class="table-action danger" data-delete="${r.id}">Delete</button></td></tr>`).join("")||'<tr><td colspan="4">No matching records.</td></tr>';$("studentCount").textContent=`${shown.length} of ${records.length} demo student records`}
 function reset(){editing=null;$("studentForm").reset();$("studentMessage").textContent="";$("cancelEdit").hidden=true;$("saveStudent").textContent="Add student"}
 $("studentForm").onsubmit=e=>{e.preventDefault();let name=$("studentName").value.trim(),roll=$("studentRoll").value.trim(),dept=$("studentDept").value;if(!name||!roll){$("studentMessage").textContent="Enter both name and roll number.";return}if(records.some(r=>r.id!==editing&&r.roll.toLowerCase()===roll.toLowerCase())){$("studentMessage").textContent="Roll number already exists.";return}if(editing!==null)records=records.map(r=>r.id===editing?{id:editing,name,roll,dept}:r);else records.push({id:nextId++,name,roll,dept});reset();draw();toast("Student record saved.")};
 $("cancelEdit").onclick=reset;$("studentSearch").oninput=draw;$("studentBody").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.edit){editing=Number(b.dataset.edit);const r=records.find(x=>x.id===editing);$("studentName").value=r.name;$("studentRoll").value=r.roll;$("studentDept").value=r.dept;$("saveStudent").textContent="Update student";$("cancelEdit").hidden=false;$("studentName").focus()}else if(b.dataset.delete){let id=Number(b.dataset.delete);records=records.filter(r=>r.id!==id);if(editing===id)reset();draw();toast("Student deleted.")}};draw();
}

function plantDemo(){
 $("demoBody").innerHTML='<h3>Plant care assistant</h3><div class="plant-upload"><label>Plant photo (optional)<input type="file" id="plantFile" accept="image/*"></label><img id="plantPreview" alt="Uploaded plant photo" hidden><p class="muted-note">The image is previewed locally and is not analyzed by AI.</p></div><form id="plantForm"><label>What do you notice?<select id="plantSymptom" required><option value="">Select a symptom</option><option value="yellow">Yellow leaves</option><option value="dry">Dry, brown leaf edges</option><option value="spots">Spots on leaves</option><option value="droop">Drooping or wilting</option><option value="healthy">No obvious symptoms</option></select></label><div class="demo-actions"><button type="submit" class="demo-button">Get care suggestions</button></div></form><div class="result-panel" id="plantResult"><p>Choose a visible symptom to see general plant-care suggestions.</p></div>';
 let imageURL=null;cleanup=()=>{if(imageURL)URL.revokeObjectURL(imageURL)};
 $("plantFile").onchange=e=>{if(imageURL){URL.revokeObjectURL(imageURL);imageURL=null}const file=e.target.files[0];if(!file){$("plantPreview").hidden=true;return}if(!file.type.startsWith("image/")){toast("Select an image file.");$("plantPreview").hidden=true;return}imageURL=URL.createObjectURL(file);$("plantPreview").src=imageURL;$("plantPreview").hidden=false};
 const tips={yellow:["Check drainage and watering","Yellow leaves can have several causes, including too much water or inadequate light. Check soil moisture and ensure the pot drains."],dry:["Review water and light","Brown edges may be related to dry soil, low humidity or strong sunlight. Check watering consistency and avoid sudden exposure changes."],spots:["Inspect the leaves closely","Spots may have multiple causes. Inspect both sides of the leaves, isolate if pests are suspected, and consult a plant expert for identification."],droop:["Check moisture and roots","Wilting may occur when soil is very dry or too wet. Check soil moisture before watering and ensure the pot drains."],healthy:["Continue good plant care","Maintain suitable light, regular moisture checks and appropriate drainage. Monitor for changes over time."]};
 $("plantForm").onsubmit=e=>{e.preventDefault();const t=tips[$("plantSymptom").value];if(t)$("plantResult").innerHTML=`<h3>${t[0]}</h3><p>${t[1]}</p><p class="muted-note">General guidance only; not a confirmed disease diagnosis.</p>`};
}

function caesar(text,shift){return text.replace(/[a-z]/gi,c=>{const base=c>="a"?97:65;return String.fromCharCode(base+((c.charCodeAt(0)-base+shift)%26+26)%26)})}
function cipherDemo(){
 $("demoBody").innerHTML='<h3>Text encryption and decryption</h3><form id="cipherForm"><label>Enter text<textarea id="cipherInput" placeholder="Type any word or sentence..." required></textarea></label><div class="form-grid"><label>Mode<select id="cipherMode"><option value="encrypt">Encrypt</option><option value="decrypt">Decrypt</option></select></label><label>Shift key (1–25)<input id="shiftKey" type="number" min="1" max="25" value="3" required></label></div><div class="demo-actions"><button class="demo-button" type="submit">Transform text</button><button id="reverseCipher" type="button" class="demo-button secondary">Use output as input</button></div></form><div class="result-panel"><p>Output</p><strong id="cipherOutput" style="white-space:pre-wrap">—</strong><div class="demo-actions"><button id="copyCipher" class="demo-button secondary" type="button">Copy output</button></div></div><p class="muted-note">Caesar cipher transforms English letters and preserves spacing and punctuation. It is an educational example only.</p>';
 let output="";
 $("cipherForm").onsubmit=e=>{e.preventDefault();const shift=Number($("shiftKey").value)*($("cipherMode").value==="encrypt"?1:-1);output=caesar($("cipherInput").value,shift);$("cipherOutput").textContent=output};
 $("reverseCipher").onclick=()=>{if(!output){toast("Transform text first.");return}$("cipherInput").value=output;$("cipherMode").value=$("cipherMode").value==="encrypt"?"decrypt":"encrypt"};
 $("copyCipher").onclick=async()=>{if(!output)return;try{await navigator.clipboard.writeText(output);toast("Output copied.")}catch{const selection=window.getSelection();const range=document.createRange();range.selectNodeContents($("cipherOutput"));selection.removeAllRanges();selection.addRange(range);toast("Output selected. Press Ctrl+C to copy.")}};
}

function examDemo(){
 let questions=[{text:"What does HTML stand for?",options:["Hyper Text Markup Language","High Tech Modern Language","Home Tool Markup Language"],correct:0},{text:"Which language is used to style web pages?",options:["Python","CSS","SQL"],correct:1},{text:"What is an example of cloud computing?",options:["Using a local calculator","Writing on paper","Hosting a website on an online platform"],correct:2}],results=[],mode="student";
 $("demoBody").innerHTML='<div class="tabs"><button id="studentTab" class="tab-btn active" type="button">Student mode</button><button id="teacherTab" class="tab-btn" type="button">Teacher mode</button></div><div id="examView"></div>';
 function setMode(m){mode=m;$("studentTab").classList.toggle("active",m==="student");$("teacherTab").classList.toggle("active",m==="teacher");draw()}
 $("studentTab").onclick=()=>setMode("student");$("teacherTab").onclick=()=>setMode("teacher");
 function draw(){
  if(mode==="student"){
   $("examView").innerHTML=`<h3>Web Development Fundamentals</h3><p>${questions.length} questions · Select one answer for every question.</p><form id="examForm">${questions.map((q,i)=>`<div class="question-card"><p>${i+1}. ${esc(q.text)}</p>${q.options.map((a,j)=>`<label class="vote-option"><input type="radio" name="q${i}" value="${j}" required>${esc(a)}</label>`).join("")}</div>`).join("")}<button class="demo-button" type="submit">Submit exam</button></form><div id="examScore"></div>`;
   $("examForm").onsubmit=e=>{e.preventDefault();const data=new FormData(e.target);let score=questions.reduce((s,q,i)=>s+(Number(data.get("q"+i))===q.correct?1:0),0);let pct=Math.round(score/questions.length*100);results.push({score,total:questions.length,pct});$("examScore").innerHTML=`<div class="result-panel"><h3>Exam result</h3><span class="score">${score}/${questions.length} · ${pct}%</span><p>${pct>=50?"Passed":"Keep practicing"}</p><div class="demo-actions"><button type="button" class="demo-button secondary" id="retakeExam">Retake exam</button></div></div>`;$("examForm").querySelectorAll("input,button").forEach(x=>x.disabled=true);$("retakeExam").onclick=draw;toast("Exam submitted. Result calculated.")};
  }else{
   $("examView").innerHTML=`<h3>Teacher dashboard</h3><p>${questions.length} published demo questions · ${results.length} submissions</p><h4>Current questions</h4>${questions.map((q,i)=>`<div class="exam-row">${i+1}. ${esc(q.text)}<p>Correct answer: ${esc(q.options[q.correct])}</p></div>`).join("")}<h4>Add question</h4><form id="questionForm"><label>Question<input name="q" required maxlength="150"></label><div class="form-grid" style="margin-top:10px"><label>Option A<input name="a" required maxlength="100"></label><label>Option B<input name="b" required maxlength="100"></label><label>Option C<input name="c" required maxlength="100"></label><label>Correct option<select name="correct"><option value="0">A</option><option value="1">B</option><option value="2">C</option></select></label></div><div class="demo-actions"><button type="submit" class="demo-button">Publish question</button></div></form><div class="result-panel"><h3>Student results</h3>${results.length?results.map((r,i)=>`<p>Attempt ${i+1}: ${r.score}/${r.total} (${r.pct}%)</p>`).join(""):"<p>No attempts yet. Submit a student exam to see results here.</p>"}</div>`;
   $("questionForm").onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);const text=String(d.get("q")).trim(),options=["a","b","c"].map(x=>String(d.get(x)).trim());if(!text||options.some(x=>!x)){toast("Enter all question and option text.");return}questions.push({text,options,correct:Number(d.get("correct"))});draw();toast("New exam question published.")};
  }
 }
 draw();
}
