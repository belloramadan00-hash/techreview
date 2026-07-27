const input = document.getElementById('searchInput');
const clearBtn = document.getElementById('clearBtn');
const searchbar = document.getElementById('searchbar');
const resultsBox = document.getElementById('searchResults');
const cards = Array.from(document.querySelectorAll('#reviewGrid .card'));
const grid = document.getElementById('reviewGrid');
const noResults = document.getElementById('noResults');

const iconMap = {
  'Keyboards': '<path d="M3 7h18v10H3z"/><path d="M6 11h.01M9 11h.01M12 11h.01M15 11h.01M18 11h.01"/>',
  'Wearables': '<rect x="7" y="4" width="10" height="16" rx="4"/><circle cx="12" cy="12" r="2.5"/>',
  'Monitors': '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  'Audio': '<path d="M4 12a8 8 0 0116 0"/><rect x="2" y="12" width="4" height="7" rx="2"/><rect x="18" y="12" width="4" height="7" rx="2"/>',
  'Accessories': '<circle cx="12" cy="12" r="8"/><path d="M12 4v6M9 9l3 1 3-1"/>',
  'Home': '<rect x="4" y="9" width="12" height="7" rx="2"/><circle cx="19" cy="12" r="4"/>'
};

function iconFor(cat) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${iconMap[cat] || '<circle cx="12" cy="12" r="8"/>'}</svg>`;
}

function matches(card, q) {
  const hay = (card.dataset.title + ' ' + card.dataset.category + ' ' + card.dataset.desc).toLowerCase();
  return hay.includes(q);
}

function runFilter(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  searchbar.classList.toggle('has-value', q.length > 0);

  if (!q) {
    cards.forEach(c => c.classList.remove('filtered-out'));
    noResults.classList.remove('show');
    resultsBox.classList.remove('open');
    resultsBox.innerHTML = '';
    return;
  }

  let visibleCount = 0;
  cards.forEach(c => {
    const isMatch = matches(c, q);
    c.classList.toggle('filtered-out', !isMatch);
    if (isMatch) visibleCount++;
  });
  noResults.classList.toggle('show', visibleCount === 0);

  const matched = cards.filter(c => matches(c, q));
  if (matched.length === 0) {
    resultsBox.innerHTML = '<div class="search-empty">No reviews found for “' + rawQuery + '”</div>';
  } else {
    resultsBox.innerHTML = matched.map(c => `
      <div class="search-result-item" data-title="${c.dataset.title}">
        <div class="sr-thumb">${iconFor(c.dataset.category)}</div>
        <div class="sr-text">
          <div class="sr-title">${c.dataset.title}</div>
          <div class="sr-cat">${c.dataset.category}</div>
        </div>
      </div>
    `).join('');
  }
  resultsBox.classList.add('open');
}

input.addEventListener('input', (e) => runFilter(e.target.value));
input.addEventListener('focus', () => { if (input.value.trim()) resultsBox.classList.add('open'); });

document.addEventListener('click', (e) => {
  if (!searchbar.contains(e.target)) {
    resultsBox.classList.remove('open');
  }
});

resultsBox.addEventListener('click', (e) => {
  const item = e.target.closest('.search-result-item');
  if (!item) return;
  const title = item.dataset.title;
  const target = cards.find(c => c.dataset.title === title);
  resultsBox.classList.remove('open');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.style.boxShadow = '0 0 0 3px #3b5bfd';
    setTimeout(() => target.style.boxShadow = '', 1200);
  }
});

clearBtn.addEventListener('click', () => {
  input.value = '';
  runFilter('');
  input.focus();
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    input.value = '';
    runFilter('');
    input.blur();
  }
  if (e.key === 'Enter') {
    resultsBox.classList.remove('open');
    const firstVisible = cards.find(c => !c.classList.contains('filtered-out'));
    if (firstVisible) firstVisible.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});