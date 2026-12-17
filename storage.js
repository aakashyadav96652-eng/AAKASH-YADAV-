/* Aakash portal: saving student requests.
   Everything that reads or writes requests goes through the Store object below.
   Today it uses the browser's localStorage. To use a real server later, replace the
   bodies of these functions (see README.md, "Going further"). */
var Store=(function(){
 var KEY="aakash_requests_v1";
 function all(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){return[]}}
 function save(a){try{localStorage.setItem(KEY,JSON.stringify(a));return true}catch(e){return false}}
 function csvCell(v){return'"'+String(v==null?"":v).replace(/"/g,'""')+'"'}
 return{
  all:all,
  forUser:function(uid){return all().filter(function(r){return r.uid===uid})},
  add:function(r){
   var a=all();
   r.id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
   r.ts=Date.now();
   a.unshift(r);
   return save(a)?r:null;
  },
  remove:function(id){save(all().filter(function(r){return r.id!==id}))},
  toCSV:function(rows){
   return"Time,Name,Email,Class,Place,Question\n"+rows.map(function(r){return[r.d,r.n,r.uid,r.c,r.p,r.m].map(csvCell).join(",")}).join("\n");
  },
  download:function(name,text,out){
   try{
    var b=new Blob(["\uFEFF"+text],{type:"text/csv;charset=utf-8"}),u=URL.createObjectURL(b),a=document.createElement("a");
    a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(u)},1500);
    if(out)out.textContent="CSV downloaded.";
   }catch(e){if(out)out.textContent="Download failed in this browser."}
  }
 };
})();
