// Shared helpers and what the app remembers on this device.

const $=s=>document.querySelector(s),view=$('#view'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const DEV={i:'iPhone or iPad',a:'Android phone',c:'Computer'};
let S={size:1,dev:'i',done:[],last:null,lang:'en'},V={plan:'m',edit:false,more:false,f:0,cov:false,scr:null,step:0,p:0,q:'',ans:'',msg:'',game:0,right:0,pick:null,ticks:[]};
try{S={...S,...JSON.parse(localStorage.getItem('easytech-locked')||'{}')}}catch(e){}
const save=()=>{try{localStorage.setItem('easytech-locked',JSON.stringify(S))}catch(e){}};

// AI is available only where the page is given Claude (inside claude.ai). On an ordinary website it is off:
// Ask a question, What is this on my screen? and full translation then step aside. See README.md.
const HASAI=!!window.claude?.use;
