/**
 * Enhanced Image Text - Scroll Animations
 * Minimal, optimized scroll-triggered animations
 */

class EnhancedImageText {
  constructor(section) {
    this.section = section;
    this.animatedElements = [];
    this.init();
  }

  init() {
    this.setupElements();
    this.createObserver();
  }

  setupElements() {
    // Gather elements to animate
    const mediaColumn = this.section.querySelector('.enhanced-image-text__media-column');
    const textColumn = this.section.querySelector('.enhanced-image-text__text-column');
    const eyebrow = this.section.querySelector('.enhanced-image-text__eyebrow');
    const heading = this.section.querySelector('.enhanced-image-text__heading');
    const text = this.section.querySelector('.enhanced-image-text__text');
    const features = this.section.querySelectorAll('.enhanced-image-text__feature');
    const stats = this.section.querySelectorAll('.enhanced-image-text__stat');
    const buttons = this.section.querySelector('.enhanced-image-text__buttons');

    // Add to animation queue with order
    if (mediaColumn) this.animatedElements.push({ el: mediaColumn, delay: 0 });
    if (eyebrow) this.animatedElements.push({ el: eyebrow, delay: 100 });
    if (heading) this.animatedElements.push({ el: heading, delay: 150 });
    if (text) this.animatedElements.push({ el: text, delay: 200 });

    features.forEach((feature, index) => {
      this.animatedElements.push({ el: feature, delay: 250 + index * 50 });
    });

    stats.forEach((stat, index) => {
      this.animatedElements.push({ el: stat, delay: 250 + index * 50 });
    });

    if (buttons) this.animatedElements.push({ el: buttons, delay: 300 });

    // Mark elements as ready for animation
    this.animatedElements.forEach(({ el }) => {
      el.classList.add('scroll-animate');
    });
  }

  createObserver() {
    // Intersection Observer for scroll animations
    const observerOptions = {
      root: null,
      rootMargin: '-50px',
      threshold: 0.15,
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = this.animatedElements.find((item) => item.el === entry.target);
          if (element) {
            setTimeout(() => {
              entry.target.classList.add('scroll-animate--visible');
            }, element.delay);
          }
          this.observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe all elements
    this.animatedElements.forEach(({ el }) => {
      this.observer.observe(el);
    });
  }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.enhanced-image-text');
  sections.forEach((section) => {
    new EnhancedImageText(section);
  });
});

// Re-initialize on Shopify theme editor section load
if (window.Shopify && window.Shopify.designMode) {
  document.addEventListener('shopify:section:load', (event) => {
    const section = event.target.querySelector('.enhanced-image-text');
    if (section) {
      new EnhancedImageText(section);
    }
  });
}
