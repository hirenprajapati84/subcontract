document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle');
 const nav=document.querySelector('.navlinks');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));}
 document.querySelectorAll('[data-year]').forEach(x=>x.textContent=String(new Date().getFullYear()));
 const form=document.querySelector('[data-multistep]');
 if(form){const steps=[...form.querySelectorAll('.formstep')],bar=form.querySelector('.progress span'),label=form.querySelector('[data-step-label]'),prev=form.querySelector('[data-prev]'),next=form.querySelector('[data-next]'),submit=form.querySelector('[data-submit]');let current=0;
 const show=()=>{steps.forEach((step,i)=>step.classList.toggle('active',i===current));if(bar)bar.style.width=((current+1)/steps.length*100)+'%';if(label)label.textContent=`Step ${current+1} of ${steps.length}`;if(prev)prev.style.visibility=current===0?'hidden':'visible';if(next)next.style.display=current===steps.length-1?'none':'inline-flex';if(submit)submit.style.display=current===steps.length-1?'inline-flex':'none';};
 if(steps.length&&prev&&next&&submit){next.addEventListener('click',()=>{for(const el of steps[current].querySelectorAll('[required]'))if(!el.reportValidity())return;current=Math.min(current+1,steps.length-1);show();});prev.addEventListener('click',()=>{current=Math.max(current-1,0);show();});show();}}
});
