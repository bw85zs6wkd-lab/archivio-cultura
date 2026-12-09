const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');
const counter = document.getElementById('counter');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const category = button.dataset.filter;
    let visibleCount = 0;

    cards.forEach(card => {
      if (category === 'tutti' || card.dataset.category === category) {
        card.hidden = false;
        visibleCount++;
      } else {
        card.hidden = true;
      }
    });

    counter.textContent = `${visibleCount} ${visibleCount === 1 ? 'contenuto' : 'contenuti'}`;
  });
});

// 2. Apertura e chiusura della scheda completa (Modal)
const modal = document.getElementById('modal');
const closeModalBtn = document.getElementById('close-modal');
const modalBadge = document.getElementById('modal-badge');
const modalTitle = document.getElementById('modal-title');
const modalMeta = document.getElementById('modal-meta');
const modalBody = document.getElementById('modal-body');

cards.forEach(card => {
  card.addEventListener('click', () => {
    modalBadge.innerHTML = card.querySelector('.badge').outerHTML;
    modalTitle.textContent = card.querySelector('h3').textContent;
    modalMeta.textContent = card.querySelector('.meta').textContent;
    modalBody.innerHTML = card.querySelector('.full-details').innerHTML;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  });
});

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

// 3. Cambio tema Chiara / Scura
const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeToggle.textContent = isDark ? 'Tema Chiaro' : 'Tema Scuro';
});