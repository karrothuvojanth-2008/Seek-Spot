/**
 * FindIt – Smart Campus Lost and Found Management System
 * Navigation Controller: Mobile Navigation, Sidebar Drawer & Active Links
 * College Project Frontend
 */

'use strict';

const FindItNavigation = {
  init() {
    this.initMobileNavbar();
    this.initDashboardSidebar();
    this.highlightActiveLinks();
  },

  /**
   * Mobile Public Navbar Toggle
   */
  initMobileNavbar() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (!mobileToggle || !navMenu) return;

    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!isExpanded));
      navMenu.classList.toggle('open');
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') &&
          !navMenu.contains(e.target) &&
          !mobileToggle.contains(e.target)) {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  },

  /**
   * Dashboard Sidebar Toggle (Student & Admin Portals)
   */
  initDashboardSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const toggleBtn = document.querySelector('.sidebar-toggle-btn');
    if (!sidebar || !toggleBtn) return;

    // Create backdrop for mobile if not already in DOM
    let backdrop = document.querySelector('.sidebar-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.className = 'sidebar-backdrop';
      backdrop.style.cssText = `
        display: none;
        position: fixed;
        top: 0; left: 0; right: 0; bottom: 0;
        background: rgba(11, 23, 42, 0.5);
        z-index: 95;
      `;
      document.body.appendChild(backdrop);
    }

    const openSidebar = () => {
      sidebar.classList.add('open');
      backdrop.style.display = 'block';
    };

    const closeSidebar = () => {
      sidebar.classList.remove('open');
      backdrop.style.display = 'none';
    };

    toggleBtn.addEventListener('click', () => {
      if (sidebar.classList.contains('open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });

    backdrop.addEventListener('click', closeSidebar);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) {
        closeSidebar();
      }
    });
  },

  /**
   * Highlight Active Navigation Links Automatically
   */
  highlightActiveLinks() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    
    // Check public header links
    const publicLinks = document.querySelectorAll('.nav-link');
    publicLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && (href === currentPath || (currentPath === '' && href === 'index.html'))) {
        link.classList.add('active');
      }
    });

    // Check dashboard sidebar links
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    sidebarLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && href === currentPath) {
        link.classList.add('active');
      }
    });
  }
};

window.FindItNavigation = FindItNavigation;
