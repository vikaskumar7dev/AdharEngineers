/**
* Template Name: Selecao - v4.10.0
* Template URL: https://bootstrapmade.com/selecao-bootstrap-template/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/
(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  /**
   * Easy on scroll event listener 
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  /**
   * Navbar links active state on scroll
   */
  let navbarlinks = select('#navbar .scrollto', true)
  const navbarlinksActive = () => {
    let position = window.scrollY + 200
    navbarlinks.forEach(navbarlink => {
      if (!navbarlink.hash) return
      let section = select(navbarlink.hash)
      if (!section) return
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        navbarlink.classList.add('active')
      } else {
        navbarlink.classList.remove('active')
      }
    })
  }
  window.addEventListener('load', navbarlinksActive)
  onscroll(document, navbarlinksActive)

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let header = select('#header')
    let offset = header.offsetHeight

    let elementPos = select(el).offsetTop
    window.scrollTo({
      top: elementPos - offset,
      behavior: 'smooth'
    })
  }

  /**
   * Toggle .header-scrolled class to #header when page is scrolled
   */
  let selectHeader = select('#header')
  if (selectHeader) {
    const headerScrolled = () => {
      if (window.scrollY > 100) {
        selectHeader.classList.add('header-scrolled')
      } else {
        selectHeader.classList.remove('header-scrolled')
      }
    }
    window.addEventListener('load', headerScrolled)
    onscroll(document, headerScrolled)
  }

  /**
   * Back to top button
   */
  let backtotop = select('.back-to-top')
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add('active')
      } else {
        backtotop.classList.remove('active')
      }
    }
    window.addEventListener('load', toggleBacktotop)
    onscroll(document, toggleBacktotop)
  }

  /**
   * Mobile nav toggle
   */
  on('click', '.mobile-nav-toggle', function(e) {
    select('#navbar').classList.toggle('navbar-mobile')
    this.classList.toggle('bi-list')
    this.classList.toggle('bi-x')
  })

  /**
   * Mobile nav dropdowns activate
   */
  on('click', '.navbar .dropdown > a', function(e) {
    if (select('#navbar').classList.contains('navbar-mobile')) {
      e.preventDefault()
      this.nextElementSibling.classList.toggle('dropdown-active')
    }
  }, true)

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on('click', '.scrollto', function(e) {
    if (select(this.hash)) {
      e.preventDefault()

      let navbar = select('#navbar')
      if (navbar.classList.contains('navbar-mobile')) {
        navbar.classList.remove('navbar-mobile')
        let navbarToggle = select('.mobile-nav-toggle')
        navbarToggle.classList.toggle('bi-list')
        navbarToggle.classList.toggle('bi-x')
      }
      scrollto(this.hash)
    }
  }, true)

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash)
      }
    }
  });

  /**
   * Porfolio isotope and filter
   */
  window.addEventListener('load', () => {
    let portfolioContainer = select('.portfolio-container');
    if (portfolioContainer) {
      let portfolioIsotope = new Isotope(portfolioContainer, {
        itemSelector: '.portfolio-item',
      });

      let portfolioFilters = select('#portfolio-flters li', true);

      on('click', '#portfolio-flters li', function(e) {
        e.preventDefault();
        portfolioFilters.forEach(function(el) {
          el.classList.remove('filter-active');
        });
        this.classList.add('filter-active');

        portfolioIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        portfolioIsotope.on('arrangeComplete', function() {
          AOS.refresh()
        });
      }, true);
    }

  });

  /**
   * Initiate portfolio lightbox 
   */
  const portfolioLightbox = GLightbox({
    selector: '.portfolio-lightbox'
  });

  /**
   * Portfolio details slider
   */
  new Swiper('.portfolio-details-slider', {
    speed: 400,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Testimonials slider
   */
  new Swiper('.testimonials-slider', {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    },
    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 20
      },

      1200: {
        slidesPerView: 3,
        spaceBetween: 20
      }
    }
  });

  /**
   * Animation on scroll
   */
  window.addEventListener('load', () => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    })
  });

  /**
   * Addon: Scroll Progress Bar
   */
  const progressBar = document.createElement('div');
  progressBar.style.position = 'fixed';
  progressBar.style.top = '0';
  progressBar.style.left = '0';
  progressBar.style.width = '0%';
  progressBar.style.height = '4px';
  progressBar.style.background = 'linear-gradient(to right, #38bdf8, #3b82f6)';
  progressBar.style.zIndex = '99999';
  progressBar.style.transition = 'width 0.1s ease';
  document.body.appendChild(progressBar);

  onscroll(document, () => {
    const scrollPx = document.documentElement.scrollTop;
    const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = `${(scrollPx / winHeightPx) * 100}%`;
    progressBar.style.width = scrolled;
  });

  /**
   * Addon: Custom Magic Cursor (Desktop only)
   */
  if (!window.matchMedia("(pointer: coarse)").matches) {
    const cursorDot = document.createElement('div');
    const cursorOutline = document.createElement('div');
    
    cursorDot.classList.add('custom-cursor-dot');
    cursorOutline.classList.add('custom-cursor-outline');
    
    const cursorStyle = document.createElement('style');
    cursorStyle.innerHTML = `
      .custom-cursor-dot {
        width: 8px;
        height: 8px;
        background-color: #3b82f6;
        border-radius: 50%;
        position: fixed;
        top: 0;
        left: 0;
        transform: translate(-50%, -50%);
        z-index: 100000;
        pointer-events: none;
      }
      .custom-cursor-outline {
        width: 40px;
        height: 40px;
        border: 2px solid rgba(59, 130, 246, 0.5);
        border-radius: 50%;
        position: fixed;
        top: 0;
        left: 0;
        transform: translate(-50%, -50%);
        z-index: 99999;
        pointer-events: none;
        transition: width 0.2s, height 0.2s, background-color 0.2s, border-color 0.2s;
      }
      body {
        cursor: none;
      }
      a, button, input, textarea, select, .portfolio-lightbox {
        cursor: none !important;
      }
    `;
    document.head.appendChild(cursorStyle);
    document.body.appendChild(cursorDot);
    document.body.appendChild(cursorOutline);

    window.addEventListener('mousemove', (e) => {
      const posX = e.clientX;
      const posY = e.clientY;
      
      cursorDot.style.left = `${posX}px`;
      cursorDot.style.top = `${posY}px`;
      
      cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
      }, { duration: 500, fill: "forwards" });
    });

    // Make sure dynamically matched elements are covered by using event delegation on body
    document.body.addEventListener('mouseover', (e) => {
      const target = e.target;
      if (target.closest('a, button, input, textarea, .portfolio-wrap, .portfolio-lightbox')) {
        cursorOutline.style.width = '60px';
        cursorOutline.style.height = '60px';
        cursorOutline.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
        cursorOutline.style.borderColor = 'transparent';
      }
    });

    document.body.addEventListener('mouseout', (e) => {
      const target = e.target;
      if (target.closest('a, button, input, textarea, .portfolio-wrap, .portfolio-lightbox')) {
        cursorOutline.style.width = '40px';
        cursorOutline.style.height = '40px';
        cursorOutline.style.backgroundColor = 'transparent';
        cursorOutline.style.borderColor = 'rgba(59, 130, 246, 0.5)';
      }
    });
  }

  /**
   * Addon: Ripple Effect for Interactive Elements
   */
  document.body.addEventListener('mousedown', function(e) {
    const target = e.target.closest('.nav-link, .btn, button, .carousel-control-prev, .carousel-control-next, .portfolio-lightbox');
    if (!target) return;
    
    target.style.position = target.style.position === 'static' || !target.style.position ? 'relative' : target.style.position;
    target.style.overflow = 'hidden';
    
    const circle = document.createElement('span');
    const diameter = Math.max(target.clientWidth, target.clientHeight);
    const radius = diameter / 2;
    
    const rect = target.getBoundingClientRect();
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.style.position = 'absolute';
    circle.style.borderRadius = '50%';
    circle.style.backgroundColor = 'rgba(255, 255, 255, 0.4)';
    circle.style.transform = 'scale(0)';
    circle.style.animation = 'ripple-anim 0.6s linear';
    circle.style.pointerEvents = 'none';
    
    let styleEl = document.getElementById('ripple-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'ripple-style';
      styleEl.innerHTML = `
        @keyframes ripple-anim {
          to { transform: scale(4); opacity: 0; }
        }
      `;
      document.head.appendChild(styleEl);
    }
    
    const existingRipple = target.querySelector('.ripple');
    if (existingRipple) existingRipple.remove();
    
    circle.classList.add('ripple');
    target.appendChild(circle);
    
    // Cleanup
    setTimeout(() => {
      if(circle && circle.parentNode) {
        circle.remove();
      }
    }, 600);
  });

  /**
   * Addon: Page Premium Preloader
   */
  const preloaderStyle = document.createElement('style');
  preloaderStyle.innerHTML = `
    #premium-preloader {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: #0f172a;
      z-index: 999999;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: opacity 0.6s ease, visibility 0.6s ease;
    }
    .spinner-premium {
      width: 60px;
      height: 60px;
      border: 4px solid rgba(56, 189, 248, 0.1);
      border-radius: 50%;
      border-top-color: #38bdf8;
      animation: spin-premium 1s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite;
    }
    .spinner-premium-inner {
      width: 40px;
      height: 40px;
      border: 4px solid rgba(59, 130, 246, 0.1);
      border-radius: 50%;
      border-top-color: #3b82f6;
      animation: spin-premium-reverse 0.7s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite reverse;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
    @keyframes spin-premium {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes spin-premium-reverse {
      0% { transform: translate(-50%, -50%) rotate(0deg); }
      100% { transform: translate(-50%, -50%) rotate(360deg); }
    }
  `;
  document.head.appendChild(preloaderStyle);
  
  const preloaderDiv = document.createElement('div');
  preloaderDiv.id = 'premium-preloader';
  const spinnerContainer = document.createElement('div');
  spinnerContainer.style.position = 'relative';
  
  const spinnerDiv = document.createElement('div');
  spinnerDiv.className = 'spinner-premium';
  
  const spinnerInner = document.createElement('div');
  spinnerInner.className = 'spinner-premium-inner';
  
  spinnerContainer.appendChild(spinnerDiv);
  spinnerContainer.appendChild(spinnerInner);
  preloaderDiv.appendChild(spinnerContainer);
  document.body.appendChild(preloaderDiv);

  window.addEventListener('load', () => {
    preloaderDiv.style.opacity = '0';
    preloaderDiv.style.visibility = 'hidden';
    setTimeout(() => preloaderDiv.remove(), 600);
  });

  /**
   * Addon: Parallax effect for Hero Background
   */
  window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    document.querySelectorAll('.carousel-item').forEach(item => {
      if (scrollPosition < window.innerHeight) {
        item.style.backgroundPosition = 'center ' + (scrollPosition * 0.4) + 'px';
      }
    });
  });

  /**
   * Addon: Subtle 3D Tilt Effect on Portfolio Cards
   */
  document.body.addEventListener('mousemove', (e) => {
    const target = e.target.closest('.portfolio-wrap');
    if (!target) return;
    
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xOffset = (x / rect.width - 0.5) * 20; // max 10 deg
    const yOffset = (y / rect.height - 0.5) * -20; // max 10 deg
    
    target.style.transform = 'perspective(1000px) rotateY(' + xOffset + 'deg) rotateX(' + yOffset + 'deg) scale3d(1.02, 1.02, 1.02)';
    target.style.transition = 'none';
  });

  document.body.addEventListener('mouseout', (e) => {
    const target = e.target.closest('.portfolio-wrap');
    if (!target) return;
    target.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)';
    target.style.transition = 'transform 0.5s ease';
  });

  /**
   * Addon: Dynamic Greeting in Console
   */
  console.log("%c 🚀 Welcome to Demo Engineering! ", "background: #0f172a; color: #38bdf8; font-size: 20px; font-weight: bold; padding: 10px; border-radius: 5px;");

})()