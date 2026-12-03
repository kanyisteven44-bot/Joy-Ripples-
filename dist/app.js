const $ = s => document.querySelector(s);
const menu=$('.menu'),nav=$('nav'),motion=window.matchMedia('(prefers-reduced-motion: reduce)');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');nav.querySelectorAll('details').forEach(d=>d.open=false)}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu()});
window.addEventListener('resize',()=>{if(window.innerWidth>1100)closeMenu()});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(nav.classList.contains('open')){closeMenu();menu.focus()}else{const expanded=nav.querySelector('details[open]');if(expanded){expanded.open=false;expanded.querySelector('summary').focus()}}});
document.querySelectorAll('[data-service]').forEach(b=>b.addEventListener('click',()=>{if(!$('#plan')){window.location.href='contact.html?service='+encodeURIComponent(b.dataset.service)+'#plan';return}$('#service').value=b.dataset.service;$('#plan').scrollIntoView({behavior:motion.matches?'instant':'smooth'});$('#service').focus({preventScroll:true})}));
$('#year').textContent=new Date().getFullYear();
const enquiryStarters={
 'garden-day':['Food & drinks','I would like to arrange a garden day with refreshments or a meal. Please confirm available times and menu options.'],
 'overnight':['Accommodation','I would like to enquire about an overnight stay. Please confirm available rooms, room photos, inclusions and rates.'],
 'family-stay':['Accommodation','I am planning a family or group stay. Please advise on room arrangements, meals and any relevant accessibility options.'],
 'retreat-stay':['Accommodation','I am planning a retreat with overnight accommodation. Please confirm room arrangements, group meals and the available spaces.'],
 'camp-retreat':['Camping','I am planning a group camp or retreat. Please confirm the camping facilities, tent arrangements, meals and group requirements.'],
 'own-tent':['Camping','I would like to bring my own tent. Please confirm the camping area, facilities, access arrangements and applicable campsite rules.'],
 'camp-essentials':['Camping','Please advise on camping essentials, equipment arrangements, available facilities and any rules for cooking or fires.'],
 'corporate-team':['Team building','I am planning a workplace team day. Please advise on group activities, meal arrangements, facilitation and available space.'],
 'fellowship':['Team building','I am planning a church or community fellowship retreat. Please confirm group arrangements, space and catering options.'],
 'group-day':['Team building','I am planning an outdoor group activity with family or friends. Please confirm suitable arrangements, meals and available activities.'],
 'celebration':['Venue hire for events','I am planning a celebration. Please advise on venue availability, setup, catering, group arrangements and a quotation.'],
 'organisation':['Venue hire for events','I am planning an organisation or workplace gathering. Please advise on the venue, schedule, setup and group catering.'],
 'community-event':['Venue hire for events','I am planning a church or community gathering. Please confirm available space, arrangements and refreshments for the group.'],
 'refreshments':['Food & drinks','I would like to visit for breakfast or refreshments. Please confirm available food and serving times.'],
 'group-meal':['Food & drinks','I am planning a meal with a group. Please confirm the current menu, dietary options, serving arrangements and prices.'],
 'catering-occasion':['Outside catering','I would like to discuss outside catering for my occasion. Please confirm available menus, service arrangements and quotation requirements.'],
 'arrival':['Directions & arrival','I am planning a visit to Joy Ripples. Please advise on current gate access and arrival guidance.']
};
if($('#enquiry')){
const params=new URLSearchParams(location.search);const requested=params.get('service');if([...$('#service').options].some(o=>o.value===requested))$('#service').value=requested;
// Only known, user-selected starter templates can populate the editable details field.
const starterKey=params.get('interest');const starter=Object.hasOwn(enquiryStarters,starterKey)?enquiryStarters[starterKey]:null;if(starter&&starter[0]===$('#service').value&&!$('#details').value)$('#details').value=starter[1];
const hints={'Food & drinks':'Tell us about dietary needs or your preferred meal time.','Accommodation':'Share your planned arrival, departure and number of rooms.','Outside catering':'Include your event location, preferred menu and serving time.','Venue hire for events':'Tell us the occasion, preferred timing and setup you have in mind.','Team building':'Share your group goals, preferred timing and catering needs.','Camping':'Include your arrival and departure dates, tent arrangements, meals and equipment needs.','Directions & arrival':'Tell us where you are travelling from and ask about gate access or arrival guidance.'};
function updateHint(){$('#service-hint').textContent=hints[$('#service').value]||''}$('#service').addEventListener('change',updateHint);updateHint();
const today=new Date();$('#date').min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
const preferred=params.get('date');if(preferred&&/^\d{4}-\d{2}-\d{2}$/.test(preferred)&&preferred>=$('#date').min){$('#date').value=preferred;if(!$('#date').checkValidity())$('#date').value=''}const count=Number(params.get('guests'));if(Number.isInteger(count)&&count>=1&&count<=10000)$('#guests').value=String(count);
let draft='';
$('#enquiry').addEventListener('submit',e=>{
 e.preventDefault();
 const name=$('#name').value.trim();
 if(!name){$('#name').setCustomValidity('Please enter your name.');$('#name').reportValidity();return}
 const date=$('#date').value,guests=$('#guests').value;
 const recipient=$('#recipient').value==='joyce'?{name:'Joyce',phone:'254722165863'}:{name:'Isaac',phone:'254722693407'};
 draft=`Hello ${recipient.name}, I would like to enquire about Joy Ripples Resort.\n\nName: ${name}\nService: ${$('#service').value}\nPreferred date: ${date}\nGuests: ${guests}\n${$('#details').value.trim() ? 'Details: '+$('#details').value.trim()+'\n' : ''}\nPlease confirm availability and rates. Thank you.`;
 const result=$('#result');result.hidden=false;result.replaceChildren();
 const note=document.createElement('p');note.textContent='Your enquiry is ready. Review and send it in WhatsApp. Your booking is confirmed only after the resort responds.';
 const link=document.createElement('a');link.href='https://wa.me/'+recipient.phone+'?text='+encodeURIComponent(draft);link.target='_blank';link.rel='noopener noreferrer';link.className='underlink';link.textContent='Open WhatsApp again';
 result.append(note,link);$('#copy').hidden=false;
 window.open(link.href,'_blank','noopener,noreferrer');
});
$('#name').addEventListener('input',()=>$('#name').setCustomValidity(''));
function invalidateEnquiry(){$('#result').hidden=true;$('#copy').hidden=true;$('#copy').textContent='Copy enquiry details';draft=''}$('#enquiry').addEventListener('input',invalidateEnquiry);$('#enquiry').addEventListener('change',invalidateEnquiry);
$('#copy').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(draft);e.target.textContent='Enquiry copied'}catch{e.target.textContent='Copy unavailable — open WhatsApp above'}});
}
const dialog=$('#photo-dialog'),galleryItems=[...document.querySelectorAll('[data-image]')];let currentPhoto=0,photoTrigger;
function visiblePhotos(){return galleryItems.filter(item=>!item.hidden)}
function showPhoto(index){const list=visiblePhotos();currentPhoto=(index+list.length)%list.length;const item=list[currentPhoto];$('#dialog-image').src=item.dataset.image;$('#dialog-image').alt=item.querySelector('img').alt;$('#dialog-caption').textContent=item.dataset.caption;$('#photo-count').textContent=`${currentPhoto+1} / ${list.length}`}
if(dialog){
galleryItems.forEach(button=>button.addEventListener('click',()=>{photoTrigger=button;showPhoto(visiblePhotos().indexOf(button));dialog.showModal();document.body.style.overflow='hidden'}));
$('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{document.body.style.overflow='';photoTrigger?.focus({preventScroll:true})});
dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
$('#photo-prev').addEventListener('click',()=>showPhoto(currentPhoto-1));$('#photo-next').addEventListener('click',()=>showPhoto(currentPhoto+1));
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();showPhoto(currentPhoto+1)}if(e.key==='ArrowLeft'){e.preventDefault();showPhoto(currentPhoto-1)}});
}
function updateGalleryCount(){const count=$('#gallery-count');if(count){const n=visiblePhotos().length;count.textContent=`${n} ${n===1?'photograph':'photographs'} · Select a photo to view it full size`;}}
document.querySelectorAll('[data-filter]').forEach(filter=>filter.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{const active=b===filter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});$('.gallery-grid').classList.toggle('filtered',filter.dataset.filter!=='all');galleryItems.forEach(item=>{item.hidden=filter.dataset.filter!=='all'&&item.dataset.category!==filter.dataset.filter;item.classList.remove('motion-pending')});updateGalleryCount()}));updateGalleryCount();
let revealObserver;
function reveals(){revealObserver?.disconnect();document.querySelectorAll('.reveal').forEach(el=>el.classList.remove('motion-pending'));if(motion.matches||!('IntersectionObserver'in window))return;revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('motion-pending');entry.target.classList.add('motion-visible');revealObserver.unobserve(entry.target)}}),{threshold:.06});document.querySelectorAll('.intro-images,.intro-copy,.brand-story,.section-heading,.card,.gather-photo,.gather-content,.faq>div,.occasion-grid,.plan form').forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add('reveal','motion-pending');revealObserver.observe(el)}})}
reveals();motion.addEventListener('change',reveals);
let scheduled=false;
function updateScroll(){scheduled=false;const scroll=window.scrollY,max=document.documentElement.scrollHeight-window.innerHeight;$('.scroll-progress').style.transform=`scaleX(${max>0?scroll/max:0})`;$('header').classList.toggle('scrolled',scroll>20);const plan=$('#plan')?.getBoundingClientRect();$('.mobile-visit').classList.toggle('visible',scroll>window.innerHeight*.65&&(!plan||plan.top>window.innerHeight||plan.bottom<0))}
window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll)}},{passive:true});window.addEventListener('resize',updateScroll);updateScroll();

// Accessible disclosure navigation: one submenu at a time.
nav.querySelectorAll('details').forEach(group=>group.addEventListener('toggle',()=>{if(group.open)nav.querySelectorAll('details').forEach(other=>{if(other!==group)other.open=false})}));
const plannerDate=document.querySelector('#visit-date');if(plannerDate){const day=new Date();plannerDate.min=[day.getFullYear(),String(day.getMonth()+1).padStart(2,'0'),String(day.getDate()).padStart(2,'0')].join('-')}
