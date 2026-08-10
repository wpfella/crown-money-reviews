// Crown Money Reviews — interactions

// Scroll-reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Video testimonials: show all
const loadMoreBtn = document.getElementById('loadMoreVideos');
if (loadMoreBtn) {
  loadMoreBtn.addEventListener('click', () => {
    document.querySelectorAll('.video-card.is-hidden').forEach((card) => {
      card.classList.remove('is-hidden');
    });
    loadMoreBtn.remove();
  });
}

// Pause other testimonial videos when one starts playing
document.querySelectorAll('.video-card video').forEach((video) => {
  video.addEventListener('play', () => {
    document.querySelectorAll('.video-card video').forEach((other) => {
      if (other !== video) other.pause();
    });
  });
});

// Current year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
