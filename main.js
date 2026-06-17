/**
 * Jain Associates — Core Javascript Engine
 * Implementation of premium transitions, panel toggles, calculators,
 * sliders, form actions, and stats counters using Vanilla JS and GSAP.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // ==================== 1. PREMIUM LOADER DISMISSAL ====================
  const loader = document.getElementById('loader');
  if (loader) {
    const dismissLoader = () => {
      loader.classList.add('fade-out');
      setTimeout(() => {
        loader.style.display = 'none';
        
        // Trigger GSAP animations if GSAP is loaded
        if (typeof gsap !== 'undefined') {
          triggerHeroAnimations();
        }
      }, 800); // 800ms fade duration
    };

    window.addEventListener('load', dismissLoader);
    
    // Fallback: dismiss after 2.0 seconds in case assets load slowly
    setTimeout(dismissLoader, 2000);
  }

  // ==================== 2. MOBILE DRAWER NAVIGATION ====================
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileClose = document.getElementById('mobile-close');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav__link');

  const openMobileMenu = () => {
    if (mobileNav) {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden'; // Lock background scroll
    }
  };

  const closeMobileMenu = () => {
    if (mobileNav) {
      mobileNav.classList.remove('open');
      document.body.style.overflow = ''; // Restore background scroll
    }
  };

  if (mobileToggle) {
    mobileToggle.addEventListener('click', openMobileMenu);
  }

  if (mobileClose) {
    mobileClose.addEventListener('click', closeMobileMenu);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close drawer if user clicks outside of it on the overlay space
  document.addEventListener('click', (e) => {
    if (mobileNav && mobileNav.classList.contains('open')) {
      if (!mobileNav.contains(e.target) && !mobileToggle.contains(e.target)) {
        closeMobileMenu();
      }
    }
  });

  // ==================== 3. STICKY NAV ACTIONS ====================
  const header = document.getElementById('main-header');
  const stickyThreshold = 40; // Sticky after scrolling Row 1 (Utility Nav)

  const handleScroll = () => {
    if (header) {
      if (window.scrollY > stickyThreshold) {
        header.classList.add('sticky');
      } else {
        header.classList.remove('sticky');
      }
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Check immediately on load

  // ==================== 4. GSAP & SCROLLTRIGGER ANIMATIONS ====================
  const triggerHeroAnimations = () => {
    // Reveal Hero typography line by line
    gsap.from('.js-reveal-title', {
      duration: 1.2,
      y: 50,
      opacity: 0,
      ease: 'power4.out',
      stagger: 0.2
    });

    // Fade in supporting copy and buttons
    gsap.from('.hero__lead, .hero__actions, .hero__trust', {
      duration: 1.2,
      opacity: 0,
      y: 20,
      ease: 'power3.out',
      delay: 0.4,
      stagger: 0.15
    });

    // Reveal Hero Image
    gsap.from('.hero__image-panel', {
      duration: 1.5,
      x: 60,
      opacity: 0,
      ease: 'power4.out',
      delay: 0.2
    });
  };

  // Scroll Triggered reveals for other panels
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Scroll Panel reveals
    gsap.utils.toArray('.js-scroll-panel').forEach(panel => {
      gsap.from(panel, {
        scrollTrigger: {
          trigger: panel,
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        duration: 1,
        y: 40,
        opacity: 0,
        ease: 'power3.out'
      });
    });

    // Asymmetric reveals in About and Founder sections
    gsap.from('.about__img-container', {
      scrollTrigger: {
        trigger: '.about',
        start: 'top 75%'
      },
      duration: 1.2,
      x: 50,
      opacity: 0,
      ease: 'power3.out'
    });

    gsap.from('.founder__frame', {
      scrollTrigger: {
        trigger: '.founder',
        start: 'top 75%'
      },
      duration: 1.2,
      x: -50,
      opacity: 0,
      ease: 'power3.out'
    });
  }

  // ==================== 5. MOUSE PARALLAX ON HERO FRAME ====================
  const parallaxContainer = document.querySelector('.js-mouse-parallax');
  if (parallaxContainer) {
    document.addEventListener('mousemove', (e) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      const mouseX = e.clientX - width / 2;
      const mouseY = e.clientY - height / 2;
      
      // Calculate shifts (max 15px translation)
      const moveX = (mouseX / width) * 20;
      const moveY = (mouseY / height) * 20;

      if (typeof gsap !== 'undefined') {
        gsap.to(parallaxContainer, {
          x: moveX,
          y: moveY,
          duration: 0.6,
          ease: 'power2.out'
        });
      } else {
        parallaxContainer.style.transform = `translate(${moveX}px, ${moveY}px)`;
      }
    });
  }

  // ==================== 6. FLOATING QUICK CONSULTATION WIDGET ====================
  const floatingWidget = document.getElementById('floating-consult-widget');
  const widgetToggle = document.getElementById('widget-toggle');
  const widgetForm = document.getElementById('widget-form');
  const wFeedback = document.getElementById('w-feedback');

  if (widgetToggle && floatingWidget) {
    widgetToggle.addEventListener('click', () => {
      floatingWidget.classList.toggle('open');
    });

    // Close widget if user clicks outside of it
    document.addEventListener('click', (e) => {
      if (floatingWidget.classList.contains('open')) {
        if (!floatingWidget.contains(e.target)) {
          floatingWidget.classList.remove('open');
        }
      }
    });
  }

  if (widgetForm && wFeedback) {
    widgetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('w-name').value.trim();
      const phone = document.getElementById('w-phone').value.trim();
      const service = document.getElementById('w-service').value;

      wFeedback.textContent = 'Routing securely to partner...';
      wFeedback.classList.remove('hidden');

      setTimeout(() => {
        wFeedback.textContent = 'Coordinates Filed. An Advisor will contact you shortly.';
        widgetForm.reset();
        setTimeout(() => {
          wFeedback.classList.add('hidden');
          floatingWidget.classList.remove('open');
        }, 2500);
      }, 1500);
    });
  }

  // ==================== 7. TESTIMONIALS SLIDER ====================
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  let currentSlide = 0;
  let slideInterval;

  const showSlide = (n) => {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    
    currentSlide = (n + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) {
      dots[currentSlide].classList.add('active');
    }
  };

  const nextSlide = () => {
    showSlide(currentSlide + 1);
  };

  const prevSlide = () => {
    showSlide(currentSlide - 1);
  };

  const startAutoSlide = () => {
    stopAutoSlide();
    slideInterval = setInterval(nextSlide, 7000); // 7 seconds luxury pacing
  };

  const stopAutoSlide = () => {
    if (slideInterval) {
      clearInterval(slideInterval);
    }
  };

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      startAutoSlide();
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', function() {
      const target = parseInt(this.dataset.slide, 10);
      showSlide(target);
      startAutoSlide();
    });
  });

  if (slides.length > 0) {
    startAutoSlide();
  }

  // ==================== 8. ACCORDION (FAQ MODULE) ====================
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');

    if (trigger && content) {
      trigger.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all other FAQs
        faqItems.forEach(faq => {
          faq.classList.remove('active');
          const c = faq.querySelector('.faq-content');
          const t = faq.querySelector('.faq-trigger');
          if (c) c.style.maxHeight = null;
          if (t) t.setAttribute('aria-expanded', 'false');
        });

        // Toggle current FAQ
        if (!isActive) {
          item.classList.add('active');
          trigger.setAttribute('aria-expanded', 'true');
          content.style.maxHeight = content.scrollHeight + 'px';
        } else {
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });

  // ==================== 9. TAX CALCULATOR CONTROLS ====================
  const calcTabs = document.querySelectorAll('.folder-tab');
  const gstSection = document.getElementById('calc-gst-section');
  const corpSection = document.getElementById('calc-corp-section');

  calcTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      calcTabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      const calcTarget = this.dataset.calc;
      if (calcTarget === 'gst') {
        gstSection.classList.remove('hidden');
        corpSection.classList.add('hidden');
      } else {
        gstSection.classList.add('hidden');
        corpSection.classList.remove('hidden');
      }
    });
  });

  // Indian Currency Formatting Standard: e.g., 25,00,000 instead of 2,500,000
  const formatINR = (num) => {
    const rounded = Math.round(num);
    const str = rounded.toString();
    if (str.length <= 3) return `₹${str}`;
    
    let lastThree = str.substring(str.length - 3);
    const otherNumbers = str.substring(0, str.length - 3);
    const formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree;
    return `₹${formatted}`;
  };

  // GST Calculation Logic
  const calcGstBtn = document.getElementById('btn-calc-gst');
  if (calcGstBtn) {
    calcGstBtn.addEventListener('click', () => {
      const revenue = parseFloat(document.getElementById('input-revenue').value) || 0;
      const rate = parseFloat(document.getElementById('input-gst-rate').value) || 0;
      const itc = parseFloat(document.getElementById('input-itc').value) || 0;

      const grossGst = revenue * rate;
      const netGst = Math.max(0, grossGst - itc);

      document.getElementById('val-gross-gst').textContent = formatINR(grossGst);
      document.getElementById('val-itc').textContent = `- ${formatINR(itc)}`;
      document.getElementById('val-net-gst').textContent = formatINR(netGst);
    });
  }

  // Corporate Tax Calculation Logic
  const calcCorpBtn = document.getElementById('btn-calc-corp');
  if (calcCorpBtn) {
    calcCorpBtn.addEventListener('click', () => {
      const profit = parseFloat(document.getElementById('input-profit').value) || 0;
      const rate = parseFloat(document.getElementById('input-corp-type').value) || 0;

      const baseTax = profit * rate;
      const cess = baseTax * 0.04; // 4% Health & Education Cess
      const totalTax = baseTax + cess;

      document.getElementById('val-base-tax').textContent = formatINR(baseTax);
      document.getElementById('val-cess-tax').textContent = formatINR(cess);
      document.getElementById('val-total-corp').textContent = formatINR(totalTax);
    });
  }

  // ==================== 10. VIEWPORT RUNNING COUNTERS ====================
  const counterElements = document.querySelectorAll('[data-count]');
  const countDuration = 2000; // Total count duration in ms

  const startCounting = (el) => {
    const target = parseFloat(el.dataset.count);
    const start = 0;
    const startTime = performance.now();

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / countDuration, 1);
      
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(start + (target - start) * easeOut);
      
      if (target >= 1000) {
        el.textContent = currentValue.toLocaleString('en-IN');
      } else {
        el.textContent = currentValue;
      }

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        if (target >= 1000) {
          el.textContent = target.toLocaleString('en-IN');
        } else {
          el.textContent = target;
        }
      }
    };

    requestAnimationFrame(step);
  };

  // Intersection Observer to fire counting when stats section enters screen
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startCounting(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counterElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if IntersectionObserver is unsupported
    counterElements.forEach(el => {
      const target = parseFloat(el.dataset.count);
      el.textContent = target >= 1000 ? target.toLocaleString('en-IN') : target;
    });
  }

  // ==================== 11. SECURE ENQUIRY FORM DISPATCHER ====================
  const enquiryForm = document.getElementById('enquiry-form');
  const formFeedback = document.getElementById('form-feedback');

  if (enquiryForm && formFeedback) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('client-name').value.trim();
      const email = document.getElementById('client-email').value.trim();
      const phone = document.getElementById('client-phone').value.trim();
      
      if (!name || !email || !phone) {
        showFeedback('Please fill out all mandatory credentials.', 'error');
        return;
      }

      // Simulation of secure database filing and direct partner routing
      showFeedback('Verifying secure pipeline and routing to Senior Partner...', 'success');

      setTimeout(() => {
        showFeedback('Counsel Request Lodged Safely. A Senior Partner will contact you within 2 business hours.', 'success');
        enquiryForm.reset();
      }, 1800);
    });
  }

  const showFeedback = (message, type) => {
    if (formFeedback) {
      formFeedback.textContent = message;
      formFeedback.className = `form-feedback ${type}`;
      formFeedback.classList.remove('hidden');
    }
  };

  // ==================== 12. FOOTER BOARD BRIEFING SUBSCRIPTION ====================
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterFeedback = document.getElementById('newsletter-feedback');

  if (newsletterForm && newsletterFeedback) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = document.getElementById('newsletter-email').value.trim();
      if (!email) return;

      newsletterFeedback.textContent = 'Registering secure board briefing credentials...';
      newsletterFeedback.classList.remove('hidden');

      setTimeout(() => {
        newsletterFeedback.textContent = 'Enrolled successfully. Welcome to our briefings.';
        newsletterForm.reset();
      }, 1200);
    });
  }

  // ==================== 13. MEGA MENU DATA LINKING ====================
  const megaLinks = document.querySelectorAll('.mega-menu__item-link');
  megaLinks.forEach(link => {
    link.addEventListener('click', function() {
      const tabTarget = this.dataset.tab;
      const targetSection = document.getElementById('services');
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }

      // Highlight target service card
      const serviceCards = document.querySelectorAll('.service-panel-card');
      serviceCards.forEach(card => {
        card.style.borderColor = '';
        card.style.transform = '';
        if (card.dataset.service === tabTarget) {
          card.style.borderColor = '#C5A059';
          card.style.transform = 'translateY(-5px)';
          setTimeout(() => {
            card.style.borderColor = '';
            card.style.transform = '';
          }, 3000);
        }
      });
    });
  });

});
