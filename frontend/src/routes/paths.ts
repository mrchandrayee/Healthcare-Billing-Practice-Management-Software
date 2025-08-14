// ----------------------------------------------------------------------

const ROOTS = {
  AUTH: '/auth',
  DASHBOARD: '/dashboard',
} as const;

// ----------------------------------------------------------------------

export const paths = {
  // AUTH
  auth: {
    jwt: {
      signIn: `${ROOTS.AUTH}/jwt/sign-in`,
      signUp: `${ROOTS.AUTH}/jwt/sign-up`,
    },
  },
  // DASHBOARD
  dashboard: {
    root: ROOTS.DASHBOARD,
    patients: {
      root: `${ROOTS.DASHBOARD}/patients`,
      list: `${ROOTS.DASHBOARD}/patients`,
      new: `${ROOTS.DASHBOARD}/patients/new`,
      demo: {
        details: `${ROOTS.DASHBOARD}/patients/e99f09a7-dd88-49d5-b1c8-1daf80c2d7b1`,
      },
    },
    appointments: {
      root: `${ROOTS.DASHBOARD}/appointments`,
      calendar: `${ROOTS.DASHBOARD}/appointments/calendar`,
      list: `${ROOTS.DASHBOARD}/appointments`,
      new: `${ROOTS.DASHBOARD}/appointments/new`,
    },
    billing: {
      root: `${ROOTS.DASHBOARD}/billing`,
      invoices: `${ROOTS.DASHBOARD}/billing/invoices`,
      new_invoice: `${ROOTS.DASHBOARD}/billing/invoices/new`,
      payments: `${ROOTS.DASHBOARD}/billing/payments`,
      insurance: `${ROOTS.DASHBOARD}/billing/insurance`,
    },
    staff: {
      root: `${ROOTS.DASHBOARD}/staff`,
      list: `${ROOTS.DASHBOARD}/staff`,
      new: `${ROOTS.DASHBOARD}/staff/new`,
      schedule: `${ROOTS.DASHBOARD}/staff/schedule`,
    },
    reports: `${ROOTS.DASHBOARD}/reports`,
    settings: `${ROOTS.DASHBOARD}/settings`,
    calendar: `${ROOTS.DASHBOARD}/calendar`,
  },
} as const;