/* extras.js — ছোট দুটো সুবিধা: (১) ইন্টারনেট না থাকলে ওপরে লাল বার, (২) ফোনে "ইন্সটল" বাটন */
(()=>{
 const nb=document.createElement("div");nb.id="netBar";document.body.appendChild(nb);let nt;
 const net=()=>{clearTimeout(nt);if(navigator.onLine===false){nb.className="on";nb.textContent="📡 No internet — ইন্টারনেট সংযোগ নেই"}else if(nb.classList.contains("on")&&!nb.classList.contains("back")){nb.className="on back";nb.textContent="✅ Back online";nt=setTimeout(()=>{nb.className=""},2000)}};
 addEventListener("offline",net);addEventListener("online",net);if(navigator.onLine===false)net();
 // ডাটা আপডেটে পেজ আবার আঁকা হলে "উঠে আসা" অ্যানিমেশন যেন বারবার না চলে (এটাই ঝলকানির কারণ ছিল)
 const ap=document.getElementById("app");let lastHead=null;
 new MutationObserver(()=>{const h=ap.querySelector(".card h2,.card h3");const k=h?h.textContent:"";ap.classList.toggle("still",k===lastHead&&k!=="");lastHead=k}).observe(ap,{childList:true});
 if("serviceWorker" in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
 let dp=null;const standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
 const b=document.createElement("button");b.id="installBtn";b.innerHTML="📲 অ্যাপ ইনস্টল করুন <span>✕</span>";document.body.appendChild(b);
 addEventListener("beforeinstallprompt",e=>{e.preventDefault();dp=e;let hid=false;try{hid=sessionStorage.getItem("hideInstall")}catch(x){}if(!standalone&&!hid)b.style.display="flex"});
 b.onclick=async e=>{if(e.target.tagName==="SPAN"){b.style.display="none";try{sessionStorage.setItem("hideInstall","1")}catch(x){}return}if(!dp)return;dp.prompt();try{await dp.userChoice}catch(x){}dp=null;b.style.display="none"};
 addEventListener("appinstalled",()=>{b.style.display="none"});
})();
