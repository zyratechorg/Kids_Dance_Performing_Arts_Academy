// GSAP ScrollTrigger Animation Sequences
document.addEventListener('DOMContentLoaded', () => {
  // Gracefully handle if GSAP CDN fails to load
  if (typeof gsap === 'undefined') {
    console.warn('GSAP is not loaded. Falling back to default CSS transitions.');
    
    // Add standard CSS-driven fade-ins as fallback
    const animatedElements = document.querySelectorAll('.gsap-fade-up, .gsap-reveal');
    animatedElements.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
    return;
  }

  // Register ScrollTrigger plugin
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // 1. Hero Spotlight & Text Reveals
  gsap.from('.hero-title', {
    duration: 1,
    y: 40,
    opacity: 0,
    ease: 'power3.out'
  });

  gsap.from('.hero-subtitle', {
    duration: 1,
    y: 30,
    opacity: 0,
    delay: 0.3,
    ease: 'power3.out'
  });

  gsap.from('.hero-cta-group', {
    duration: 1,
    y: 20,
    opacity: 0,
    delay: 0.5,
    ease: 'power3.out'
  });

  gsap.from('.hero-spotlight', {
    duration: 2,
    opacity: 0,
    scale: 0.5,
    ease: 'elastic.out(1, 0.75)',
    delay: 0.6
  });

  // 2. Section Fade-ups Staggers (Programs, Instructors, Trust cards) - Vanilla JS Scroll Reveal
  const sectionsToAnimate = ['.program-card', '.trust-card', '.instructor-card', '.blog-card', '.pricing-card'];
  const elementsToReveal = [];
  
  sectionsToAnimate.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      elementsToReveal.push(el);
      // Set initial styles
      el.style.opacity = '0';
      el.style.transform = 'translateY(40px)';
      el.style.transition = 'opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });
  });

  const scrollRevealHandler = () => {
    const triggerThreshold = window.innerHeight * 0.92;
    elementsToReveal.forEach((el, index) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < triggerThreshold) {
        // Subtle stagger effect for elements visible at the same scroll moment
        const cardRow = el.closest('.row');
        let delay = 0;
        if (cardRow) {
          const rowCards = Array.from(cardRow.querySelectorAll('.program-card, .trust-card, .instructor-card, .blog-card, .pricing-card'));
          const itemIdx = rowCards.indexOf(el);
          if (itemIdx > 0) {
            delay = itemIdx * 0.1;
          }
        }
        
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, delay * 1000);
      }
    });
  };

  window.addEventListener('scroll', scrollRevealHandler);
  window.addEventListener('resize', scrollRevealHandler);
  // Run checks immediately to reveal elements already above scroll trigger fold
  setTimeout(scrollRevealHandler, 100);
  window.addEventListener('load', scrollRevealHandler);

  // 3. Stage Light Reveal effect for highlights
  const spotlightSection = document.querySelector('.stage-light-reveal');
  if (spotlightSection) {
    gsap.from('.stage-light-spot', {
      scrollTrigger: {
        trigger: spotlightSection,
        start: 'top 70%'
      },
      duration: 1.5,
      x: -150,
      opacity: 0,
      ease: 'power3.out'
    });
  }

  // 4. Smooth Counter Animators
  const countElements = document.querySelectorAll('.counter-val');
  if (countElements.length > 0) {
    countElements.forEach(el => {
      const targetVal = parseInt(el.getAttribute('data-target')) || 0;
      
      gsap.fromTo(el, 
        { textContent: 0 },
        {
          textContent: targetVal,
          duration: 2,
          ease: 'power1.out',
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none'
          },
          onUpdate: function() {
            // Re-append the plus sign if needed
            if (el.innerHTML.indexOf('+') === -1 && targetVal > 0) {
              // Add formatting or check structure
            }
          }
        }
      );
    });
  }

  // 5. Timeline animation
  const timelineItems = document.querySelectorAll('.timeline-item');
  if (timelineItems.length > 0) {
    timelineItems.forEach(item => {
      const isLeft = item.classList.contains('left');
      gsap.from(item.querySelector('.timeline-content'), {
        scrollTrigger: {
          trigger: item,
          start: 'top 85%'
        },
        duration: 0.8,
        x: isLeft ? -50 : 50,
        opacity: 0,
        ease: 'power2.out'
      });

      gsap.from(item.querySelector('.timeline-dot'), {
        scrollTrigger: {
          trigger: item,
          start: 'top 85%'
        },
        duration: 0.5,
        scale: 0,
        ease: 'back.out(1.7)'
      });
    });
  }

  // 6. Image Reveal animation
  const revealImages = document.querySelectorAll('.img-reveal-container');
  if (revealImages.length > 0) {
    revealImages.forEach(container => {
      const img = container.querySelector('img');
      const overlay = container.querySelector('.reveal-overlay');
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 80%'
        }
      });

      if (overlay) {
        tl.to(overlay, {
          duration: 0.6,
          width: '100%',
          ease: 'power2.inOut'
        }).to(overlay, {
          duration: 0.6,
          left: '100%',
          ease: 'power2.inOut'
        });
      }

      tl.from(img, {
        duration: 0.8,
        scale: 1.1,
        opacity: 0,
        ease: 'power2.out'
      }, '-=0.6');
    });
  }

  // Refresh ScrollTrigger positions once images/fonts are fully loaded to prevent offset bugs
  window.addEventListener('load', () => {
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  });
});
