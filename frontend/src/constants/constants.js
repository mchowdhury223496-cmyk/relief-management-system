// Application Constants

export const USER_ROLES = {
  USER: 'user',
  VOLUNTEER: 'volunteer',
  SUPERVISOR: 'supervisor',
  ADMIN: 'admin',
};

export const DONATION_TYPES = {
  MONEY: 'money',
  ITEMS: 'items',
  SERVICES: 'services',
};

export const TASK_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const NOTIFICATION_TYPES = {
  DONATION: 'donation',
  EVENT: 'event',
  TASK: 'task',
  SYSTEM: 'system',
};

export const LOCAL_STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
};

export const API_ENDPOINTS = {
  // Auth
  AUTH_LOGIN: '/auth/login',
  AUTH_REGISTER: '/auth/register',

  // User
  USER_PROFILE: '/user/profile',
  USER_DONATIONS: '/user/donations',
  USER_OVERVIEW: '/user/overview',
  USER_NOTIFICATIONS: '/user/notifications',
  USER_FEEDBACK: '/user/feedback',

  // Events
  EVENTS: '/events',

  // Volunteer
  VOLUNTEER_TASKS: '/volunteer/tasks',

  // Supervisor
  SUPERVISOR_DONATIONS: '/supervisor/donations',
  SUPERVISOR_ALLOCATE: '/supervisor/allocate',

  // Admin
  ADMIN_USERS: '/admin/users',
  ADMIN_EVENTS: '/admin/events',
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
};

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
};
