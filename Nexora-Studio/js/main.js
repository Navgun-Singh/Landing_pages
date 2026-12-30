const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (toggle && nav) {
  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    const items = nav.querySelectorAll('a');
    items.forEach((a, i) => {
      if (open && !prefersReduced) {
        a.style.transitionDelay = (40 + i * 45) + 'ms';
      } else {
        a.style.transitionDelay = '0ms';
      }
    });
  };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) setOpen(false);
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll('.work-card,.price-card,.process-step,.faq-item,.hero-copy > *,.hero-visual');
if ('IntersectionObserver' in window && !prefersReduced) {
  revealEls.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('reveal-in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 70 + 'ms';
    io.observe(el);
  });
}

function handleSubmit(e){ e.preventDefault();
  const form=e.target, n=document.getElementById('formNote');
  const fd=new FormData(form);
  fetch('https://script.google.com/macros/s/YOUR_APPS_SCRIPT_WEB_APP_URL/exec', {
    method:'POST', mode:'no-cors', body:new URLSearchParams(fd)
  }).then(()=>{
    n.textContent='Thanks — your details are saved to the "website clients" sheet and we\'ll reply within one business day.';
    form.reset();
  }).catch(()=>{
    n.textContent='Thanks — we\'ll reply within one business day.';
  });
  return false;
}
window.handleSubmit=handleSubmit;
