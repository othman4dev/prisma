/**
 * Modern Hero Slider
 * Typewriter effect with true color inversion
 */

class ModernHeroSlider {
  constructor(container) {
    this.container = container;
    this.sectionId = container.dataset.sectionId;
    this.typewriterElement = container.querySelector('.modern-hero__heading-typewriter');
    this.cursorElement = container.querySelector('.modern-hero__cursor');
    this.scrollButton = container.querySelector('.modern-hero__scroll-button');
    this.headingElement = container.querySelector('.modern-hero__heading--inverted');

    this.phrases = [];
    this.currentPhraseIndex = 0;
    this.currentCharIndex = 0;
    this.isDeleting = false;
    this.typingSpeed = 100;

    this.init();
  }

  init() {
    this.initTypewriter();
    this.initScrollButton();
    this.createTextMask();
  }

  initTypewriter() {
    if (!this.typewriterElement) return;

    const phrasesData = this.typewriterElement.dataset.phrases;
    if (!phrasesData) return;

    this.phrases = phrasesData.split('|').filter((p) => p.trim());
    this.typingSpeed = parseInt(this.typewriterElement.dataset.speed) || 100;

    if (this.phrases.length > 0) {
      this.typeNextChar();
    }
  }

  typeNextChar() {
    const currentPhrase = this.phrases[this.currentPhraseIndex];

    if (this.isDeleting) {
      // Delete character
      this.currentCharIndex--;
      this.typewriterElement.textContent = currentPhrase.substring(0, this.currentCharIndex);

      if (this.currentCharIndex === 0) {
        this.isDeleting = false;
        this.currentPhraseIndex = (this.currentPhraseIndex + 1) % this.phrases.length;
        setTimeout(() => this.typeNextChar(), 500);
        this.updateTextMask();
        return;
      }
    } else {
      // Type character
      this.currentCharIndex++;
      this.typewriterElement.textContent = currentPhrase.substring(0, this.currentCharIndex);

      if (this.currentCharIndex === currentPhrase.length) {
        // Pause before deleting
        setTimeout(() => {
          this.isDeleting = true;
          this.typeNextChar();
        }, 2000);
        this.updateTextMask();
        return;
      }
    }

    this.updateTextMask();

    const speed = this.isDeleting ? this.typingSpeed / 2 : this.typingSpeed;
    setTimeout(() => this.typeNextChar(), speed);
  }

  initScrollButton() {
    if (!this.scrollButton) return;

    this.scrollButton.addEventListener('click', () => {
      const heroHeight = this.container.offsetHeight;
      window.scrollTo({
        top: heroHeight,
        behavior: 'smooth',
      });
    });
  }

  createTextMask() {
    if (!this.headingElement) return;

    this.updateTextMask();

    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => this.updateTextMask(), 100);
    });
  }

  updateTextMask() {
    if (!this.headingElement) return;

    const heading = this.headingElement;
    const rect = heading.getBoundingClientRect();
    const containerRect = this.container.getBoundingClientRect();

    const styles = window.getComputedStyle(heading);
    const fontSize = styles.fontSize;
    const fontFamily = styles.fontFamily;
    const fontWeight = styles.fontWeight;
    const textContent = heading.textContent;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${containerRect.width}" height="${
      containerRect.height
    }">
  <defs>
    <mask id="text-mask-${this.sectionId}">
      <rect width="100%" height="100%" fill="black"/>
      <text 
        x="${rect.left - containerRect.left}" 
        y="${rect.top - containerRect.top + rect.height * 0.75}" 
        font-family="${fontFamily}" 
        font-size="${fontSize}" 
        font-weight="${fontWeight}"
        fill="white"
        style="letter-spacing: -0.03em;"
      >${textContent}</text>
    </mask>
  </defs>
</svg>`;

    const encoded = btoa(unescape(encodeURIComponent(svg)));
    const maskUrl = `url('data:image/svg+xml;base64,${encoded}')`;

    this.container.style.setProperty('--text-mask', maskUrl);
  }
}

// Initialize all modern hero sliders on page
document.addEventListener('DOMContentLoaded', () => {
  const heroContainers = document.querySelectorAll('.modern-hero');
  heroContainers.forEach((container) => {
    new ModernHeroSlider(container);
  });
});

// Re-initialize on section load (Shopify theme editor)
if (window.Shopify && window.Shopify.designMode) {
  document.addEventListener('shopify:section:load', (event) => {
    const container = event.target.querySelector('.modern-hero');
    if (container) {
      new ModernHeroSlider(container);
    }
  });
}
