document.addEventListener('DOMContentLoaded', () => {
    const radiosButao = document.querySelectorAll('.slider-controls input[type="radio"]');
    const caroselSlider = document.querySelector('.carousel-slaider');
    const totalSlider = document.querySelectorAll('.nav_dot');
    
    function moverSlider(sliderIndex) {
        const porsentagem = -100 * (sliderIndex - 1);
        caroselSlider.style.transform = `translateX(${porsentagem}%)`;
        
        totalSlider.forEach((dot, index) => {
            if (index === sliderIndex) {
                dot.style.backgroundColor = '#065f46';
            } else {
                dot.style.backgroundColor = '#a7f3d0';
            }
        })

        radiosButao[sliderIndex].checked = true
    }

    totalSlider.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            moverSlider(index);
        });
    });

    const initialIndex = Array.from(radiosButao).findIndex(rb => rb.checked);
    moverSlider(initialIndex >= 0 ? initialIndex : 0);
});