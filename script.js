const body=document.body,theme=document.getElementById('themeToggle');
if(localStorage.getItem('theme')==='dark') body.classList.add('dark');
theme.addEventListener('click',()=>{body.classList.toggle('dark');localStorage.setItem('theme',body.classList.contains('dark')?'dark':'light');theme.innerHTML=body.classList.contains('dark')?'<i class="bi bi-sun"></i>':'<i class="bi bi-moon-stars"></i>'});
document.getElementById('year').textContent=new Date().getFullYear();
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const box=document.getElementById('assistantBox');document.getElementById('assistantToggle').onclick=()=>box.classList.toggle('open');document.getElementById('assistantClose').onclick=()=>box.classList.remove('open');document.querySelectorAll('[data-answer]').forEach(btn=>btn.onclick=()=>document.getElementById('assistantAnswer').textContent=btn.dataset.answer);
