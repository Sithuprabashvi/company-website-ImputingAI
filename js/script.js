(function(){
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  const yearSpan = document.getElementById('year');

  if(yearSpan){ yearSpan.textContent = new Date().getFullYear(); }

  if(navToggle && nav){
    navToggle.addEventListener('click', function(){
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
  }

  // Highlight active link based on current page
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a, .footer-links a').forEach(function(a){
    const href = a.getAttribute('href');
    if(href === current){ a.classList.add('active'); }
  });

  // Contact form enhancement: build a mailto if JS is enabled
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = (document.getElementById('name') || {}).value || '';
      const email = (document.getElementById('email') || {}).value || '';
      const message = (document.getElementById('message') || {}).value || '';
      const subject = encodeURIComponent('Website inquiry from ' + name);
      const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
      const mailto = 'mailto:hello@imputingui.com?subject=' + subject + '&body=' + body;
      window.location.href = mailto;
    });
  }
})();


