(() => {
  document.querySelectorAll('.media-gallery').forEach(gallery => {
    const items = Array.from(gallery.querySelectorAll('.gallery-thumb'));
    const preview = gallery.querySelector('.gallery-preview');
    const caption = gallery.querySelector('.gallery-caption');
    const large = gallery.querySelector('.gallery-large');
    let current = 0;
    if (!items.length || !preview || !caption || !large) return;
    const select = (index, scroll = true) => {
      current = (index + items.length) % items.length;
      const picked = items[current];
      preview.src = picked.dataset.src;
      preview.alt = picked.dataset.caption;
      caption.textContent = picked.dataset.caption;
      large.href = picked.dataset.src;
      items.forEach((item, i) => {
        item.classList.toggle('active', i === current);
        item.setAttribute('aria-pressed', String(i === current));
      });
      if (scroll) picked.scrollIntoView({behavior:'auto',block:'nearest',inline:'nearest'});
    };
    items.forEach((item, index) => {
      item.addEventListener('click', () => select(index));
      item.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault(); select(current+(event.key==='ArrowLeft'?-1:1)); items[current].focus({preventScroll:true});
        }
      });
    });
    gallery.querySelector('.gallery-prev')?.addEventListener('click', () => select(current-1));
    gallery.querySelector('.gallery-next')?.addEventListener('click', () => select(current+1));
    select(0, false);
  });
})();

