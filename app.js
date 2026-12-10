const video = document.querySelector('#hero-video');
if (video) {
 const narrow = matchMedia('(max-width: 650px)');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 let visible = false;
 function playIfVisible() {
  if (reduced.matches || !visible || document.hidden) { video.pause(); return; }
  if (!video.getAttribute('src')) video.src = narrow.matches ? video.dataset.mobile : video.dataset.desktop;
  video.muted = true;
  video.play().catch(() => {});
 }
 function sourceForWidth() {
  video.pause();
  video.removeAttribute('src');
  video.poster = narrow.matches ? video.dataset.posterMobile : video.dataset.posterDesktop;
  video.load();
  playIfVisible();
 }
 narrow.addEventListener('change', sourceForWidth);
 reduced.addEventListener('change', playIfVisible);
 document.addEventListener('visibilitychange', playIfVisible);
 sourceForWidth();
 new IntersectionObserver(entries => { visible = entries[0].isIntersecting; playIfVisible(); }, {threshold:0.15}).observe(video);
}
