// Contact and Concierge Manager for VIARO® Immersive

export class ContactManager {
  constructor() {
    this.newsletterForm = document.getElementById('newsletter-form');
    this.initEvents();
  }

  initEvents() {
    // Newsletter Submit Event
    if (this.newsletterForm) {
      this.newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = this.newsletterForm.querySelector('input[type="email"]');
        if (emailInput && emailInput.value) {
          console.log(`[Newsletter] Subscribed email: ${emailInput.value}`);
          alert(`Thank you. ${emailInput.value} has been subscribed to the VIARO® editorial mailing list.`);
          emailInput.value = '';
        }
      });
    }

    // Scroll to section helpers for links
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetSection = link.getAttribute('href');
        this.scrollToProgress(targetSection);
      });
    });

    const logo = document.getElementById('home-nav-logo');
    if (logo) {
      logo.addEventListener('click', (e) => {
        e.preventDefault();
        this.scrollToProgress('#hero');
      });
    }
  }

  /**
   * Scroll window to mapped waypoint offsets when links are clicked
   */
  scrollToProgress(section) {
    let targetProgress = 0;

    switch (section) {
      case '#hero':
        targetProgress = 0.0;
        break;
      case '#men':
        targetProgress = 0.32;
        break;
      case '#women':
        targetProgress = 0.62;
        break;
      case '#catalog':
        targetProgress = 0.82;
        break;
      case '#about':
        targetProgress = 0.98;
        break;
      default:
        targetProgress = 0.0;
    }

    // Calculate window scroll position based on container height
    const container = document.querySelector('.scroll-container');
    if (container) {
      const scrollHeight = container.clientHeight - window.innerHeight;
      const targetScroll = targetProgress * scrollHeight;
      
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth'
      });
    }
  }
}
