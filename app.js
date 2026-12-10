const video = document.querySelector('#hero-video');
if (video) {
 const toggle = document.querySelector('#video-toggle');
 const narrow = matchMedia('(max-width: 650px)');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 let visible = false;
 let wanted = !reduced.matches;
 const label = () => { toggle.textContent = video.paused ? '영상 재생' : '영상 일시정지'; };
 function playIfVisible() {
  if (!wanted || !visible || document.hidden) { video.pause(); label(); return; }
  if (!video.getAttribute('src')) video.src = narrow.matches ? video.dataset.mobile : video.dataset.desktop;
  video.muted = true;
  video.play().catch(label);
 }
 function sourceForWidth() {
  video.pause();
  video.removeAttribute('src');
  video.poster = narrow.matches ? video.dataset.posterMobile : video.dataset.posterDesktop;
  video.load();
  playIfVisible();
 }
 toggle.hidden = false;
 toggle.addEventListener('click', () => { wanted = video.paused; playIfVisible(); });
 video.addEventListener('play', label);
 video.addEventListener('pause', label);
 narrow.addEventListener('change', sourceForWidth);
 reduced.addEventListener('change', e => { wanted = !e.matches; playIfVisible(); });
 document.addEventListener('visibilitychange', playIfVisible);
 sourceForWidth();
 new IntersectionObserver(entries => { visible = entries[0].isIntersecting; playIfVisible(); }, {threshold:0.15}).observe(video);
}
