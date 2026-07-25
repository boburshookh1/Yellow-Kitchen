
const swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 16,
  loop: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    // >= 400px
    400: {
      slidesPerView: 1,
      spaceBetween: 12,
    },
    // >= 576px
    576: {
      slidesPerView: 2,
      spaceBetween: 16,
    },
    // >= 768px
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    // >= 992px
    992: {
      slidesPerView: 3,
      spaceBetween: 24,
    },
    // >= 1200px
    1200: {
      slidesPerView: 4,
      spaceBetween: 24,
    },
  },
});