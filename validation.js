/**
 * FindIt – Smart Campus Lost and Found Management System
 * Form Validation, Password Visibility & Image Preview Scripts
 * College Project Frontend
 */

'use strict';

const FindItValidation = {
  /**
   * Initialize all password visibility toggle buttons on the page
   */
  initPasswordToggles() {
    const toggleButtons = document.querySelectorAll('.password-toggle-btn');
    toggleButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = btn.getAttribute('data-target');
        const input = document.getElementById(targetId);
        if (!input) return;

        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';

        // Toggle SVG icon
        btn.innerHTML = isPassword
          ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`
          : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
      });
    });
  },

  /**
   * Validate email format
   */
  isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  },

  /**
   * Mark input as invalid with an error message
   */
  setError(input, message) {
    if (!input) return;
    input.classList.add('is-invalid');
    const parent = input.closest('.form-group') || input.parentElement;
    let feedback = parent.querySelector('.invalid-feedback');
    if (!feedback) {
      feedback = document.createElement('div');
      feedback.className = 'invalid-feedback';
      parent.appendChild(feedback);
    }
    feedback.textContent = message;
    feedback.style.display = 'block';
  },

  /**
   * Clear error on input
   */
  clearError(input) {
    if (!input) return;
    input.classList.remove('is-invalid');
    const parent = input.closest('.form-group') || input.parentElement;
    const feedback = parent.querySelector('.invalid-feedback');
    if (feedback) {
      feedback.style.display = 'none';
      feedback.textContent = '';
    }
  },

  /**
   * Clear all errors in a form
   */
  clearAllErrors(form) {
    if (!form) return;
    const invalids = form.querySelectorAll('.is-invalid');
    invalids.forEach(el => el.classList.remove('is-invalid'));
    const feedbacks = form.querySelectorAll('.invalid-feedback');
    feedbacks.forEach(el => {
      el.style.display = 'none';
      el.textContent = '';
    });
  },

  /**
   * Initialize image upload and preview
   */
  initImagePreview() {
    const fileInputs = document.querySelectorAll('.image-file-input');
    fileInputs.forEach(fileInput => {
      const wrapper = fileInput.closest('.image-upload-wrapper');
      if (!wrapper) return;

      const previewContainer = wrapper.querySelector('.image-preview-container');
      const previewImg = previewContainer ? previewContainer.querySelector('img') : null;
      const removeBtn = previewContainer ? previewContainer.querySelector('.btn-remove-image') : null;
      const uploadPrompt = wrapper.querySelector('.image-upload-prompt');

      // Click on wrapper triggers hidden file input
      wrapper.addEventListener('click', (e) => {
        if (e.target.closest('.btn-remove-image')) return;
        fileInput.click();
      });

      // Handle file selection
      fileInput.addEventListener('change', () => {
        const file = fileInput.files && fileInput.files[0];
        if (file) {
          if (!file.type.startsWith('image/')) {
            alert('Please select a valid image file (PNG, JPG, JPEG, WEBP).');
            fileInput.value = '';
            return;
          }

          const reader = new FileReader();
          reader.onload = (e) => {
            if (previewImg && previewContainer) {
              previewImg.src = e.target.result;
              previewContainer.style.display = 'block';
              if (uploadPrompt) uploadPrompt.style.display = 'none';
            }
          };
          reader.readAsDataURL(file);
        }
      });

      // Handle remove preview
      if (removeBtn) {
        removeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          fileInput.value = '';
          if (previewContainer) previewContainer.style.display = 'none';
          if (previewImg) previewImg.src = '';
          if (uploadPrompt) uploadPrompt.style.display = 'block';
        });
      }
    });
  }
};

window.FindItValidation = FindItValidation;
