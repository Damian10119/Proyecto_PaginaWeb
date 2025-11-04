document.querySelectorAll('.carousel').forEach(carousel => {
    const images = carousel.querySelector('.carousel-images');
    const prevButton = carousel.querySelector('.prev');
    const nextButton = carousel.querySelector('.next');
    let index = 0;

    prevButton.addEventListener('click', () => {
        index = (index > 0) ? index - 1 : images.children.length - 1;
        images.style.transform = `translateX(-${index * 100}%)`;
    });

    nextButton.addEventListener('click', () => {
        index = (index < images.children.length - 1) ? index + 1 : 0;
        images.style.transform = `translateX(-${index * 100}%)`;
    });
});