/* Aakash portal: main functionality (careers, voice, quiz, read aloud, theme, requests, dashboard). */

var MAIL="aakashyadav96652@gmail.com";
var STAGES={
"After Class 10":["Choose a stream: Science, Commerce or Arts. Pick by interest, not by pressure.","Want to earn sooner? Join a government ITI or a 3-year polytechnic diploma.","Apply early for post-matric scholarships on scholarships.gov.in."],
"After Class 12":["Science: NEET (medical) or JEE (engineering), plus B.Sc, BCA and Agriculture.","Commerce: B.Com, CA/CS foundation, bank and SSC exams.","Arts: BA with CTET/UPSC base, Law (CLAT), Design, Journalism.","Join the Army or a government job through Class 12 recruitment."],
"In college":["Learn one job skill each semester: Excel, coding, English speaking.","Take free courses on SWAYAM, NPTEL or Skill India Digital.","Start preparing for SSC, bank, state or campus exams in your 2nd year."],
"Passed out / working":["Upgrade with short free courses and a certificate.","Apply for apprenticeships and government skill programs.","Study through open university or distance courses while working."]};
var C=[
{c:"Health",t:"Doctor & Healthcare",k:"doctor medical mbbs nurse nursing health pharmacy bds lab",d:"Treat patients or work as nurse, pharmacist or lab technician.",s:["Study Science (PCB) in Class 11–12","Prepare for NEET-UG (MBBS, BDS, AYUSH)","Alternatives: B.Sc Nursing, D.Pharm, DMLT"],f:"Government medical colleges have low fees. Reserved seats and state quotas apply."},
{c:"Technology",t:"Engineer",k:"engineer engineering jee btech diploma polytechnic mechanical civil electrical",d:"Design and build machines, roads, buildings and power systems.",s:["Study Science (PCM) in Class 11–12","Prepare for JEE Main or state CET","Alternative: Diploma after Class 10, then B.Tech in 2nd year"],f:"NITs and government colleges are affordable, with fee waivers for low-income families."},
{c:"Technology",t:"Software & IT",k:"computer coding programmer software it developer data app website bca",d:"Build apps, websites and data tools. You can begin free online.",s:["Learn basics on NPTEL, SWAYAM or YouTube","Choose BCA, B.Sc CS or B.Tech after Class 12","Build small projects and share them on GitHub"],f:"Free courses on Skill India Digital and NPTEL. Many companies hire on skills."},
{c:"Government",t:"Teacher & Professor",k:"teacher teaching professor education bed ctet tet school lecturer",d:"Shape the next generation in schools and colleges.",s:["Complete graduation in any stream","Do B.Ed (or D.El.Ed for primary)","Clear CTET or state TET and apply for government posts"],f:"B.Ed in government colleges is affordable. Scholarships exist for reserved categories."},
{c:"Government",t:"Government Jobs",k:"government sarkari ias ips upsc ssc bank railway clerk civil services police",d:"Stable jobs in administration, banks, railways and police.",s:["Finish graduation (some posts accept Class 10 or 12)","Follow SSC, IBPS, RRB and UPSC notices","Solve previous year papers every week"],f:"Many states run free coaching for SC, ST, OBC and minority students. Ask your district office."},
{c:"Government",t:"Army, Navy & Air Force",k:"army navy air force defence defense nda agniveer soldier military",d:"Serve the country with paid training and benefits.",s:["Class 12 for NDA and Agniveer; graduation for CDS","Build fitness: running and endurance","Watch official recruitment dates"],f:"Training is paid for by the government from day one."},
{c:"Business",t:"Commerce & Finance",k:"commerce accountant ca bcom banking finance business account tax cs",d:"Work in accounts, banking, tax and business.",s:["Choose Commerce in Class 11–12","Do B.Com, then CA, CS or CMA, or prepare for bank exams","Learn Tally and Excel for a first job"],f:"CA and CS can be studied while working. Many free resources exist online."},
{c:"Skills",t:"Skilled Trades (ITI)",k:"iti electrician plumber welder mechanic technician trade skill diploma fitter",d:"Learn a hands-on trade and start earning in 1–2 years.",s:["Join a government ITI after Class 8 or 10","Choose electrician, fitter, welder, COPA or mechanic","Apply for apprenticeships near you"],f:"ITI fees are very low. Apprentices receive a monthly stipend."},
{c:"Skills",t:"Farming & Agriculture",k:"agriculture farming farmer agri krishi dairy bsc horticulture",d:"Modern farming, food processing and agri-business.",s:["Study Science or Agriculture in Class 11–12","Apply for B.Sc Agriculture through ICAR or state exams","Join free Krishi Vigyan Kendra training"],f:"KVK short courses are free. State agri universities offer scholarships."},
{c:"Creative",t:"Design, Media & Arts",k:"design art artist media journalism film music animation fashion creative writing",d:"Turn creativity into work: design, journalism, film, content.",s:["Choose any stream and build a portfolio","Look at NID, NIFT, mass communication or fine arts","Share your work online for free"],f:"Free tools like Canva and Blender let you start without spending money."},
{c:"Creative",t:"Law & Social Work",k:"law lawyer advocate judge clat llb social worker ngo",d:"Help people get justice and support in their communities.",s:["Choose any stream in Class 11–12","CLAT for 5-year law, or LLB after graduation","Social work: BSW or MSW"],f:"National Law Universities and states offer scholarships."}
];
var $=function(i){return document.getElementById(i)},q=$("q"),st=$("status"),cat="All";
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* Stages */
$("road").innerHTML=Object.keys(STAGES).map(function(k,i){return '<button type="button" aria-pressed="'+(i===0)+'" data-k="'+k+'">'+k+'</button>'}).join("");
function stage(k){$("stage").innerHTML="<ul>"+STAGES[k].map(function(x){return"<li>"+x+"</li>"}).join("")+"</ul>";[].forEach.call($("road").children,function(b){b.setAttribute("aria-pressed",b.dataset.k===k)})}
$("road").onclick=function(e){if(e.target.dataset.k)stage(e.target.dataset.k)};stage("After Class 10");

