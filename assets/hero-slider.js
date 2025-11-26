/**
 * Hero Slider - Swiper Integration
 * Initializes and manages the hero slider with Swiper.js
 */

if (!customElements.get('hero-slider')) {
  class HeroSlider extends HTMLElement {
    constructor() {
      super();
      this.slider = null;
    }

    connectedCallback() {
      // Load Swiper CSS and JS dynamically
      this.loadSwiperAssets().then(() => {
        this.initializeSlider();
      });
    }

    loadSwiperAssets() {
      return new Promise((resolve) => {
        // Check if Swiper is already loaded
        if (window.Swiper) {
          resolve();
          return;
        }

        // Load Swiper CSS
        const swiperCSS = document.createElement('link');
        swiperCSS.rel = 'stylesheet';
        swiperCSS.href = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css';
        document.head.appendChild(swiperCSS);

        // Load Swiper JS
        const swiperJS = document.createElement('script');
        swiperJS.src = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js';
        swiperJS.onload = () => resolve();
        document.head.appendChild(swiperJS);
      });
    }

    initializeSlider() {
      const swiperContainer = this.querySelector('.swiper');

      if (!swiperContainer || !window.Swiper) {
        console.error('Swiper container or library not found');
        return;
      }

      // Get configuration from data attributes
      const autoplay = this.dataset.autoplay === 'true';
      const autoplayDelay = parseInt(this.dataset.autoplayDelay) || 5000;
      const speed = parseInt(this.dataset.speed) || 800;
      const effect = this.dataset.effect || 'slide';

      // Initialize Swiper
      this.slider = new Swiper(swiperContainer, {
        // Core parameters
        loop: true,
        speed: speed,
        effect: effect,

        // Autoplay
        autoplay: autoplay
          ? {
              delay: autoplayDelay,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }
          : false,

        // Pagination
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
          dynamicBullets: false,
        },

        // Navigation arrows
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },

        // Keyboard control
        keyboard: {
          enabled: true,
          onlyInViewport: true,
        },

        // Mousewheel control
        mousewheel: {
          forceToAxis: true,
          sensitivity: 1,
          releaseOnEdges: true,
        },

        // Accessibility
        a11y: {
          enabled: true,
          prevSlideMessage: 'Previous slide',
          nextSlideMessage: 'Next slide',
          firstSlideMessage: 'This is the first slide',
          lastSlideMessage: 'This is the last slide',
          paginationBulletMessage: 'Go to slide {{index}}',
        },

        // Lazy loading
        lazy: {
          loadPrevNext: true,
          loadPrevNextAmount: 2,
        },

        // Performance
        observer: true,
        observeParents: true,
        watchSlidesProgress: true,

        // Events
        on: {
          init: () => {
            this.classList.add('slider-initialized');
          },
          slideChange: (swiper) => {
            // Pause videos when leaving slide
            const previousSlide = swiper.slides[swiper.previousIndex];
            if (previousSlide) {
              const video = previousSlide.querySelector('video');
              if (video) {
                video.pause();
              }
            }

            // Play video in current slide if exists
            const currentSlide = swiper.slides[swiper.activeIndex];
            if (currentSlide) {
              const video = currentSlide.querySelector('video');
              if (video && video.hasAttribute('autoplay')) {
                video.play();
              }
            }
          },
        },
      });

      // Pause autoplay on reduced motion preference
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        if (this.slider.autoplay) {
          this.slider.autoplay.stop();
        }
      }
    }

    disconnectedCallback() {
      if (this.slider) {
        this.slider.destroy(true, true);
      }
    }
  }

  customElements.define('hero-slider', HeroSlider);
}
