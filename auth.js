/* Aakash portal: login and registration.
   Passwords are never stored in plain text: each one is salted and hashed with PBKDF2 (Web Crypto).
   IMPORTANT: this runs in the browser and keeps accounts in localStorage on THIS device.
   It is a good demonstration of the idea, but it is not a replacement for a real server. See README.md. */
var Auth=(function(){
 var USERS="aakash_users_v1",SESSION="aakash_session_v1";
 var ADMIN_EMAIL="aakashyadav96652@gmail.com";   /* registering with this email creates the admin account */
 var MAX_TRIES=5,LOCK_MS=60000,fails={};
 function users(){try{return JSON.parse(localStorage.getItem(USERS)||"{}")}catch(e){return{}}}
 function putUsers(u){try{localStorage.setItem(USERS,JSON.stringify(u));return true}catch(e){return false}}
 function hex(buf){return Array.from(new Uint8Array(buf)).map(function(b){return b.toString(16).padStart(2,"0")}).join("")}
 function randomHex(n){var a=new Uint8Array(n);crypto.getRandomValues(a);return hex(a)}
 async function hash(pw,salt){
  var enc=new TextEncoder();
  var key=await crypto.subtle.importKey("raw",enc.encode(pw),"PBKDF2",false,["deriveBits"]);
  var bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt:enc.encode(salt),iterations:150000,hash:"SHA-256"},key,256);
  return hex(bits);
 }
 function pub(u){return{email:u.email,name:u.name,role:u.role}}
 function setSession(email){try{sessionStorage.setItem(SESSION,email)}catch(e){}}
 function ready(){return!!(window.crypto&&crypto.subtle)}
 return{
  async register(name,email,pw){
   if(!ready())return{error:"Secure login needs https or localhost."};
   name=String(name||"").trim();email=String(email||"").trim().toLowerCase();
   if(name.length<2)return{error:"Please enter your name."};
   if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return{error:"Enter a valid email address."};
   if(pw.length<8||!/[A-Za-z]/.test(pw)||!/[0-9]/.test(pw))return{error:"Password needs 8+ characters with letters and numbers."};
   var all=users();
   if(all[email])return{error:"This email is already registered. Please login."};
   var salt=randomHex(16);
   all[email]={email:email,name:name,salt:salt,hash:await hash(pw,salt),role:email===ADMIN_EMAIL?"admin":"student"};
   if(!putUsers(all))return{error:"Could not save the account. Browser storage may be blocked."};
   setSession(email);return{user:pub(all[email])};
  },
  async login(email,pw){
   if(!ready())return{error:"Secure login needs https or localhost."};
   email=String(email||"").trim().toLowerCase();
   var f=fails[email]||{n:0,until:0};
   if(Date.now()<f.until)return{error:"Too many attempts. Try again in a minute."};
   var u=users()[email];
   var ok=u&&(await hash(pw,u.salt))===u.hash;
   if(!ok){f.n++;if(f.n>=MAX_TRIES){f.n=0;f.until=Date.now()+LOCK_MS}fails[email]=f;return{error:"Wrong email or password."}}
   fails[email]={n:0,until:0};setSession(email);return{user:pub(u)};
  },
  logout:function(){try{sessionStorage.removeItem(SESSION)}catch(e){}},
  current:function(){try{var e=sessionStorage.getItem(SESSION),u=e&&users()[e];return u?pub(u):null}catch(x){return null}},
  isAdmin:function(){var u=this.current();return!!(u&&u.role==="admin")}
 };
})();