/* Careers */
var cats=["All"].concat(C.map(function(c){return c.c}).filter(function(v,i,a){return a.indexOf(v)===i}));
$("cats").innerHTML=cats.map(function(c){return '<button class="cat" type="button" aria-pressed="'+(c==="All")+'" data-c="'+c+'">'+c+'</button>'}).join("");
$("cats").onclick=function(e){if(e.target.dataset.c){cat=e.target.dataset.c;[].forEach.call($("cats").children,function(b){b.setAttribute("aria-pressed",b.dataset.c===cat)});render()}};
function render(){
 var w=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
 var r=C.filter(function(c){var h=(c.t+" "+c.k+" "+c.d).toLowerCase();return(cat==="All"||c.c===cat)&&(!w.length||w.some(function(x){return h.indexOf(x)>-1}))});
 $("list").innerHTML=r.length?r.map(function(c){return '<details class="item"><summary><span>'+c.t+'<br><small>'+c.d+'</small></span><span aria-hidden="true">+</span></summary><div class="in"><strong>Steps</strong><ol>'+c.s.map(function(x){return"<li>"+x+"</li>"}).join("")+'</ol><div class="pay"><strong>Money and fee help.</strong> '+c.f+'</div><button class="btn alt sm" data-t="'+esc(c.t)+'">Ask about this</button> <button class="btn alt sm" data-l="'+C.indexOf(c)+'">🔊 Listen</button></div></details>'}).join(""):'<div class="empty">No match for “'+esc(q.value)+'”. Try teacher, computer or army, or <a href="#ask">ask us directly</a>.</div>';
 st.textContent=q.value.trim()?r.length+" career"+(r.length===1?"":"s")+" found":"";
 if(q.value.trim()&&r.length===1){var d=$("list").firstChild;if(d.tagName==="DETAILS")d.open=true}
}
$("list").addEventListener("click",function(e){var t=e.target.dataset.t;if(!t)return;$("msg").value="I want to know more about: "+t+". ";location.hash="ask";$("msg").focus()});
q.addEventListener("input",render);

