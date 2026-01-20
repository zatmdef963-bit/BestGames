
const slider = document.querySelector('.slide');
const sliderItems = Array.from(slider.children);
const btnRight = document.querySelector('#right')

sliderItems.forEach(function (slide, index) {

  //invisibal slider

  if (index !== 0) {
    slide.classList.add('action');

  }

  // + index
  slide.dataset.index = index;

  // добавляем data атрибут active для первого / активного слайда

  sliderItems[0].setAttribute('data-active', '');


  //Click to slide

  slide.addEventListener('click', function() {
    slide.classList.add('action')
    slide.removeAttribute('data-active');

    // расчитываем индекс следующего слайда

    let nextSliderIndex;
    if (index + 1 == sliderItems.length) {
      nextSliderIndex = 0
    } else {
      nextSliderIndex = index + 1;
    }

    //let nextSliderIndex = index + 1 === sliderItems.length ? 0 : index + 1;
    console.log(nextSliderIndex)

    // находим след слайд
    const next = slider.querySelector(`[data-index="${nextSliderIndex}"]`)

    // отображаем след слайд
    next.classList.remove('action');
    next.setAttribute('data-active', '')
  })
});

btnRight.onclick = function () {
  console.log('Right button')

  // hide current slide

  const currentSlide = slider.querySelector('[data-active]')
  const currentSlideIndex = +currentSlide.dataset.index;

  currentSlide.classList.add('active');
  currentSlide.removeAttribute('data-active');

  // show next slide
  
  const nextSliderIndex = currentSlideIndex + 1 === sliderItems.length ? 0 : currentSlideIndex + 1;
  const next = slider.querySelector(`[data-index="${nextSliderIndex}"]`);
  next.classList.remove('active');
  next.setAttribute('data-active', '');

}