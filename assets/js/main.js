/**
* Template Name: Mentor
* Template URL: https://bootstrapmade.com/mentor-free-education-bootstrap-theme/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    // Toggle 'scrolled' class for background/blur transition
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  // Ensure content isn't hidden behind fixed header: set top padding on body equal to header height
  function adjustBodyPaddingForHeader() {
    const header = document.querySelector('#header');
    const body = document.querySelector('body');
    if (!header || !body) return;
    // compute height including margins
    const headerHeight = header.offsetHeight;
    // Only set padding-top if header is fixed (we made it fixed in CSS)
    body.style.paddingTop = headerHeight + 'px';
  }

  window.addEventListener('load', adjustBodyPaddingForHeader);
  window.addEventListener('resize', adjustBodyPaddingForHeader);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

})();
const colorMap = {
      dosen:      { band: 'linear-gradient(90deg,#1a3a1a,#e85d04)', badge: '#fff3e8', badgeText: '#c44d02', btn: 'linear-gradient(135deg,#1a3a1a,#e85d04)', initials: 'linear-gradient(135deg,#1a3a1a,#e85d04)' },
      kosma:      { band: 'linear-gradient(90deg,#1a3a1a,#2d5a2d)', badge: '#eef3ee', badgeText: '#1a3a1a', btn: 'linear-gradient(135deg,#1a3a1a,#2d5a2d)', initials: 'linear-gradient(135deg,#1a3a1a,#2d5a2d)' },
      wakosma:    { band: 'linear-gradient(90deg,#2d6e40,#1a3a1a)', badge: '#d1fae5', badgeText: '#065f46', btn: 'linear-gradient(135deg,#2d6e40,#1a3a1a)', initials: 'linear-gradient(135deg,#2d6e40,#1a3a1a)' },
      bendahara:  { band: 'linear-gradient(90deg,#e85d04,#f97316)', badge: '#fff3e8', badgeText: '#c44d02', btn: 'linear-gradient(135deg,#e85d04,#f97316)', initials: 'linear-gradient(135deg,#e85d04,#f97316)' },
      sekretaris: { band: 'linear-gradient(90deg,#d97706,#f59e0b)', badge: '#fef9c3', badgeText: '#92400e', btn: 'linear-gradient(135deg,#d97706,#f59e0b)', initials: 'linear-gradient(135deg,#d97706,#f59e0b)' },
    };

    function openModal(name, jabatan, type, initials, nim, status, kontakHref, colorType) {
      const c = colorMap[colorType] || colorMap.dosen;
      document.getElementById('modalBand').style.background      = c.band;
      document.getElementById('modalInitials').style.background  = c.initials;
      document.getElementById('modalInitials').textContent       = initials;
      document.getElementById('modalBadge').textContent          = jabatan;
      document.getElementById('modalBadge').style.background     = c.badge;
      document.getElementById('modalBadge').style.color          = c.badgeText;
      document.getElementById('modalName').textContent           = name;
      document.getElementById('modalNim').textContent            = nim;
      document.getElementById('modalStatus').textContent         = status;
      const btn = document.getElementById('modalContact');
      btn.href = kontakHref;
      btn.style.background = c.btn;

      const overlay = document.getElementById('modalOverlay');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';

      const card = document.getElementById('modalCard');
      card.style.animation = 'none';
      card.offsetHeight;
      card.style.animation = '';
    }

    function closeModal() {
      document.getElementById('modalOverlay').classList.remove('active');
      document.body.style.overflow = '';
    }

    function closeModalOutside(e) {
      if (e.target === document.getElementById('modalOverlay')) closeModal();
    }

    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });