const reveals = document.querySelectorAll('.reveal,.reveal-left,.reveal-right');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)} });
  }, {threshold:0.1});
  reveals.forEach(r => io.observe(r));

  const btn = document.getElementById('scrollTop');
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });