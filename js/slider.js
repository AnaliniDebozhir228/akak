// ждём загрузку всеё штмл страницы и его содержимого
document.addEventListener('DOMContentLoaded', function(){
    // переменные
    // в дс в переменные можно класть не толко стандартные типы данных но и состояния
    //тегов из штмл файла
    const slidesContainer = document.querySelector('.slides'); // контейнер со слайдами
    const slides = document.querySelectorAll('.slide');
    const prevButton = document.querySelector('.prev');
    const nextButton = document.querySelector('.next')
    // создание переменной которая будет считать текущий слайд
    let currentSlide = 0;
    const totalSlides = slides.length; // сколько всего слайдов есть

    
});