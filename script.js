document.getElementById('year').textContent = new Date().getFullYear();
  document.getElementById('today').textContent = new Date().toLocaleDateString('pt-BR');

  // Close mobile nav on link click
  document.querySelectorAll('nav a').forEach(link=>{
    link.addEventListener('click', ()=>{
      const toggle = document.getElementById('nav-toggle');
      if(toggle) toggle.checked = false;
    });
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el=> io.observe(el));
  } else {
    revealEls.forEach(el=> el.classList.add('visible'));
  }
