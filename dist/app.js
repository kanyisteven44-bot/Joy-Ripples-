const $ = s => document.querySelector(s);
const menu=$('.menu'),nav=$('nav'),motion=window.matchMedia('(prefers-reduced-motion: reduce)');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');nav.querySelectorAll('details').forEach(d=>d.open=false)}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu()});
window.addEventListener('resize',()=>{if(window.innerWidth>1180)closeMenu()});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(nav.classList.contains('open')){closeMenu();menu.focus()}else{const expanded=nav.querySelector('details[open]');if(expanded){expanded.open=false;expanded.querySelector('summary').focus()}}});
document.querySelectorAll('[data-service]').forEach(b=>b.addEventListener('click',()=>{if(!$('#plan')){window.location.href='contact.html?service='+encodeURIComponent(b.dataset.service)+'#plan';return}$('#service').value=b.dataset.service;$('#service').dispatchEvent(new Event('change',{bubbles:true}));$('#plan').scrollIntoView({behavior:motion.matches?'instant':'smooth'});$('#service').focus({preventScroll:true})}));
$('#year').textContent=new Date().getFullYear();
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
const mobileActions = $('.mobile-visit');
const enquiryArea = $('#plan, #stay-enquiry, #catering-planner, .jr-quick');
const quickArea = $('.jr-quick');
let scheduled=false;
function updateScroll() {
  scheduled = false;
  const scroll = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  $('.scroll-progress').style.transform = `scaleX(${max > 0 ? scroll / max : 0})`;
  $('header').classList.toggle('scrolled', scroll > 20);
  const bounds = enquiryArea?.getBoundingClientRect();
  const showingEnquiry = bounds && bounds.top < window.innerHeight && bounds.bottom > 0;
  mobileActions.classList.toggle('visible', scroll > window.innerHeight * .65 && !showingEnquiry);
  const quickBounds = quickArea?.getBoundingClientRect();
  document.body.classList.toggle('jr-quick-in-view', Boolean(quickBounds && quickBounds.top < innerHeight && quickBounds.bottom > 0));
}
window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll)}},{passive:true});window.addEventListener('resize',updateScroll);updateScroll();

// Accessible disclosure navigation: one submenu at a time.
nav.querySelectorAll('details').forEach(group=>group.addEventListener('toggle',()=>{if(group.open)nav.querySelectorAll('details').forEach(other=>{if(other!==group)other.open=false})}));
const plannerDate=document.querySelector('#visit-date');if(plannerDate){const day=new Date();plannerDate.min=[day.getFullYear(),String(day.getMonth()+1).padStart(2,'0'),String(day.getDate()).padStart(2,'0')].join('-')}
