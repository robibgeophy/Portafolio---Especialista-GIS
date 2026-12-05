/* function mostrarCategoria(event, id) {

    const categorias = document.querySelectorAll('.categoria');

    categorias.forEach(cat => {
        cat.classList.remove('activa');
    });

    document.getElementById(id).classList.add('activa');

    const botones = document.querySelectorAll('.tab-btn');

    botones.forEach(btn => {
        btn.classList.remove('active');
    });

    event.currentTarget.classList.add('active');
}

var TrandingSlider = new Swiper('.tranding-slider', {
    effect: 'coverflow',
    grabCursor: true,
    centeredSlides: true,
    loop: true,
    slidesPerView: 'auto',
    coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 100,
        modifier: 2.5,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    }

});
*/
/*
document.addEventListener('DOMContentLoaded', () => {

  /* ---- Sliders: uno por pestaña (solo si usas el carrusel) ---- 
  document.querySelectorAll('.tranding-slider').forEach(el => {
    const n = el.querySelectorAll('.swiper-slide').length;
    new Swiper(el, {
      effect: 'coverflow',
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: 'auto',
      loop: n >= 5,              // el loop con pocas slides se rompe
      observer: true,
      observeParents: true,
      coverflowEffect: { rotate: 0, stretch: 0, depth: 100, modifier: 2.5, slideShadows: false },
      pagination: { el: el.querySelector('.swiper-pagination'), clickable: true },
      navigation: {
        nextEl: el.querySelector('.swiper-button-next'),
        prevEl: el.querySelector('.swiper-button-prev'),
      },
    });
  });

  /* ---- Menú móvil ---- 
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-link');
  toggle.addEventListener('click', () => menu.classList.toggle('open'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

  /* ---- Link activo según la sección visible ---- 
  const links = [...menu.querySelectorAll('a')];
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('section[id]').forEach(s => io.observe(s));

  /* ---- Aparición suave al hacer scroll ---- 
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); reveal.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.experience-card, .project-card, .skill-group, .card').forEach(el => {
    el.classList.add('reveal');
    reveal.observe(el);
  });
});

/* ---- Pestañas ---- 
function mostrarCategoria(event, id) {
  document.querySelectorAll('.categoria').forEach(c => c.classList.remove('activa'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('activa');
  event.currentTarget.classList.add('active');

  const sw = document.querySelector('#' + id + ' .tranding-slider');
  if (sw && sw.swiper) sw.swiper.update();   // recalcula tamaños al mostrarse
}

*/

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Menú móvil ---- */
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-link');
  toggle.addEventListener('click', () => menu.classList.toggle('open'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

  /* ---- Link activo según la sección visible ---- */
  const links = [...menu.querySelectorAll('a')];
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('section[id]').forEach(s => io.observe(s));

  /* ---- Aparición suave al hacer scroll ---- */
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); reveal.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.experience-card, .project-card, .skill-group, .card').forEach(el => {
    el.classList.add('reveal');
    reveal.observe(el);
  });

  /* ---- Vista ampliada de proyectos ---- */
  const puedeHover = window.matchMedia('(hover: hover)').matches;
  let preview = null;

  function cerrarVista(inmediato = false) {
    if (!preview) return;
    const p = preview;
    preview = null;
    if (inmediato) { p.remove(); return; }
    p.style.opacity = '0';
    p.style.transform = p.dataset.inicio;       // vuelve hacia la card
    setTimeout(() => p.remove(), 350);
  }

  function abrirVista(card) {
    cerrarVista(true);

    const img = card.querySelector('img');
    const p = document.createElement('div');
    p.className = 'project-preview';

    const im = document.createElement('img');
    im.src = img.currentSrc || img.src;
    im.alt = img.alt;

    const h = document.createElement('h3');
    h.textContent = card.querySelector('h3').textContent;

    p.append(im, h);
    document.body.appendChild(p);

    // Estado inicial: misma posición y tamaño que la card
    const r = card.getBoundingClientRect();
    const dx = r.left + r.width / 2 - window.innerWidth / 2;
    const dy = r.top + r.height / 2 - window.innerHeight / 2;
    const s = r.width / p.offsetWidth;
    const inicio = `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(${s})`;

    p.dataset.inicio = inicio;
    p.style.transform = inicio;
    p.style.opacity = '0';
    p.getBoundingClientRect();                  // fuerza el reflow para animar

    // Estado final: centrado en pantalla
    p.style.transform = 'translate(-50%, -50%)';
    p.style.opacity = '1';

    if (!puedeHover) {                          // celular: tocar la vista para cerrarla
      p.style.pointerEvents = 'auto';
      p.addEventListener('click', () => cerrarVista());
    }
    preview = p;
  }

  document.querySelectorAll('.project-card').forEach(card => {
    if (puedeHover) {
      card.addEventListener('mouseenter', () => abrirVista(card));
      card.addEventListener('mouseleave', () => cerrarVista());
    } else {
      card.addEventListener('click', () => abrirVista(card));
    }
  });

  window.addEventListener('scroll', () => cerrarVista(), { passive: true });
  document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => cerrarVista(true)));
});

/* ---- Pestañas ---- */
function mostrarCategoria(event, id) {
  document.querySelectorAll('.categoria').forEach(c => c.classList.remove('activa'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('activa');
  event.currentTarget.classList.add('active');
}

