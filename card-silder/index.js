const swiper = new Swiper(".silder-wrapper", {
  loop: true,
  grabCursor: true,
  spaceBetween: true,
  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  breakpoints: {
    0: {
      sildesPreView: 1,
    },
    620: {
      sildesPreView: 2,
    },
    1024: {
      sildesPreView: 3,
    },
  },
  // And if we need scrollbar
});
