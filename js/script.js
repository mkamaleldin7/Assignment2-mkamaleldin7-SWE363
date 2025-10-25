// ============= Helpers =============
const qs  = (sel, el=document) => el.querySelector(sel);
const qsa = (sel, el=document) => Array.from(el.querySelectorAll(sel));

// ============= Theme =============
(function initTheme(){
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') document.body.setAttribute('data-theme', 'dark');
  qs('#theme-toggle').addEventListener('click', () => {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.body.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
  });
})();

// ============= Tabs (fade-in, reliable) =============
(function initTabs(){
  const btns = qsa('.nav-btn');
  const sections = qsa('.section');
  const last = localStorage.getItem('activeTab') || 'about';
  show(last, false);

  btns.forEach(b => b.addEventListener('click', () => show(b.dataset.target, true)));

  function show(id, animate = true){
    sections.forEach(s => {
      s.classList.remove('is-visible');
      s.classList.add('is-hidden');
    });

    const target = document.getElementById(id);
    if (!target) return;
    target.classList.remove('is-hidden');

    if (animate) {
      requestAnimationFrame(() => target.classList.add('is-visible'));
    } else {
      target.classList.add('is-visible');
    }

    localStorage.setItem('activeTab', id);
  }
})();

// ============= Greeting + Name persistence =============
(function initGreeting(){
  const out = qs('#hello');
  const btn = qs('#set-name');
  const aboutText = qs('.about-text');
  const hour = new Date().getHours();
  const base = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  function render(){
    const name = localStorage.getItem('username');
    out.textContent = `${base}${name ? ', ' + name : ''}!`;
  }
  render();

  btn.addEventListener('click', () => {
    const name = prompt('What is your name?') || '';
    if (name.trim()) localStorage.setItem('username', name.trim());
    render();
  });

  if (aboutText && !aboutText.dataset.greeted){
    aboutText.dataset.greeted = '1';
    const name = localStorage.getItem('username');
    aboutText.insertAdjacentHTML('afterbegin', `<strong>${base}${name ? ', ' + name : ''}!</strong><br><br>`);
  }
})();

// ============= Projects: search + filters =============
(function initProjects(){
  const search = qs('#project-search');
  const filterBtns = qsa('.filter-btn');
  const cards = qsa('#project-list .project');
  const empty = qs('#empty-state');
  let activeFilter = 'all';

  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    activeFilter = btn.dataset.filter;
    apply();
  }));

  search.addEventListener('input', apply);

  function apply(){
    const term = search.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const matchesText = card.innerText.toLowerCase().includes(term);
      const tags = (card.dataset.tags || '').toLowerCase().split(/\s+/);
      const matchesTag = activeFilter === 'all' || tags.includes(activeFilter);
      const show = matchesText && matchesTag;
      card.style.display = show ? 'block' : 'none';
      if (show) visible++;
    });
    empty.classList.toggle('hidden', visible > 0);
  }
  apply();
})();

// ============= Contact form validation (inline) =============
(function initForm(){
  const form = qs('#contact-form');
  if (!form) return;
  const status = qs('#form-status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    qsa('.error', form).forEach(e => e.style.display = 'none');

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name) { qs('[name="name"]', form).closest('.field').querySelector('.error').style.display = 'block'; ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { qs('[name="email"]', form).closest('.field').querySelector('.error').style.display = 'block'; ok = false; }
    if (!message) { qs('[name="message"]', form).closest('.field').querySelector('.error').style.display = 'block'; ok = false; }

    if (!ok) { status.textContent = 'Please fix the highlighted fields.'; return; }

    status.textContent = 'Message sent ✅';
    form.reset();
  });
})();