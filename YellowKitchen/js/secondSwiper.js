const swiper2 = new Swiper(".mySwiper2", {
  slidesPerView: 2,
  spaceBetween: 12,
  loop: true,
  navigation: {
    nextEl: ".swiper2-next",
    prevEl: ".swiper2-prev",
  },
  breakpoints: {
    // >= 400px
    400: {
      slidesPerView: 3,
      spaceBetween: 12,
    },
    // >= 576px
    576: {
      slidesPerView: 4,
      spaceBetween: 16,
    },
    // >= 768px
    768: {
      slidesPerView: 5,
      spaceBetween: 18,
    },
    // >= 992px
    992: {
      slidesPerView: 6,
      spaceBetween: 20,
    },
    // >= 1200px
    1200: {
      slidesPerView: 8,
      spaceBetween: 24,
    },
  },
});