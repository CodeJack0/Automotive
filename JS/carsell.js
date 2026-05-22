/** Carhome.html — typed hero text */
if (document.querySelector('.multiple-text') && typeof Typed !== 'undefined') {
  new Typed('.multiple-text', {
    strings: ['Welcome to ', 'Discover '],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true,
  });
}

/** Carhome.html — popular models carousel */
document.addEventListener('DOMContentLoaded', function () {
  const carousel = document.querySelector('.car-product');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (!carousel || !prevBtn || !nextBtn) return;

  const scrollStep = () => {
    const card = carousel.querySelector('.product');
    const gap = 22;
    return card ? card.offsetWidth + gap : 300;
  };

  prevBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: scrollStep(), behavior: 'smooth' });
  });
});

/** Faqs.html — accordion */
const accordions = document.getElementsByClassName('accordion');
for (let i = 0; i < accordions.length; i++) {
  accordions[i].addEventListener('click', function () {
    this.classList.toggle('active');
    this.parentElement.classList.toggle('active');

    const panel = this.nextElementSibling;
    if (!panel) return;

    panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
  });
}
