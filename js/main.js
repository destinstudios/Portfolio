document.documentElement.classList.add('js');
const PHONE = '918840583727';
const generalMessage = 'Hello Destin Studios! I want to discuss a website project.';
function waUrl(message){return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;}
function openWhatsApp(message){window.open(waUrl(message),'_blank','noopener,noreferrer');}
function planMessage(name, price, features){
 return `Hello Destin Studios! I am interested in the ${name} website package (${price}). Included features: ${features}. I would like to discuss the included features, my business requirements, final pricing and delivery timeline. Please guide me through the next steps.`;
}
document.querySelectorAll('[data-wa]').forEach(el=>{
 const message=el.dataset.wa || generalMessage;
 el.href=waUrl(message);el.target='_blank';el.rel='noopener noreferrer';
});
document.querySelectorAll('[data-plan]').forEach(btn=>{
 btn.addEventListener('click',()=>{
  const {plan,price,features}=btn.dataset;
  openWhatsApp(planMessage(plan,price,features));
 });
});
const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(menuToggle && nav){
 menuToggle.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded',String(open));
  menuToggle.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
  menuToggle.textContent=open?'×':'☰';
 });
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰';}));
}
const current=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.nav-links a').forEach(a=>{if(a.getAttribute('href')===current)a.classList.add('active');});
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
const contactForm=document.querySelector('#contactForm');
if(contactForm){
 contactForm.addEventListener('submit',e=>{
  e.preventDefault();
  if(!contactForm.reportValidity())return;
  const data=new FormData(contactForm);
  const message=[
   'Hello Destin Studios! I would like to discuss a website project.',
   `Name: ${data.get('name')}`,
   `Business name: ${data.get('business')||'Not provided'}`,
   `Email: ${data.get('email')}`,
   `Website type: ${data.get('type')}`,
   `Budget: ${data.get('budget')}`,
   `Project requirements: ${data.get('requirements')||'Not provided'}`
  ].join('\n');
  const notice=document.querySelector('#formNotice');
  if(notice){notice.style.display='block';notice.textContent='WhatsApp is opening with your details filled in. Review the message and press Send in WhatsApp.';}
  window.open(waUrl(message),'_blank','noopener,noreferrer');
 });
}
