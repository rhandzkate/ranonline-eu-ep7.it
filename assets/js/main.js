// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        siteNav.classList.toggle('open');
    });
}


// Simple lightbox for gallery
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-lightbox="gallery"]');
  if (trigger) {
    e.preventDefault();
      lightboxImg.src = trigger.getAttribute('href');
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  if (e.target === lightbox || e.target === lightboxClose) {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
  }
});

// Load more news (demo)
const loadMoreBtn = document.getElementById('loadMoreNews');
const newsList = document.querySelector('.news-list');

const moreNews = [
  {
    date: '2025-11-18',
    title: 'Server Beta Test',
    summary: 'Limited-time cosmetics and dungeon modifiers.'
  },
  {
    date: '2025-11-18',
      title: 'Patch 1.0.7',
      summary: 'Client stability improvements and minor UI fixes.'
  }
];

if (loadMoreBtn && newsList) {
  loadMoreBtn.addEventListener('click', () => {
    moreNews.forEach(n => {
      const art = document.createElement('article');
      art.className = 'news-item';
      art.innerHTML = `
        <time datetime="${n.date}" class="news-date">${new Date(n.date).toLocaleDateString()}</time>
        <h3 class="news-title">${n.title}</h3>
        <p class="news-summary">${n.summary}</p>
      `;
      newsList.appendChild(art);
    });
    loadMoreBtn.remove();
  });
}


// Video selection effect
const videoCards = document.querySelectorAll('.video-card');

videoCards.forEach(card => {
    card.addEventListener('click', () => {
        // Remove 'selected' from all cards
        videoCards.forEach(c => c.classList.remove('selected'));
        // Add 'selected' to the clicked card
        card.classList.add('selected');
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const bgMusic = document.getElementById('bg-music');

    // Try to play immediately
    bgMusic.play().catch(() => {
        // If blocked, wait for user interaction
        document.body.addEventListener('click', () => {
            bgMusic.play();
        }, { once: true });
    });
});


