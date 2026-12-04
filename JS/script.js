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

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Sliders: uno por pestaña (solo si usas el carrusel) ---- */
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
});

/* ---- Pestañas ---- */
function mostrarCategoria(event, id) {
  document.querySelectorAll('.categoria').forEach(c => c.classList.remove('activa'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('activa');
  event.currentTarget.classList.add('active');

  const sw = document.querySelector('#' + id + ' .tranding-slider');
  if (sw && sw.swiper) sw.swiper.update();   // recalcula tamaños al mostrarse
}
