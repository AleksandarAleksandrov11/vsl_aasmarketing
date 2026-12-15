import { $, $$ } from './util.js';

/**
 * Testimonios en vídeo (carrusel debajo del hero):
 * - El vídeo del centro arranca solo cuando se ve y se para al salir de la
 *   pantalla. Solo suena uno a la vez; al acabar pasa al siguiente.
 * - Intenta arrancar con sonido. Los navegadores no dejan sonar un vídeo antes
 *   de que la persona toque la página, así que entonces arranca sin sonido con el
 *   botón "Activar sonido" a la vista, y el primer toque en la página lo activa.
 * - Tocar el vídeo: si no suena, activa el sonido; si suena, lo pausa; si está
 *   parado, lo reproduce con sonido. Tocar el de al lado lo trae al centro.
 * - Pantalla completa con los controles del navegador (en iPhone, el reproductor
 *   del sistema).
 * - Con "reducir movimiento" no arranca solo.
 */
export function initVideoTestimonials() {
  const track = $('[data-tv]');
  if (!track) return;
  const root = track.closest('.tv');
  const slides = $$('[data-tv-slide]', track);
  const videos = slides.map((s) => $('video', s));
  const prev = $('[data-tv-prev]', root);
  const next = $('[data-tv-next]', root);
  const dots = $$('.tv-dots span', root);
  const auto = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let active = 0;
  let inView = false;
  let sound = false; // la persona quiere sonido (ya ha tocado la página)
  let held = false; // pausado a mano o terminado: no vuelve a arrancar solo

  const ui = () => slides.forEach((s, i) => {
    const on = !videos[i].muted;
    s.classList.toggle('is-sound', on);
    const btn = $('[data-tv-sound]', s);
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? 'Quitar el sonido' : 'Activar el sonido');
  });

  async function play(i, withSound = sound) {
    const v = videos[i];
    videos.forEach((o, j) => { if (j !== i && !o.paused) o.pause(); });
    v.preload = 'auto';
    v.muted = !withSound;
    ui();
    try {
      await v.play();
    } catch (err) {
      // Sin permiso para sonar: sigue sin sonido y con el botón a la vista.
      if (err?.name === 'NotAllowedError' && !v.muted) {
        v.muted = true;
        ui();
        try { await v.play(); } catch { /* sin reproducción automática: queda el botón */ }
      }
    }
    if (i !== active && !v.paused) v.pause(); // se cambió de vídeo mientras arrancaba
  }

  const pauseAll = () => videos.forEach((v) => { if (!v.paused) v.pause(); });

  function setActive(i, { gesture = false } = {}) {
    if (i === active && !gesture) return;
    if (i !== active) {
      videos[active].pause();
      active = i;
      held = false;
    }
    slides.forEach((s, j) => s.classList.toggle('is-active', j === i));
    dots.forEach((d, j) => d.classList.toggle('on', j === i));
    if (prev) prev.disabled = i === 0;
    if (next) next.disabled = i === slides.length - 1;
    // Con un toque (flechas, tocar el de al lado) arranca con sonido.
    if (gesture) { sound = true; play(i, true); } else if (inView && auto) play(i);
  }

  function goTo(i, opts) {
    const s = slides[Math.max(0, Math.min(slides.length - 1, i))];
    setActive(slides.indexOf(s), opts);
    track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2 });
  }

  // Al soltar el carrusel, el vídeo más cerca del centro pasa a ser el activo.
  const settle = () => {
    const r = track.getBoundingClientRect();
    const c = r.left + r.width / 2;
    let best = active;
    let dist = Infinity;
    slides.forEach((s, i) => {
      const b = s.getBoundingClientRect();
      const d = Math.abs(b.left + b.width / 2 - c);
      if (d < dist) { dist = d; best = i; }
    });
    setActive(best);
  };
  let timer = 0;
  track.addEventListener('scroll', () => { clearTimeout(timer); timer = setTimeout(settle, 140); }, { passive: true });

  prev?.addEventListener('click', () => goTo(active - 1, { gesture: true }));
  next?.addEventListener('click', () => goTo(active + 1, { gesture: true }));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(active + (e.key === 'ArrowLeft' ? -1 : 1), { gesture: true });
    }
  });

  slides.forEach((s, i) => {
    const v = videos[i];
    const bar = $('[data-tv-bar]', s);
    const toggle = $('[data-tv-toggle]', s);
    const label = () => toggle.setAttribute('aria-label', v.paused ? 'Reproducir con sonido' : v.muted ? 'Activar el sonido' : 'Pausar');
    v.addEventListener('play', () => { s.classList.add('is-playing'); label(); });
    v.addEventListener('pause', () => { s.classList.remove('is-playing'); label(); });
    v.addEventListener('volumechange', label);
    v.addEventListener('timeupdate', () => { if (v.duration) bar.style.transform = `scaleX(${v.currentTime / v.duration})`; });
    v.addEventListener('ended', () => {
      held = true;
      if (i === active && i < slides.length - 1 && inView && !document.fullscreenElement) goTo(i + 1);
    });

    toggle.addEventListener('click', () => {
      if (i !== active) return goTo(i, { gesture: true });
      if (v.paused) { held = false; sound = true; play(i, true); } else if (v.muted) { sound = true; v.muted = false; ui(); } else { held = true; v.pause(); }
    });
    $('[data-tv-sound]', s).addEventListener('click', () => {
      sound = v.muted;
      v.muted = !sound;
      if (sound && v.paused) { held = false; play(i, true); }
      ui();
    });
    $('[data-tv-full]', s).addEventListener('click', () => {
      held = false;
      sound = true;
      play(i, true);
      if (v.requestFullscreen) {
        v.controls = true;
        v.requestFullscreen().catch(() => { v.controls = false; });
      } else if (v.webkitEnterFullscreen) {
        v.webkitEnterFullscreen(); // iPhone
      }
    });
  });
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) videos.forEach((v) => { v.controls = false; });
  });

  // El primer toque en cualquier parte de la página activa el sonido del vídeo
  // que se está viendo (los botones del carrusel ya lo hacen por su cuenta).
  document.addEventListener('click', (e) => {
    if (sound || !inView || e.target.closest?.('.tv')) return;
    const v = videos[active];
    sound = true;
    if (!v.paused && v.muted) { v.muted = false; ui(); }
  }, true);

  const resume = () => { if (inView && auto && !held && !document.hidden) play(active); };
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting && entry.intersectionRatio >= 0.35;
    if (inView) resume(); else pauseAll();
  }, { threshold: [0, 0.35] }).observe(track);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseAll(); else resume(); });
}
