/**
 * FindIt – Smart Campus Lost and Found Management System
 * Student Portal Interactions & Form Handlers
 * College Project Frontend
 */

'use strict';

const FindItStudent = {
  init() {
    this.initRegistrationForm();
    this.initLoginForm();
    this.initReportLostForm();
    this.initReportFoundForm();
    this.initClaimForm();
    this.initBrowseFilterActions();
    this.initProfileModal();
  },

  /**
   * Student Registration Form Handler
   */
  initRegistrationForm() {
    const form = document.getElementById('studentRegisterForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      FindItValidation.clearAllErrors(form);

      const fullName = document.getElementById('regFullName');
      const studentId = document.getElementById('regStudentId');
      const email = document.getElementById('regEmail');
      const department = document.getElementById('regDepartment');
      const year = document.getElementById('regYear');
      const phone = document.getElementById('regPhone');
      const password = document.getElementById('regPassword');
      const confirmPassword = document.getElementById('regConfirmPassword');

      let isValid = true;

      if (!fullName.value.trim()) {
        FindItValidation.setError(fullName, 'Please enter your full name.');
        isValid = false;
      }
      if (!studentId.value.trim()) {
        FindItValidation.setError(studentId, 'Please enter your Student ID / Registration Number.');
        isValid = false;
      }
      if (!email.value.trim() || !FindItValidation.isValidEmail(email.value.trim())) {
        FindItValidation.setError(email, 'Please enter a valid college email address.');
        isValid = false;
      }
      if (!department.value) {
        FindItValidation.setError(department, 'Please select your academic department.');
        isValid = false;
      }
      if (!year.value) {
        FindItValidation.setError(year, 'Please select your current year of study.');
        isValid = false;
      }
      if (!phone.value.trim()) {
        FindItValidation.setError(phone, 'Please enter your contact phone number.');
        isValid = false;
      }
      if (!password.value || password.value.length < 6) {
        FindItValidation.setError(password, 'Password must be at least 6 characters.');
        isValid = false;
      }
      if (password.value !== confirmPassword.value) {
        FindItValidation.setError(confirmPassword, 'Passwords do not match.');
        isValid = false;
      }

      if (isValid) {
        window.showToast(
          'Registration Form Validated',
          'Ready to transmit student payload to Flask endpoint: POST /api/v1/auth/student/register. Backend integration is pending.',
          5000
        );
      }
    });
  },

  /**
   * Student Login Form Handler
   */
  initLoginForm() {
    const form = document.getElementById('studentLoginForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      FindItValidation.clearAllErrors(form);

      const loginId = document.getElementById('loginIdentifier');
      const password = document.getElementById('loginPassword');

      let isValid = true;

      if (!loginId.value.trim()) {
        FindItValidation.setError(loginId, 'Please enter your College Email or Student ID.');
        isValid = false;
      }
      if (!password.value) {
        FindItValidation.setError(password, 'Please enter your password.');
        isValid = false;
      }

      if (isValid) {
        window.showToast(
          'Authentication Request Prepared',
          'Credentials validated on client. Ready for Flask endpoint: POST /api/v1/auth/student/login. Awaiting backend verification.',
          5000
        );
      }
    });
  },

  /**
   * Report Lost Item Form Handler
   */
  initReportLostForm() {
    const form = document.getElementById('reportLostForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      FindItValidation.clearAllErrors(form);

      const itemName = document.getElementById('lostItemName');
      const category = document.getElementById('lostCategory');
      const date = document.getElementById('lostDate');
      const location = document.getElementById('lostLocation');
      const description = document.getElementById('lostDescription');

      let isValid = true;

      if (!itemName.value.trim()) {
        FindItValidation.setError(itemName, 'Please specify the item name.');
        isValid = false;
      }
      if (!category.value) {
        FindItValidation.setError(category, 'Please select a category.');
        isValid = false;
      }
      if (!date.value) {
        FindItValidation.setError(date, 'Please enter the approximate date lost.');
        isValid = false;
      }
      if (!location.value.trim()) {
        FindItValidation.setError(location, 'Please provide the last seen campus location.');
        isValid = false;
      }
      if (!description.value.trim()) {
        FindItValidation.setError(description, 'Please describe distinguishing characteristics.');
        isValid = false;
      }

      if (isValid) {
        window.showToast(
          'Lost Report Validated',
          'Report ready for Flask endpoint: POST /api/v1/items/lost. Note: Backend connection pending; record has not been inserted into MySQL.',
          5500
        );
      }
    });
  },

  /**
   * Report Found Item Form Handler
   */
  initReportFoundForm() {
    const form = document.getElementById('reportFoundForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      FindItValidation.clearAllErrors(form);

      const itemName = document.getElementById('foundItemName');
      const category = document.getElementById('foundCategory');
      const date = document.getElementById('foundDate');
      const location = document.getElementById('foundLocation');
      const description = document.getElementById('foundDescription');

      let isValid = true;

      if (!itemName.value.trim()) {
        FindItValidation.setError(itemName, 'Please specify the item name.');
        isValid = false;
      }
      if (!category.value) {
        FindItValidation.setError(category, 'Please select a category.');
        isValid = false;
      }
      if (!date.value) {
        FindItValidation.setError(date, 'Please enter the date the item was found.');
        isValid = false;
      }
      if (!location.value.trim()) {
        FindItValidation.setError(location, 'Please specify where on campus the item was found.');
        isValid = false;
      }
      if (!description.value.trim()) {
        FindItValidation.setError(description, 'Please provide a clear description.');
        isValid = false;
      }

      if (isValid) {
        window.showToast(
          'Found Report Validated',
          'Ready for Flask endpoint: POST /api/v1/items/found. Item should be deposited at an official campus collection point.',
          5500
        );
      }
    });
  },

  /**
   * Claim Submission Form Handler
   */
  initClaimForm() {
    const form = document.getElementById('submitClaimForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      FindItValidation.clearAllErrors(form);

      const foundItem = document.getElementById('claimFoundItem');
      const characteristics = document.getElementById('claimCharacteristics');
      const explanation = document.getElementById('claimExplanation');

      let isValid = true;

      if (!foundItem.value) {
        FindItValidation.setError(foundItem, 'Please select the found item you are claiming.');
        isValid = false;
      }
      if (!characteristics.value.trim()) {
        FindItValidation.setError(characteristics, 'Please describe unique identifying characteristics.');
        isValid = false;
      }
      if (!explanation.value.trim()) {
        FindItValidation.setError(explanation, 'Please explain why this item belongs to you.');
        isValid = false;
      }

      if (isValid) {
        window.showToast(
          'Claim Submitted for Review',
          'Claim ready for Flask endpoint: POST /api/v1/claims/submit. Note: Admin verification required before any handover can occur.',
          5500
        );
      }
    });
  },

  /**
   * Browse Items Search & Filters
   */
  initBrowseFilterActions() {
    const filterForm = document.getElementById('browseFilterForm');
    const clearBtn = document.getElementById('clearFiltersBtn');

    if (filterForm) {
      filterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const search = document.getElementById('browseSearch')?.value.trim();
        const category = document.getElementById('browseCategory')?.value;
        const type = document.getElementById('browseType')?.value;
        const location = document.getElementById('browseLocation')?.value.trim();

        window.showToast(
          'Filter Applied',
          `Query: "${search || 'All'}" | Category: "${category || 'All'}" | Type: "${type || 'All'}" | Location: "${location || 'All'}". Flask API endpoint: GET /api/v1/items`,
          4500
        );
      });
    }

    if (clearBtn && filterForm) {
      clearBtn.addEventListener('click', () => {
        filterForm.reset();
        window.showToast('Filters Cleared', 'Displaying all available listings.', 3000);
      });
    }
  },

  /**
   * Edit Profile Modal Handler
   */
  initProfileModal() {
    const editBtn = document.getElementById('editProfileBtn');
    const modal = document.getElementById('editProfileModal');
    const closeBtn = document.getElementById('closeProfileModalBtn');
    const cancelBtn = document.getElementById('cancelProfileBtn');
    const profileForm = document.getElementById('profileEditForm');

    if (!editBtn || !modal) return;

    editBtn.addEventListener('click', () => {
      modal.classList.add('open');
    });

    const closeModal = () => modal.classList.remove('open');

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

    if (profileForm) {
      profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        closeModal();
        window.showToast(
          'Profile Update Prepared',
          'Data ready for Flask endpoint: PUT /api/v1/students/profile/update. Changes will be saved once connected to MySQL.',
          5000
        );
      });
    }
  }
};

window.FindItStudent = FindItStudent;
