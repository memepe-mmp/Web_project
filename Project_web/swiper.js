
const swiper = new Swiper('.swiper', {

    loop: true,
    spaceBetween: 30,
    slidesPerView: 1,
    
    breakpoints: {
        769: {
            slidesPerView: 3,
        }
    },

    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});