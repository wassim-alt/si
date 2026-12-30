(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const slideCounter = document.getElementById('slideCounter');
  const progressBar = document.getElementById('progressBar');
  const presentation = document.getElementById('presentation');
  const backdrop = document.querySelector('.ambient-backdrop');
  const orbitalIndex = document.getElementById('orbitalIndex');
  const orbitalLabel = document.getElementById('orbitalLabel');
  const orbitalHud = document.querySelector('.orbital-hud');
  // The dial stays anchored to the top-left corner of the glass presentation panel.
  let currentSlide = 0;
  let touchStartX = 0;

  function updateSlide() {
    slides.forEach((slide, index) => {
      const active = index === currentSlide;
      slide.classList.toggle('active', active);
      slide.setAttribute('aria-hidden', String(!active));
      slide.inert = !active;
      if (!active) slide.querySelectorAll('video').forEach(video => video.pause());
    });
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === slides.length - 1;
    slideCounter.textContent = `${currentSlide + 1} / ${slides.length}`;
    const ratio = (currentSlide + 1) / slides.length;
    progressBar.style.width = `${ratio * 100}%`;
    progressBar.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
    if (presentation) {
      presentation.style.setProperty('--dial-rotation', `${-(currentSlide * 36)}deg`);
      presentation.style.setProperty('--arc-progress', ratio.toFixed(3));
    }
    if (orbitalHud) {
      const dialAngle = `${-(currentSlide * 36)}deg`;
      orbitalHud.style.setProperty('--arc-progress', ratio.toFixed(3));
      orbitalHud.querySelectorAll('.orbital-ring.outer, .orbital-ring.ticks, .orbital-ring.active-arc')
        .forEach((ring, index) => {
          ring.style.transform = `rotate(${dialAngle})`;
        });
    }
    if (backdrop) backdrop.style.transform = `translate3d(${(currentSlide - 4.5) * 10}px, ${Math.sin(currentSlide * .7) * 14}px, 0)`;
    const activeSlide = slides[currentSlide];
    if (orbitalIndex) orbitalIndex.textContent = String(currentSlide + 1).padStart(2, '0');
    if (orbitalLabel && activeSlide) orbitalLabel.textContent = activeSlide.dataset.label || 'SLIDE';
    document.title = `${activeSlide?.dataset.label || 'Présentation'} · Analyse fonctionnelle de l'ascenseur`;
  }
  function nextSlide(){ if(currentSlide < slides.length - 1){currentSlide++;updateSlide();} }
  function prevSlide(){ if(currentSlide > 0){currentSlide--;updateSlide();} }
  function goToSlide(index){ if(Number.isInteger(index) && index >= 0 && index < slides.length){currentSlide=index;updateSlide();} }
  function toggleFullScreen(){
    if(!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(()=>{});
    else document.exitFullscreen?.();
  }
  window.nextSlide=nextSlide;
  window.prevSlide=prevSlide;
  window.goToSlide=goToSlide;
  window.toggleFullScreen=toggleFullScreen;

  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (['ArrowRight','PageDown',' '].includes(e.key)) { e.preventDefault(); nextSlide(); }
    else if (['ArrowLeft','PageUp'].includes(e.key)) { e.preventDefault(); prevSlide(); }
    else if (e.key.toLowerCase() === 'f') toggleFullScreen();
    else if (e.key === 'Home') goToSlide(0);
    else if (e.key === 'End') goToSlide(slides.length - 1);
  });
  presentation?.addEventListener('touchstart', e => {touchStartX=e.changedTouches[0].screenX;},{passive:true});
  presentation?.addEventListener('touchend', e => {
    const delta=e.changedTouches[0].screenX-touchStartX;
    if(Math.abs(delta)>65){delta<0?nextSlide():prevSlide();}
  },{passive:true});
  document.querySelectorAll('.sommaire-card').forEach(card=>{
    card.setAttribute('tabindex','0');card.setAttribute('role','button');
    card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click();}});
  });
  updateSlide();
})();
