/**
 * Global Scroll Animations
 * Minimal, optimized scroll-triggered animations for all sections
 */

class ScrollAnimations {
  constructor() {
    this.animatedElements = new Map();
    this.observer = null;
    this.init();
  }

  init() {
    this.setupObserver();
    this.discoverElements();
    this.observeElements();
  }

  setupObserver() {
    const observerOptions = {
      root: null,
      rootMargin: '-50px',
      threshold: 0.1,
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const elementData = this.animatedElements.get(entry.target);
          if (elementData) {
            setTimeout(() => {
              entry.target.classList.add('scroll-fade-visible');
            }, elementData.delay);
          }
          this.observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
  }

  discoverElements() {
    // Target specific section elements for animation
    const selectors = [
      // Section containers
      '.section > .page-width',
      '.section > .page-width-desktop',

      // Common section elements
      '.section__heading',
      '.title',
      '.rich-text__blocks',

      // Cards
      '.card-wrapper',
      '.collection-card-wrapper',
      '.article-card-wrapper',
      '.product-card-wrapper',

      // Multi-column
      '.multicolumn-text__item',
      '.multicolumn__item',

      // Image with text
      '.image-with-text__media-item',
      '.image-with-text__text-item',

      // Enhanced image text
      '.enhanced-image-text__media-column',
      '.enhanced-image-text__eyebrow',
      '.enhanced-image-text__heading',
      '.enhanced-image-text__text',
      '.enhanced-image-text__feature',
      '.enhanced-image-text__stat',
      '.enhanced-image-text__buttons',

      // Video collage
      '.video-collage__content',
      '.video-collage__media',

      // Featured collections
      '.collection-list__item',

      // Newsletter
      '.newsletter-form',

      // Content containers
      '.content-container',

      // Custom sections
      '.section-heading',
      '.section-subtitle',
    ];

    let delay = 0;
    const delayIncrement = 50;

    selectors.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((element, index) => {
        // Skip if already animated or is inside an already animated parent
        if (element.classList.contains('scroll-fade') || element.closest('.scroll-fade')) {
          return;
        }

        // Skip hero sections (typically first section)
        const section = element.closest('.section');
        if (section && section.classList.contains('shopify-section-first')) {
          return;
        }

        // Add animation class
        element.classList.add('scroll-fade');

        // Calculate delay based on position in grid/list
        const elementDelay = index * delayIncrement;
        this.animatedElements.set(element, { delay: elementDelay });
      });

      delay += delayIncrement;
    });
  }

  observeElements() {
    this.animatedElements.forEach((data, element) => {
      this.observer.observe(element);
    });
  }

  refresh() {
    // Disconnect existing observer
    if (this.observer) {
      this.observer.disconnect();
    }

    // Clear existing elements
    this.animatedElements.clear();

    // Re-initialize
    this.init();
  }
}

// Initialize on DOM load
let scrollAnimations;

document.addEventListener('DOMContentLoaded', () => {
  scrollAnimations = new ScrollAnimations();
});

// Re-initialize on Shopify theme editor events
if (window.Shopify && window.Shopify.designMode) {
  document.addEventListener('shopify:section:load', () => {
    setTimeout(() => {
      if (scrollAnimations) {
        scrollAnimations.refresh();
      }
    }, 100);
  });

  document.addEventListener('shopify:section:reorder', () => {
    setTimeout(() => {
      if (scrollAnimations) {
        scrollAnimations.refresh();
      }
    }, 100);
  });
}

// Expose for manual refresh if needed
window.refreshScrollAnimations = () => {
  if (scrollAnimations) {
    scrollAnimations.refresh();
  }
};
