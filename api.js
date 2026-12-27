/**
 * FindIt – Smart Campus Lost and Found Management System
 * API Integration Layer: Python Flask Backend & MySQL (findit_final) Client
 * College Project Frontend
 * 
 * NOTE: This module contains the centralized REST API contract.
 * Do not assume final database column names or modify backend logic here.
 * When Flask endpoints are deployed, this client handles fetch calls.
 */

'use strict';

const FindItAPI = {
  // Base URL for the future Flask server (e.g., http://localhost:5000 or relative '/api')
  BASE_URL: window.FINDIT_API_BASE || '/api/v1',

  // Configured Endpoints mapped to the five core entities:
  // 1. admin, 2. students, 3. categories, 4. items, 5. claims
  ENDPOINTS: {
    // Auth
    STUDENT_REGISTER: '/auth/student/register',
    STUDENT_LOGIN:    '/auth/student/login',
    ADMIN_LOGIN:      '/auth/admin/login',
    LOGOUT:           '/auth/logout',

    // Students
    STUDENT_PROFILE:        '/students/profile',
    UPDATE_STUDENT_PROFILE: '/students/profile/update',
    ADMIN_LIST_STUDENTS:    '/admin/students',
    ADMIN_STUDENT_DETAILS:  (id) => `/admin/students/${id}`,

    // Categories
    LIST_CATEGORIES: '/categories',

    // Items (Lost & Found)
    LIST_ITEMS:          '/items',
    REPORT_LOST_ITEM:    '/items/lost',
    REPORT_FOUND_ITEM:   '/items/found',
    ITEM_DETAILS:        (id) => `/items/${id}`,
    MY_REPORTS:          '/students/my-reports',
    ADMIN_LIST_ITEMS:    '/admin/items',
    ADMIN_UPDATE_ITEM:   (id) => `/admin/items/${id}`,

    // Smart Matching (Python backend implements the 100-pt algorithm)
    MATCHING_RESULTS: (itemId) => `/matches/${itemId}`,
    ADMIN_MATCH_OVERVIEW: '/admin/matches/overview',

    // Claims & Verification
    SUBMIT_CLAIM:        '/claims/submit',
    MY_CLAIMS:           '/students/my-claims',
    ADMIN_LIST_CLAIMS:   '/admin/claims',
    ADMIN_VERIFY_CLAIM:  (id) => `/admin/claims/${id}/verify`,
    
    // Item Return & Handover Management
    ADMIN_RETURNS:       '/admin/returns',
    ADMIN_CONFIRM_RETURN:(id) => `/admin/returns/${id}/confirm-handover`,

    // Admin Reports
    ADMIN_REPORTS:       '/admin/reports'
  },

  /**
   * Universal fetch wrapper for Flask REST API calls
   * Handles JSON serialization, headers, and consistent error handling
   */
  async request(endpoint, options = {}) {
    const url = `${this.BASE_URL}${endpoint}`;
    const defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };

    const config = {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers
      }
    };

    try {
      console.info(`[FindIt API Client] Connecting to: ${config.method || 'GET'} ${url}`);
      const response = await fetch(url, config);
      const data = await response.json();
      return { ok: response.ok, status: response.status, data };
    } catch (err) {
      console.warn(`[FindIt API Client] Flask server connection pending at: ${url}`, err);
      return {
        ok: false,
        status: 0,
        error: 'Backend connection pending. Ensure Flask server is running.'
      };
    }
  }
};

// Export for browser environment
window.FindItAPI = FindItAPI;
