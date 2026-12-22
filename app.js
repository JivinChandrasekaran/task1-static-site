const $ = (id) => document.getElementById(id);
function clean(text) { return String(text).replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[ch]); }
function sectionFor(id) { const section = document.getElementById(id); if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' }); document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.dataset.section === id)); }
document.querySelectorAll('[data-section]').forEach(button => button.addEventListener('click', () => sectionFor(button.dataset.section)));
document.querySelectorAll('[data-scroll]').forEach(button => button.addEventListener('click', () => sectionFor(button.dataset.scroll)));
document.querySelectorAll('.collection-card').forEach(card => card.addEventListener('click', () => { openGuide(); askGuide(`Tell me about ${card.dataset.art}`); }));
const panel = $('guidePanel');
function openGuide() { panel.classList.add('open'); panel.setAttribute('aria-hidden', 'false'); }
function addMessage(content, who = 'assistant', html = false) { const el = document.createElement('div'); el.className = `guide-message ${who === 'user' ? 'user-message' : 'assistant-message'}`; if (html) el.innerHTML = content; else el.textContent = content; $('guideMessages').append(el); el.scrollIntoView({ block: 'end', behavior: 'smooth' }); }
function askGuide(question) { $('guideInput').value = question; $('guideForm').requestSubmit(); }
function answer(question) {
  const q = question.toLowerCase(); let id = '';
  if (/hour|open|close|time|admission|ticket|price|cost|address|where|directions|visit|getting there|location/.test(q)) id = 'visit';
  else if (/story|artist|maker|behind|stories/.test(q)) id = 'stories';
  else if (/art|artwork|collection|painting|sculpt|impression|inspir|start|modern|form|light|exhibit|gallery/.test(q)) id = 'collection';
  if (id === 'visit') return `<strong>Plan your visit</strong><p>The museum is open Tuesday–Sunday, 10 am–5 pm. Admission starts at $18; visitors under 16 enter free. Find us at 18 Garden Street, New York.</p><button class="guide-action" data-section="visit">See visit details ↓</button>`;
  if (id === 'collection') return `<strong>Explore the collection</strong><p>Begin with <b>Light, in motion</b> for Impressionism, <b>Form &amp; feeling</b> for sculpture, or <b>Beyond the frame</b> for modern art. Choose the thread that interests you and follow it through the collection.</p><button class="guide-action" data-section="collection">Browse collection ↓</button>`;
  if (id === 'stories') return `<strong>Field notes</strong><p>Our stories look at the makers, muses, and moments behind the work. Open the Stories section to discover “The art of paying attention.”</p><button class="guide-action" data-section="stories">Read a story ↓</button>`;
  return `<strong>Welcome to Field.</strong><p>I can help you explore the collection or plan a visit. Try “What kind of art can I see?”, “When are you open?”, or “Where is the museum?”</p>`;
}
$('guideLauncher').addEventListener('click', openGuide);
$('guideClose').addEventListener('click', () => { panel.classList.remove('open'); panel.setAttribute('aria-hidden', 'true'); });
$('guideForm').addEventListener('submit', event => { event.preventDefault(); const question = $('guideInput').value.trim(); if (!question) return; $('guideInput').value = ''; addMessage(question, 'user'); addMessage(answer(question), 'assistant', true); });
 $('guideMessages').addEventListener('click', event => { const action = event.target.closest('[data-section]'); if (action) sectionFor(action.dataset.section); });
document.querySelectorAll('[data-prompt]').forEach(button => button.addEventListener('click', () => { openGuide(); askGuide(button.dataset.prompt); }));
window.addEventListener('scroll', () => { const sections = ['collection', 'visit', 'stories'].map(id => document.getElementById(id)); const current = sections.filter(section => section.getBoundingClientRect().top < 170).at(-1); if (current) document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.dataset.section === current.id)); }, { passive: true });
