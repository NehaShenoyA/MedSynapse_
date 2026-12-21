// LOGIN
function login(){
 if(user.value=="admin" && pass.value=="admin")
  window.location="dashboard.html";
 else alert("Wrong login");
}

// TOGGLE LIGHT/DARK
function toggleDark(){
 document.body.classList.toggle("light");
}

// SAVE PATIENT
function savePatient(){
 let p={
  name:pname.value,
  age:page.value,
  gender:pgender.value,
  bp:pbp.value,
  sugar:psugar.value,
  oxygen:poxygen.value
 };
 let d=JSON.parse(localStorage.getItem("patients"))||[];
 d.push(p);
 localStorage.setItem("patients",JSON.stringify(d));
 alert("Patient Saved");
}

// LOAD HISTORY
function loadHistory(){
 let d=JSON.parse(localStorage.getItem("patients"))||[];
 let t=document.getElementById("historyTable");
 d.forEach(p=>{
  t.innerHTML+=`<tr><td>${p.name}</td><td>${p.age}</td><td>${p.gender}</td><td>${p.bp}</td><td>${p.sugar}</td><td>${p.oxygen}</td></tr>`;
 });
}

// SEARCH
function searchPatient(){
 let v=search.value.toLowerCase();
 document.querySelectorAll("#historyTable tr").forEach((r,i)=>{
  if(i==0)return;
  r.style.display=r.innerText.toLowerCase().includes(v)?"":"none";
 });
}

// DELETE ALL
function clearData(){
 localStorage.clear();
 location.reload();
}

// EXPORT CSV
function exportCSV(){
 let d=JSON.parse(localStorage.getItem("patients"))||[];
 let csv="Name,Age,Gender,BP,Sugar,Oxygen\n";
 d.forEach(p=>csv+=`${p.name},${p.age},${p.gender},${p.bp},${p.sugar},${p.oxygen}\n`);
 let a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([csv]));
 a.download="patients.csv";
 a.click();
}

// AI HEALTH RISK
function healthRisk(p){
 if(p.sugar>140 || p.oxygen<92) return "HIGH";
 if(p.sugar>110) return "MEDIUM";
 return "LOW";
}

// DASHBOARD LIVE OUTPUT
function loadLatestPatient(){
 let d=JSON.parse(localStorage.getItem("patients"))||[];
 if(d.length==0) return;
 let p=d[d.length-1];
 let risk=healthRisk(p);

 patientCards.innerHTML=`
 <div class='card'>Name<br><b>${p.name}</b></div>
 <div class='card'>Age<br><b>${p.age}</b></div>
 <div class='card'>BP<br><b>${p.bp}</b></div>
 <div class='card'>Sugar<br><b>${p.sugar}</b></div>
 <div class='card'>Oxygen<br><b>${p.oxygen}%</b></div>
 <div class='card'>AI Risk<br><b>${risk}</b></div>
 `;
}

// SAVE MOOD
function saveMood(){
 let m={mood:mood.value,stress:stress.value,note:note.value};
 let d=JSON.parse(localStorage.getItem("moods"))||[];
 d.push(m);
 localStorage.setItem("moods",JSON.stringify(d));
 alert("Mood Saved");
}
// SAVE ACCOUNT INFO
function saveAccount(){
 let acc={
  name:accName.value,
  email:accEmail.value
 };
 localStorage.setItem("account",JSON.stringify(acc));
 alert("Account Saved");
}

// LOAD ACCOUNT INFO
function loadSettings(){
 let acc=JSON.parse(localStorage.getItem("account"))||{};
 if(acc.name) accName.value=acc.name;
 if(acc.email) accEmail.value=acc.email;

 let prefs=JSON.parse(localStorage.getItem("prefs"))||{};
 if(prefs.notif) notif.checked=true;
 if(prefs.autoSave) autoSave.checked=true;

 let theme=localStorage.getItem("theme");
 if(theme=="light") document.body.classList.add("light");
}

// THEME SWITCHER
function setTheme(t){
 if(t=="light"){
  document.body.classList.add("light");
  localStorage.setItem("theme","light");
 }else{
  document.body.classList.remove("light");
  localStorage.setItem("theme","dark");
 }
}

// SAVE PREFERENCES
function savePrefs(){
 let prefs={
  notif:notif.checked,
  autoSave:autoSave.checked
 };
 localStorage.setItem("prefs",JSON.stringify(prefs));
 alert("Preferences Saved");
}
