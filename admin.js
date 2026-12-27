/**
 * FindIt – Smart Campus Lost and Found Management System
 * Admin Portal Interactions, Verification Modals & Action Dialogs
 * College Project Frontend
 */

'use strict';

const FindItAdmin = {
  init() {
    this.initAdminLoginForm();
    this.initClaimVerificationModals();
    this.initReturnHandoverModals();
    this.initAdminFilterActions();
    this.initReportExportActions();
  },

  /**
   * Admin Login Form Handler
   */
  initAdminLoginForm() {
    const form = document.getElementById('adminLoginForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      FindItValidation.clearAllErrors(form);

      const adminId = document.getElementById('adminIdentifier');
      const password = document.getElementById('adminPassword');

      let isValid = true;

      if (!adminId.value.trim()) {
        FindItValidation.setError(adminId, 'Please enter your Admin ID or Staff Email.');
        isValid = false;
      }
      if (!password.value) {
        FindItValidation.setError(password, 'Please enter your administrator password.');
        isValid = false;
      }

      if (isValid) {
        window.showToast(
          'Admin Credentials Submitted',
          'Payload validated on client. Ready for Flask endpoint: POST /api/v1/auth/admin/login. Backend session verification pending.',
          5000
        );
      }
    });
  },

  /**
   * Claim Verification Modals (Approve / Reject)
   * Enforces Rule: Admin must explicitly verify ownership; never auto-approved.
   */
  initClaimVerificationModals() {
    const approveModal = document.getElementById('approveClaimModal');
    const rejectModal = document.getElementById('rejectClaimModal');
    const approveForm = document.getElementById('approveClaimForm');
    const rejectForm = document.getElementById('rejectClaimForm');

    // Trigger buttons
    document.querySelectorAll('.btn-trigger-approve').forEach(btn => {
      btn.addEventListener('click', () => {
        const claimId = btn.getAttribute('data-claim-id') || '#CLM-001';
        const targetInput = document.getElementById('approveModalClaimId');
        if (targetInput) targetInput.value = claimId;
        if (approveModal) approveModal.classList.add('open');
      });
    });

    document.querySelectorAll('.btn-trigger-reject').forEach(btn => {
      btn.addEventListener('click', () => {
        const claimId = btn.getAttribute('data-claim-id') || '#CLM-001';
        const targetInput = document.getElementById('rejectModalClaimId');
        if (targetInput) targetInput.value = claimId;
        if (rejectModal) rejectModal.classList.add('open');
      });
    });

    // Close buttons
    document.querySelectorAll('.modal-close-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        if (approveModal) approveModal.classList.remove('open');
        if (rejectModal) rejectModal.classList.remove('open');
      });
    });

    // Handle Approve Submission
    if (approveForm) {
      approveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const remarks = document.getElementById('approveRemarks')?.value.trim();
        const claimId = document.getElementById('approveModalClaimId')?.value;
        if (approveModal) approveModal.classList.remove('open');

        window.showToast(
          'Claim Approved by Administrator',
          `Claim ${claimId} approved with remarks: "${remarks || 'Verified with student credentials'}". Ready for Flask endpoint: POST /api/v1/admin/claims/verify.`,
          5500
        );
      });
    }

    // Handle Reject Submission
    if (rejectForm) {
      rejectForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const reason = document.getElementById('rejectReason')?.value.trim();
        const claimId = document.getElementById('rejectModalClaimId')?.value;
        if (rejectModal) rejectModal.classList.remove('open');

        window.showToast(
          'Claim Rejected by Administrator',
          `Claim ${claimId} rejected with reason: "${reason || 'Insufficient proof of ownership'}". Ready for Flask endpoint: POST /api/v1/admin/claims/verify.`,
          5500
        );
      });
    }
  },

  /**
   * Item Return Handover Modals
   * Enforces Rule: An item must only be marked Returned after the administrator confirms physical handover.
   */
  initReturnHandoverModals() {
    const handoverModal = document.getElementById('confirmHandoverModal');
    const readyModal = document.getElementById('markReadyModal');
    const handoverForm = document.getElementById('confirmHandoverForm');
    const readyForm = document.getElementById('markReadyForm');

    document.querySelectorAll('.btn-trigger-handover').forEach(btn => {
      btn.addEventListener('click', () => {
        const itemId = btn.getAttribute('data-item-id') || '#ITM-001';
        const studentId = btn.getAttribute('data-student-id') || 'STU-001';
        const itemInput = document.getElementById('handoverModalItemId');
        const stuInput = document.getElementById('handoverModalStudentId');
        if (itemInput) itemInput.value = itemId;
        if (stuInput) stuInput.value = studentId;
        if (handoverModal) handoverModal.classList.add('open');
      });
    });

    document.querySelectorAll('.btn-trigger-ready').forEach(btn => {
      btn.addEventListener('click', () => {
        const itemId = btn.getAttribute('data-item-id') || '#ITM-001';
        const itemInput = document.getElementById('readyModalItemId');
        if (itemInput) itemInput.value = itemId;
        if (readyModal) readyModal.classList.add('open');
      });
    });

    // Close handlers
    document.querySelectorAll('.handover-close-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        if (handoverModal) handoverModal.classList.remove('open');
        if (readyModal) readyModal.classList.remove('open');
      });
    });

    // Handover Confirmation
    if (handoverForm) {
      handoverForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const itemId = document.getElementById('handoverModalItemId')?.value;
        const studentId = document.getElementById('handoverModalStudentId')?.value;
        const remarks = document.getElementById('handoverRemarks')?.value.trim();
        if (handoverModal) handoverModal.classList.remove('open');

        window.showToast(
          'Physical Handover Confirmed',
          `Item ${itemId} physical handover confirmed to student ${studentId}. Admin Remarks: "${remarks || 'Identity verified at desk'}". Ready for Flask endpoint: POST /api/v1/admin/returns/confirm-handover.`,
          6000
        );
      });
    }

    // Ready for Collection
    if (readyForm) {
      readyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const itemId = document.getElementById('readyModalItemId')?.value;
        const desk = document.getElementById('readyDesk')?.value;
        if (readyModal) readyModal.classList.remove('open');

        window.showToast(
          'Marked Ready for Collection',
          `Item ${itemId} is now ready for collection at "${desk}". Notification queued for student. Ready for Flask endpoint: POST /api/v1/admin/returns/mark-ready.`,
          5500
        );
      });
    }
  },

  /**
   * Admin Filter Actions
   */
  initAdminFilterActions() {
    const adminFilterForm = document.getElementById('adminFilterForm');
    if (!adminFilterForm) return;

    adminFilterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const search = document.getElementById('adminSearchInput')?.value.trim();
      const category = document.getElementById('adminCategoryFilter')?.value;
      const status = document.getElementById('adminStatusFilter')?.value;

      window.showToast(
        'Admin Filters Applied',
        `Query: "${search || 'All'}" | Category: "${category || 'All'}" | Status: "${status || 'All'}". Flask API endpoint: GET /api/v1/admin/items`,
        4500
      );
    });
  },

  /**
   * Admin Reports Export Action Placeholder
   */
  initReportExportActions() {
    const exportCsvBtn = document.getElementById('exportCsvBtn');
    const exportPdfBtn = document.getElementById('exportPdfBtn');

    if (exportCsvBtn) {
      exportCsvBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.showToast(
          'Export CSV Request',
          'Ready for Flask reporting route: GET /api/v1/admin/reports/export?format=csv. The Flask backend will generate the CSV from findit_final MySQL database.',
          5000
        );
      });
    }

    if (exportPdfBtn) {
      exportPdfBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.showToast(
          'Export PDF Request',
          'Ready for Flask reporting route: GET /api/v1/admin/reports/export?format=pdf. The Flask backend will generate the PDF report.',
          5000
        );
      });
    }
  }
};

window.FindItAdmin = FindItAdmin;
