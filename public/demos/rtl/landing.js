'use strict';
let lang='en';
const language=document.getElementById('language');
language.addEventListener('click',()=>{lang=lang==='en'?'fa':'en';document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset[lang]);language.setAttribute('aria-label',lang==='en'?'Switch to Persian':'Switch to English');document.querySelectorAll('.sample').forEach(el=>el.href=lang==='fa'?'./review.html?lang=fa':'./review.html');});
const menu=document.getElementById('menu'),sidebar=document.getElementById('sidebar');menu.addEventListener('click',()=>{const open=sidebar.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});sidebar.addEventListener('click',e=>{if(e.target.closest('a')){sidebar.classList.remove('open');menu.setAttribute('aria-expanded','false');}});
document.getElementById('replay').addEventListener('click',()=>{const animation=document.querySelector('.workflow-animation');animation.replaceWith(animation.cloneNode(true));});
