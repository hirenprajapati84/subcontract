
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.navlinks');
 if(toggle&&nav)toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')});
 document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
 const form=document.querySelector('[data-multistep]'); if(form){
  const steps=[...form.querySelectorAll('.formstep')],bar=form.querySelector('.progress span');let current=0;
  const show=()=>{steps.forEach((s,i)=>s.classList.toggle('active',i===current));if(bar)bar.style.width=((current+1)/steps.length*100)+'%';form.querySelector('[data-step-label]').textContent='Step '+(current+1)+' of '+steps.length;form.querySelector('[data-prev]').style.visibility=current===0?'hidden':'visible';form.querySelector('[data-next]').style.display=current===steps.length-1?'none':'inline-flex';form.querySelector('[data-submit]').style.display=current===steps.length-1?'inline-flex':'none'};
  form.querySelector('[data-next]').addEventListener('click',()=>{const required=[...steps[current].querySelectorAll('[required]')];for(const el of required){if(!el.reportValidity())return}current=Math.min(current+1,steps.length-1);show()});
  form.querySelector('[data-prev]').addEventListener('click',()=>{current=Math.max(current-1,0);show()});show();
 }
});