/* Voice */
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,rec=null;
function listen(btn,target,done){
 if(!SR){st.textContent="Voice is not supported in this browser. Use Chrome or Edge, or type instead.";return}
 if(rec){rec.stop();return}
 rec=new SR();rec.lang=$("lang").value;rec.interimResults=true;
 btn.classList.add("on");st.textContent="Listening… speak now.";
 rec.onresult=function(e){var t="";for(var i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;var b=target.dataset.base;target.value=(b?b+" ":"")+t;done()};
 rec.onerror=function(e){st.textContent=e.error==="not-allowed"?"Microphone is blocked. Allow access and try again.":e.error==="no-speech"?"We heard nothing. Tap the mic and try again.":"Voice error: "+e.error};
 rec.onend=function(){btn.classList.remove("on");rec=null;if(st.textContent==="Listening… speak now.")st.textContent=""};
 try{rec.start()}catch(x){rec=null;btn.classList.remove("on")}
}
$("mic").onclick=function(){q.dataset.base="";listen($("mic"),q,function(){cat="All";render();location.hash="careers"})};
$("vmsg").onclick=function(){$("msg").dataset.base=$("msg").value.trim();listen($("vmsg"),$("msg"),function(){})};

/* Text size */
$("fs").onclick=function(){var b=document.documentElement.classList.toggle("big");this.textContent=b?"A\u2212":"A+"};
/* Read aloud */
document.addEventListener("click",function(e){var b=e.target.closest("[data-l]");if(!b)return;
 var s=window.speechSynthesis;if(!s){st.textContent="Reading aloud is not supported in this browser.";return}
 if(s.speaking){s.cancel();return}
 var c=C[b.dataset.l],u=new SpeechSynthesisUtterance(c.t+". "+c.d+" Steps. "+c.s.join(". ")+". "+c.f);u.lang=$("lang").value;u.rate=.9;s.speak(u)});
/* Career finder */
var QZ=[
{q:"What do you enjoy most?",o:[["Helping and teaching people",{Health:2,Government:2}],["Fixing or building things",{Technology:2,Skills:2}],["Numbers, money and business",{Business:3}],["Drawing, stories and ideas",{Creative:3}]]},
{q:"Which school subject do you like?",o:[["Science and biology",{Health:2,Technology:1}],["Maths and computers",{Technology:3}],["Social studies and languages",{Government:2,Creative:1}],["Practical work or farming",{Skills:3}]]},
{q:"When do you want to start earning?",o:[["As soon as possible (1\u20132 years)",{Skills:3,Government:1}],["After graduation (3\u20134 years)",{Technology:1,Business:1,Government:1,Creative:1}],["I can study for many years",{Health:3,Technology:1}]]},
{q:"What matters most to you?",o:[["A stable government job",{Government:3}],["A good salary",{Technology:2,Business:2,Health:1}],["Serving society",{Health:2,Government:2,Creative:1}],["Being my own boss",{Skills:2,Business:2,Creative:1}]]}];
var qi=0,sc={};
function quiz(){
 var z=$("qz");
 if(qi>=QZ.length){
  var r=C.map(function(c,i){return{c:c,s:sc[c.c]||0,i:i}}).sort(function(a,b){return b.s-a.s||a.i-b.i}).slice(0,3);
  z.innerHTML="<h3>Careers that may suit you</h3><div class='res'>"+r.map(function(x){return"<div><strong>"+x.c.t+"</strong><br>"+x.c.d+"<br><button class='btn sm' style='margin-top:8px' type='button' data-go='"+x.c.k.split(" ")[0]+"'>See steps</button></div>"}).join("")+"</div><button class='btn alt sm' type='button' data-re='1'>Start again</button>";return}
 z.innerHTML="<small>Question "+(qi+1)+" of "+QZ.length+"</small><h3>"+QZ[qi].q+"</h3>"+QZ[qi].o.map(function(o,i){return"<button class='qopt' type='button' data-o='"+i+"'>"+o[0]+"</button>"}).join("");
}
$("qz").addEventListener("click",function(e){var d=e.target.dataset;
 if(d.o!==undefined){var w=QZ[qi].o[d.o][1];for(var k in w)sc[k]=(sc[k]||0)+w[k];qi++;quiz()}
 else if(d.go){q.value=d.go;cat="All";[].forEach.call($("cats").children,function(b){b.setAttribute("aria-pressed",b.dataset.c==="All")});render();location.hash="careers"}
 else if(d.re){qi=0;sc={};quiz()}});
quiz();
/* Dark / light toggle */
var th=$("th");
function theme(t){document.documentElement.setAttribute("data-theme",t);th.textContent=t==="dark"?"\u2600\uFE0F":"\uD83C\uDF19";th.setAttribute("aria-label",t==="dark"?"Switch to light mode":"Switch to dark mode");try{localStorage.setItem("aakash_theme",t)}catch(e){}}
var t0=null;try{t0=localStorage.getItem("aakash_theme")}catch(e){}
theme(t0||(window.matchMedia&&matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"));
th.onclick=function(){theme(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark")};

/* ---------- Requests, login state and admin dashboard ---------- */
var user=null;
function mail(r){var b="Name: "+r.n+"\nClass/course: "+r.c+"\nPlace: "+(r.p||"-")+"\nSaved: "+r.d+"\n\nQuestion:\n"+r.m;location.href="mailto:"+MAIL+"?subject="+encodeURIComponent("Career guidance request from "+r.n)+"&body="+encodeURIComponent(b)}
function myRows(){return user?Store.forUser(user.email):[]}
function saved(){
 var rows=myRows();
 $("saved").innerHTML=rows.length?rows.map(function(r){return'<div class="req"><strong>'+esc(r.n)+'</strong> <small>'+esc(r.c)+' · '+esc(r.d)+'</small><p>'+esc(r.m)+'</p><div><button class="btn sm" data-m="'+r.id+'">Email this</button><button class="btn alt sm" data-x="'+r.id+'">Delete</button></div></div>'}).join(""):'<div class="empty">'+(user?"Nothing saved yet. Fill in the form and tap Submit request.":"Login to see your saved requests.")+'</div>';
}
function counts(rows){var c={};rows.forEach(function(r){c[r.c]=(c[r.c]||0)+1});return c}
function dash(){
 if($("dash").hidden)return;
 var rows=Store.all(),c=counts(rows),ks=Object.keys(c),mx=Math.max.apply(null,ks.map(function(k){return c[k]}).concat(1));
 $("total").textContent=rows.length+" response"+(rows.length===1?"":"s")+" by class";
 $("chart").innerHTML=ks.length?ks.map(function(k){return'<div class="bar"><span>'+esc(k)+'</span><i style="width:'+Math.round(c[k]/mx*100)+'%"></i><b>'+c[k]+'</b></div>'}).join(""):'<div class="empty">No responses yet.</div>';
 $("tbody").innerHTML=rows.map(function(r){return"<tr><td data-l='Time'>"+esc(r.d)+"</td><td data-l='Name'>"+esc(r.n)+"</td><td data-l='Class'>"+esc(r.c)+"</td><td data-l='Place'>"+esc(r.p||"-")+"</td><td data-l='Question'>"+esc(r.m)+"</td></tr>"}).join("");
}
function refresh(){
 var admin=!!(user&&user.role==="admin");
 $("who").textContent=user?(admin?"Admin: ":"Student: ")+user.name:"Not signed in";
 $("lg").textContent=user?"Logout":"Login / Register";
 $("dash").hidden=!admin;
 $("authnote").textContent=user?(admin?"Signed in as admin. All requests appear in the dashboard below.":"Signed in. Your requests are saved on this device and the admin can see them."):"Please login or register to submit a request.";
 if(user&&!$("name").value)$("name").value=user.name;
 saved();dash();
}
$("f").addEventListener("submit",function(e){
 e.preventDefault();
 if(!user){openAuth("login");$("fstat").textContent="Please login first.";return}
 if(!$("f").reportValidity())return;
 var r=Store.add({uid:user.email,n:$("name").value.trim(),c:$("cls").value,p:$("state").value.trim(),m:$("msg").value.trim(),d:new Date().toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"})});
 if(!r){$("fstat").textContent="Could not save. Browser storage may be blocked.";return}
 $("f").reset();$("msg").dataset.base="";refresh();
 $("fstat").textContent="Saved. Your email app is opening. Press Send to notify the admin.";
 mail(r);
});
$("saved").addEventListener("click",function(e){
 var m=e.target.dataset.m,x=e.target.dataset.x;
 if(m)mail(Store.all().filter(function(r){return r.id===m})[0]);
 if(x){Store.remove(x);refresh()}
});
$("mycsv").onclick=function(){if(!user){openAuth("login");return}Store.download("my-requests.csv",Store.toCSV(myRows()),$("fstat"))};
$("csv").onclick=function(){Store.download("all-requests.csv",Store.toCSV(Store.all()),$("dst"))};
$("rep").onclick=function(){
 var rows=Store.all(),c=counts(rows),t="Aakash career guidance report\nTotal responses: "+rows.length+"\n\nBy class:\n"+Object.keys(c).map(function(k){return k+" | "+Array(c[k]+1).join("#")+" "+c[k]}).join("\n")+"\n\nLatest requests:\n"+rows.slice(0,10).map(function(r){return"- "+r.n+" ("+r.c+"): "+r.m}).join("\n");
 location.href="mailto:"+MAIL+"?subject="+encodeURIComponent("Career guidance report")+"&body="+encodeURIComponent(t);
};

/* ---------- Login dialog (uses Auth from auth.js) ---------- */
var ad=$("authd"),amode="login";
function openAuth(m){
 amode=m;$("aerr").textContent="";
 $("atitle").textContent=m==="login"?"Login":"Create account";
 $("nwrap").hidden=m==="login";$("aname").required=m==="register";
 $("apass").autocomplete=m==="login"?"current-password":"new-password";
 $("asw").textContent=m==="login"?"Create a new account":"I already have an account";
 ad.showModal();
}
$("lg").onclick=function(){if(user){Auth.logout();user=null;refresh()}else openAuth("login")};
$("asw").onclick=function(){openAuth(amode==="login"?"register":"login")};
$("acancel").onclick=function(){ad.close()};
$("af").addEventListener("submit",async function(e){
 e.preventDefault();
 var res=amode==="login"?await Auth.login($("aemail").value,$("apass").value):await Auth.register($("aname").value,$("aemail").value,$("apass").value);
 if(res.error){$("aerr").textContent=res.error;return}
 user=res.user;ad.close();$("af").reset();refresh();
});
window.addEventListener("storage",function(){user=Auth.current();refresh()});
user=Auth.current();
render();refresh();
