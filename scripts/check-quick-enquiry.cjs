// Exercise the actual quick-enquiry event listeners without opening WhatsApp.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const script=fs.readFileSync(path.resolve(__dirname,'../dist/quick-enquiry.js'),'utf8');
function element(attrs={}) {
 const listeners={};return Object.assign({value:'',hidden:false,attrs:{},addEventListener:(t,f)=>listeners[t]=f,fire:(t,e={})=>listeners[t]?.(e),setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k];if(k==='href')delete this.href},focus(){this.focused=true}},attrs);
}
function test(intro,fields) {
 const textarea=element(),send=element(),edit=element(),submit=element(),review=element({hidden:true,querySelector:s=>({'textarea':textarea,'a':send,'button':edit})[s]});
 const form=element({dataset:{intro,whatsapp:'254722693407'},querySelector:s=>submit,querySelectorAll:s=>fields,appendChild(){},reportValidity:()=>true});
 const document={createElement:()=>review,querySelectorAll:()=>[form]};
 vm.runInNewContext(script,{document,Date,encodeURIComponent});
 let prevented=false;
 form.fire('submit',{preventDefault(){prevented=true}});
 assert(prevented);assert.equal(review.hidden,false);assert(textarea.focused);assert.equal(submit.attrs['aria-expanded'],'true');
 const u=new URL(send.href);assert.equal(u.pathname,'/254722693407');assert(u.searchParams.get('text').includes(intro));
 for(const f of fields.filter(f=>f.type!=='checkbox'&&f.type!=='date'))assert(textarea.value.includes(f.value));
 textarea.value='Edited message & request';textarea.fire('input');assert.equal(new URL(send.href).searchParams.get('text'),'Edited message & request');
 textarea.value='';textarea.fire('input');assert.equal(send.href,undefined);assert.equal(send.attrs['aria-disabled'],'true');
 fields[0].fire('input');assert(review.hidden);assert.equal(send.href,undefined);
 form.fire('submit',{preventDefault(){}});edit.fire('click');assert(review.hidden);assert(submit.focused);
}
function field(name,value,type='text',checked=false){return element({name,value,type,checked,closest:()=>({childNodes:[{nodeType:3,textContent:name}]})});}
test('Accommodation',[field('Arrival','2027-01-10','date'),field('Nights','3','number'),field('Adults','2','number')]);
test('Wedding or ruracio',[field('Occasion','Ruracio'),field('Guests','100','number'),field('Extras','Catering','checkbox',true)]);
test('Group visit',[field('Group','Church'),field('People','45','number')]);
test('Event',[field('Occasion','Graduation'),field('Guests','90','number')]);
console.log('PASS: accommodation, wedding, group and event quick enquiries; local preview, editable WhatsApp link, clearing stale links and validation flow. No messages sent.');
