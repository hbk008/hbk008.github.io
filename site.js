// Smooth scroll for in-page links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: 'smooth' });
    if (navLinks) navLinks.classList.remove('open');
  });
});

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggle) toggle.addEventListener('click', () => navLinks.classList.toggle('open'));

// Intro experience tabs
const expTabs = document.querySelectorAll('#about .exp-tab');
const expPanels = document.querySelectorAll('#about .exp-panel');
expTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    expTabs.forEach(t => t.classList.toggle('active', t === tab));
    expPanels.forEach(p => p.classList.toggle('active', p.dataset.exp === tab.dataset.exp));
  });
});

// Publication tabs: filter the published papers; working papers stay fixed in the side column
const tabs = document.querySelectorAll('#research .pub-tab');
const cards = document.querySelectorAll('#research .pub-main .pub-row[data-tab]');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const selected = tab.dataset.tab;
    cards.forEach(c => {
      c.style.display = (selected === 'all' || c.dataset.tab === selected) ? '' : 'none';
    });
  });
});

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => revealObserver.observe(el));
