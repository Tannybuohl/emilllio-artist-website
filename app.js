// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Catalogue search (music page)
const search = document.getElementById('track-search');
if (search) {
  const cards = [...document.querySelectorAll('#all-tracks .track-card')];
  const count = document.getElementById('track-count');
  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    cards.forEach(c => {
      const hit = !q || c.dataset.title.includes(q);
      c.style.display = hit ? '' : 'none';
      if (hit) shown++;
    });
    count.textContent = `Showing ${shown} of ${cards.length} tracks`;
  });
}

// Booking form: preview-only until Emilllio adds his booking email.
const form = document.getElementById('booking-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const note = document.getElementById('form-note');
    if (!form.checkValidity()) { form.reportValidity(); return; }
    note.textContent = 'Preview only — this form goes live once Emilllio adds his booking email, so your inquiry lands straight in his inbox. Nothing was sent just now.';
    note.style.color = '#c8a37e';
    note.style.fontWeight = '700';
  });
}
