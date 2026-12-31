// Subscription prices and payment links. EDIT THIS FILE to open subscriptions.

// ---- Upgrade. Fill these in to open subscriptions: price in Australian dollars, and the https:// address of each secure checkout page.
// note: a short line under the price. CONTACT is shown on the plan page, the help page and every footer (footer: index.html). perks: what people get, each as ['Name','One plain sentence']. Card details are never typed into this app.
const PLAN={/* m monthly, y yearly, f family */m:{name:'Monthly',every:'per month',price:5,note:'For 6 months',link:''},y:{name:'Yearly',every:'per year',price:50,note:'',link:''},f:{name:'Family Plan',every:'per year',price:80,note:'You can add 2 additional emails so a relative or carer can follow along and support you',link:''},perks:[['One-to-one help','Two 30-minute sessions each month with a real person, by phone or video, at no extra cost. In English only.'],['New guides each month','Subscribers get them first.'],['Large-type guides to print','Sent to you by email.']]};const CONTACT={name:'Josie Seward',email:'jmseward71@gmail.com'};
const money=n=>'$'+(Number.isInteger(n)?n:n.toFixed(2));
