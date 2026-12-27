/**
 * FindIt – Smart Campus Lost and Found Management System
 * Master Application Controller & Entry Point
 * College Project Frontend (HTML5, CSS3, Vanilla JS)
 */

'use strict';

/**
 * Toast Notification Manager
 * Provides non-intrusive, accessible feedback across all 20 pages
 */
function showToast(title, message, duration = 4500, type = 'info') {
  let toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toastContainer';
    toastContainer.className = 'toast-container';
    toastContainer.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.setAttribute('role', 'alert');

  let iconSvg = '';
  if (type === 'success') {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
  } else if (type === 'warning') {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
  } else if (type === 'error') {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
  } else {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
  }

  toast.innerHTML = `
    <div class="toast-icon">${iconSvg}</div>
    <div class="toast-content">
      <div class="toast-title">${escapeHTML(title)}</div>
      <div class="toast-msg">${escapeHTML(message)}</div>
    </div>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(12px)';
    toast.style.transition = 'all 250ms ease';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 250);
  }, duration);
}

function escapeHTML(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Attach globally
window.showToast = showToast;
window.escapeHTML = escapeHTML;

/**
 * Public Landing Page Interactions
 */
function initLandingFeatures() {
  const header = document.querySelector('.site-header');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // Category quick filter chips on homepage
  const categoryChips = document.querySelectorAll('.chip');
  if (categoryChips.length > 0) {
    categoryChips.forEach(chip => {
      chip.addEventListener('click', (e) => {
        e.preventDefault();
        const cat = chip.getAttribute('data-category') || chip.textContent.trim();
        const catSelect = document.getElementById('searchCategory');
        if (catSelect) catSelect.value = cat;
        showToast('Filter Applied', `Category set to "${cat}". Ready for search query.`);
      });
    });
  }

  // Quick search form on homepage
  const quickSearchForm = document.getElementById('quickSearchForm');
  if (quickSearchForm) {
    quickSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const kw = document.getElementById('searchKeyword')?.value.trim();
      const cat = document.getElementById('searchCategory')?.value;
      const type = document.getElementById('searchType')?.value;

      showToast(
        'Search Triggered',
        `Searching for "${kw || 'All'}" in "${cat || 'All'}" (${type || 'All Listings'}). Redirecting to browse-items.html...`,
        3500
      );

      setTimeout(() => {
        window.location.href = 'browse-items.html';
      }, 1000);
    });
  }
}

/**
 * Application Bootstrap
 */
document.addEventListener('DOMContentLoaded', () => {
  // Navigation
  if (window.FindItNavigation) window.FindItNavigation.init();

  // Form Validation & Image Previews
  if (window.FindItValidation) {
    window.FindItValidation.initPasswordToggles();
    window.FindItValidation.initImagePreview();
  }

  // Student Actions
  if (window.FindItStudent) window.FindItStudent.init();

  // Admin Actions
  if (window.FindItAdmin) window.FindItAdmin.init();

  // Landing Features
  initLandingFeatures();

  console.info('FindIt Frontend System initialized successfully.');
  console.info('API Ready for Python Flask & MySQL (findit_final).');
});
