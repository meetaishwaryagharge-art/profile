document.addEventListener('DOMContentLoaded', function () {
  const toTop = document.getElementById('toTop');
  const navLinks = document.querySelectorAll('#mainNav .nav-link');
  const sections = document.querySelectorAll('header[id], section[id]');
  document.getElementById('year').textContent = new Date().getFullYear();

  // Back-to-top + scroll spy
  function onScroll() {
    const y = window.scrollY;
    toTop.classList.toggle('show', y > 500);
    let current = 'home';
    sections.forEach(function (sec) { if (y >= sec.offsetTop - 160) current = sec.id; });
    navLinks.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + current); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Close mobile menu on link click
  const navMenu = document.getElementById('navMenu');
  document.querySelectorAll('#mainNav a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (navMenu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    });
  });

  // Reveal on scroll
  const targets = document.querySelectorAll('.feature, .ach, .cert, .edu, .quote, .photo-stack, .contact-info, .contact-form, .bf-acc .accordion-item');
  targets.forEach(function (el) { el.classList.add('reveal'); });
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  targets.forEach(function (el) { io.observe(el); });

  // Counters
  const counterIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const el = entry.target, target = +el.dataset.target, start = performance.now(), dur = 1800;
      (function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = p < 1 ? Math.floor(p * target) : target;
        if (p < 1) requestAnimationFrame(tick);
      })(start);
      counterIO.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach(function (c) { counterIO.observe(c); });

  // Contact form -> opens visitor's email app with a pre-filled message
  const form = document.getElementById('contactForm');
  const box = document.getElementById('formAlert');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const topic = document.getElementById('topic').value;
    const message = document.getElementById('message').value.trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      box.className = 'alert alert-danger mb-0';
      box.textContent = 'Please enter your name, a valid email and a message.';
      return;
    }
    const subject = encodeURIComponent('Enquiry: ' + topic);
    const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\nPhone: ' + phone + '\nInterested in: ' + topic + '\n\n' + message);
    window.location.href = 'mailto:teambattlefit@gmail.com?cc=cvsalvi95@gmail.com&subject=' + subject + '&body=' + body;
    box.className = 'alert alert-success mb-0';
    box.textContent = 'Thanks ' + name + '! Your email app should open with the message ready to send.';
    form.reset();
  });
});
