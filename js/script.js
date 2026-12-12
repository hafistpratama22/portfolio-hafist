const menuBtn=document.getElementById('menuBtn'), navLinks=document.getElementById('navLinks');
  menuBtn.addEventListener('click',()=>navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));
  document.getElementById('year').textContent=new Date().getFullYear();
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible');entry.target.querySelectorAll?.('.fill').forEach(bar=>bar.style.width=bar.dataset.width);}
  }),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  document.getElementById('contactForm').addEventListener('submit',e=>{
    e.preventDefault();
    const subject=encodeURIComponent('Pesan dari website portfolio');
    const body=encodeURIComponent(`Nama: ${name.value}\nEmail: ${email.value}\n\n${message.value}`);
    window.location.href=`mailto:your.email@example.com?subject=${subject}&body=${body}`;
  });
