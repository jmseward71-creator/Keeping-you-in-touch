// What is free, what is for subscribers, and the sign-in page.
//
// THIS IS A DEMONSTRATION. The sign-in and payment are pretend and protect nothing:
// every guide is still in these files, and anyone can press the button to open them.
//
// For the real thing, a developer changes isMember() so it asks your membership service
// whether this person has paid, replaces the pretend sign-in and payment buttons, and moves
// the locked guides out of these files so they are sent only to people who have paid.
const isMember=()=>!!S.sub;

// FREE: starter guides. SAFE: safety guides that sit in other groups. Use the short names
// from js/guides.js. All "Staying safe" and AI safety guides are free as well.
const FREE=['bigger-text','wifi','send-text','call'],SAFE=['banking','fake-shop'];

const LK='<small class="lk"><svg viewBox="0 0 20 22" aria-hidden="true"><path d="M5 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="2" y="9" width="16" height="12" rx="3" fill="currentColor"/></svg>Subscribers</small>';
const freeG=g=>FREE.includes(g.id)||SAFE.includes(g.id)||g.cat=='Staying safe'||g.cat=='ai';
function locked(r,id){if(isMember())return false;if(r=='helper'){const m=/^(guide|practise)-?(.*)$/.exec(id||'');return m?locked(m[1],m[2]):false}
 if(r=='guide'){const g=G.find(g=>g.id==id);return !!g&&!freeG(g)}return r=='practise'&&!!P[id]}
const lockPage=(r,id)=>{const m=r=='helper'&&/^(guide|practise)-?(.*)$/.exec(id);if(m)[,r,id]=m;const g=r=='guide'&&G.find(g=>g.id==id),t=g?g.t:P[id][0];
 return `<h1 tabindex="-1">${t}</h1><div class="step"><h2>This is for subscribers</h2><p>${g?'A subscription opens every step-by-step guide.':'A subscription opens every practice screen.'} You also get two 30-minute sessions each month with a real person.</p></div><div class="row nav"><a class="btn main" href="#upgrade">See the plans</a><a class="btn" href="#signin">I already subscribe. Sign in</a></div><h2>Free for you now</h2><ul class="list">${FREE.map(i=>gLink(G.find(g=>g.id==i))).join('')}<li><a class="item" href="#scam">Is this a scam?</a></li><li><a class="item" href="#fix">Something went wrong</a></li><li><a class="item" href="#help">Website Contacts</a></li></ul>`};
const signinPage=()=>isMember()?`<h1 tabindex="-1">You are signed in</h1><p>Everything in the app is open to you.</p><div class="row nav"><a class="btn main" href="#home">Go to the home page</a><button data-act="pvfree">Sign out</button></div>`:`<h1 tabindex="-1">Sign in</h1><p>Use the email address you subscribed with.</p><label class="field" for="pvmail">Your email address</label><input class="wide" id="pvmail" value="margaret@example.com" readonly data-raw><p><b>This is only a preview, with a made-up email address.</b> Press the button to see what a subscriber sees.</p><div class="row nav"><button class="main" data-act="pvsub">Sign in</button><a class="btn" href="#upgrade">I don’t have a subscription</a></div>`;
