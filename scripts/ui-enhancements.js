(function () {
  function initWhyChooseUsCarousel() {
    var section = document.querySelector('.s-benefits .cards-carousel');
    if (!section) {
      return;
    }

    if (section.__uiWhyCarousel && typeof section.__uiWhyCarousel.recalculate === 'function') {
      section.__uiWhyCarousel.recalculate();
      return;
    }

    var swiper = section.querySelector('.swiper');
    var wrapper = section.querySelector('.swiper-wrapper');
    if (!swiper || !wrapper) {
      return;
    }

    var slides = Array.prototype.slice.call(wrapper.querySelectorAll('.swiper-slide'));
    if (!slides.length) {
      return;
    }

    var activeIndex = 0;
    var visibleCount = 3;
    var slideWidth = 0;
    var slideGap = 22;
    var maxIndex = 0;
    var autoplayId = null;
    var touchStartX = 0;
    var enforceTimer = null;

    function destroyThemeSwiper() {
      if (swiper.swiper && typeof swiper.swiper.destroy === 'function') {
        swiper.swiper.destroy(true, true);
      }

      swiper.classList.remove('swiper-initialized', 'swiper-horizontal', 'swiper-backface-hidden');
      wrapper.style.transitionDuration = '';
    }

    function viewportCount() {
      if (window.innerWidth <= 700) {
        return 1;
      }

      return 3;
    }

    function updateTransform(animated) {
      var offset = activeIndex * (slideWidth + slideGap);
      wrapper.style.transition = animated ? 'transform 550ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
      wrapper.style.transform = 'translate3d(-' + offset + 'px, 0, 0)';
    }

    function updateDimensions() {
      visibleCount = viewportCount();

      var computedGap = parseFloat(window.getComputedStyle(wrapper).columnGap || window.getComputedStyle(wrapper).gap || '22');
      if (!Number.isNaN(computedGap)) {
        slideGap = computedGap;
      }

      var trackWidth = swiper.clientWidth;
      if (!trackWidth) {
        return;
      }

      slideWidth = Math.max(0, (trackWidth - slideGap * (visibleCount - 1)) / visibleCount);
      slides.forEach(function (slide) {
        slide.style.width = slideWidth + 'px';
      });

      maxIndex = Math.max(0, slides.length - visibleCount);
      if (activeIndex > maxIndex) {
        activeIndex = maxIndex;
      }

      updateTransform(false);
    }

    function nextSlide() {
      activeIndex = activeIndex >= maxIndex ? 0 : activeIndex + 1;
      updateTransform(true);
    }

    function prevSlide() {
      activeIndex = activeIndex <= 0 ? maxIndex : activeIndex - 1;
      updateTransform(true);
    }

    function startAutoplay() {
      stopAutoplay();
      autoplayId = window.setInterval(nextSlide, 3000);
    }

    function stopAutoplay() {
      if (autoplayId) {
        window.clearInterval(autoplayId);
        autoplayId = null;
      }
    }

    function enforceAndRecalculate() {
      destroyThemeSwiper();
      updateDimensions();
    }

    swiper.addEventListener('mouseenter', stopAutoplay);
    swiper.addEventListener('mouseleave', startAutoplay);
    swiper.addEventListener('focusin', stopAutoplay);
    swiper.addEventListener('focusout', startAutoplay);

    swiper.addEventListener('touchstart', function (event) {
      stopAutoplay();
      touchStartX = event.touches[0].clientX;
    }, { passive: true });

    swiper.addEventListener('touchend', function (event) {
      var touchEndX = event.changedTouches[0].clientX;
      var deltaX = touchEndX - touchStartX;

      if (Math.abs(deltaX) > 45) {
        if (deltaX < 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }

      startAutoplay();
    }, { passive: true });

    window.addEventListener('resize', updateDimensions);
    window.addEventListener('load', enforceAndRecalculate);

    var observer = new MutationObserver(function () {
      enforceAndRecalculate();
    });
    observer.observe(swiper, { attributes: true, attributeFilter: ['class', 'style'] });

    enforceAndRecalculate();
    startAutoplay();

    var retries = 0;
    enforceTimer = window.setInterval(function () {
      retries += 1;
      enforceAndRecalculate();

      if (retries >= 8) {
        window.clearInterval(enforceTimer);
      }
    }, 700);

    section.__uiWhyCarousel = {
      recalculate: enforceAndRecalculate
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWhyChooseUsCarousel);
  } else {
    initWhyChooseUsCarousel();
  }
})();
