const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.join(__dirname,'..','dist'),money=n=>'KES '+n.toLocaleString('en-KE');
for(const person of ['isaac','joyce']){
 const s=fs.readFileSync(path.join(root,'shop.js'),'utf8');
 const products=vm.runInNewContext(s.slice(s.indexOf('const products='),s.indexOf('const q='))+'products');
 const part=s.slice(s.indexOf("q('#cart-enquiry').addEventListener"),s.indexOf("q('#cart-name').addEventListener"));
 const els={};for(const id of ['cart-enquiry','cart-name','cart-recipient','cart-date','cart-notes','cart-wa-fallback','cart-lines'])els['#'+id]={value:'',hidden:true};
 Object.assign(els['#cart-name'],{value:'Test Guest'});els['#cart-recipient'].value=person;els['#cart-date'].value='2026-12-20';els['#cart-notes'].value='Lunch & dietary requests';let valid=true;els['#cart-lines'].querySelectorAll=()=>[{reportValidity:()=>valid}];let callback,url;
 els['#cart-enquiry'].addEventListener=(t,h)=>callback=h;
 const cart=[{id:'chicken',variant:1,quantity:2},{id:'buffet',variant:0,quantity:20}];
 vm.runInNewContext(part,{q:k=>els[k],products,cart,total:()=>23200,money,window:{open:u=>url=u},encodeURIComponent});callback({preventDefault(){}});
 assert.equal(new URL(url).pathname,person==='isaac'?'/254722693407':'/254722165863');const msg=new URL(url).searchParams.get('text');assert(msg.includes('KES 23,200'));assert(msg.includes('20 guests'));assert(msg.includes('not a confirmed order'));
 valid=false;url=undefined;callback({preventDefault(){}});assert.equal(url,undefined,'Invalid visible cart quantity must block handoff');
}
for(const person of ['isaac','joyce']){
 const s=fs.readFileSync(path.join(root,'catering.js'),'utf8');const part=s.slice(s.indexOf("form.addEventListener('submit'"),s.indexOf(";['event-name'"));let callback,url;
 const values={'event-name':'Test Guest','event-location':'Sample venue','event-package':'1550','event-guests':'40','event-recipient':person,'event-date':'2026-12-20','event-time':'13:30','event-type':'Corporate or team event','event-style':'Buffet service','event-needs':'Vegetarian requests'};const els={};for(const [id,value]of Object.entries(values))els['#'+id]={value,selectedOptions:[{textContent:'Extended buffet'}]};els['#event-wa']={};
 vm.runInNewContext(part,{q:k=>els[k],money,form:{addEventListener:(t,h)=>callback=h,reportValidity:()=>true},window:{open:u=>url=u},encodeURIComponent});callback({preventDefault(){}});
 assert.equal(new URL(url).pathname,person==='isaac'?'/254722693407':'/254722165863');const msg=new URL(url).searchParams.get('text');for(const expected of ['KES 62,000','Sample venue','13:30','not confirmed resort rates'])assert(msg.includes(expected));
}
const {buildVisitEnquiry,followingDay,services}=require(path.join(root,'visit.js'));
const today='2026-12-03',base={name:'Test Guest',date:'2026-12-20',guests:'20',details:'Dietary requests & lunch'};
const samples={
 'Food & drinks':{meal:'Lunch',time:'13:30',diet:'Vegetarian'},
 Accommodation:{departure:'2026-12-22',rooms:'3',children:'2',meals:'Breakfast'},
 Camping:{departure:'2026-12-22',tent:'Bringing my own tent',tents:'3'},
 'Venue hire for events':{occasion:'Graduation',time:'14:30',duration:'Full day',setup:'Marquee and seats'},
 'Outside catering':{location:'Sample venue',occasion:'Private celebration',time:'12:30','service-style':'Buffet request'},
 'Team building':{group:'Workplace or corporate team',duration:'Full day',goals:'Teamwork',meals:'Lunch'},
 'Directions & arrival':{origin:'Nyahururu',time:'09:00'}
};
for(const person of ['isaac','joyce'])for(const service of Object.keys(services)){
 const brief=buildVisitEnquiry({...base,recipient:person,service,extras:samples[service]},today);
 const url=new URL(brief.href),message=url.searchParams.get('text');
 assert.equal(url.pathname,person==='isaac'?'/254722693407':'/254722165863');
 assert(message.includes('Dietary requests & lunch'));assert(message.includes(service));assert(message.includes('20 December 2026'));assert.equal(message,brief.message);
 for(const [id,value] of Object.entries(samples[service]))if(id!=='departure')assert(message.includes(value),`${service}: missing ${id}`);
}
assert.throws(()=>buildVisitEnquiry({...base,service:'Accommodation',extras:{departure:'2026-12-19'}},today),/Departure/);
assert.throws(()=>buildVisitEnquiry({...base,service:'Food & drinks',guests:'0'},today),/guests/);
assert.throws(()=>buildVisitEnquiry({...base,service:'Food & drinks',date:'2026-12-02'},today),/date/);
assert.throws(()=>buildVisitEnquiry({...base,service:'Food & drinks',extras:{meal:'Invalid option'}},today),/valid/);
assert.throws(()=>buildVisitEnquiry({...base,service:'Accommodation',extras:{rooms:'1.5'}},today),/rooms/);
assert(followingDay('2026-12-31')==='2027-01-01');
assert(buildVisitEnquiry({name:'Test Guest',service:'Directions & arrival',date:'',guests:''},today).message.includes('To be discussed'));
const source=fs.readFileSync(path.join(root,'visit.js'),'utf8');assert(!source.includes('window.open('),'Visit review must not automatically open WhatsApp');
console.log('PASS: all seven visit services for both recipients; date and guest validation; editable enquiry review without automatic navigation; cart and catering totals and encoded messages. No messages sent.');
