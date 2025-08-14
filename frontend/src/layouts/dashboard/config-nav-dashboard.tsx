import { paths } from '../../routes/paths';

// ----------------------------------------------------------------------

interface NavItem {
  title: string;
  path: string;
  icon: string;
  children?: NavItem[];
  roles?: string[];
  caption?: string;
}

interface NavSection {
  subheader: string;
  items: NavItem[];
}

const ICONS = {
  dashboard: '📊',
  analytics: '📈',
  calendar: '📅',
  user: '👤',
  booking: '📋',
  invoice: '💰',
  banking: '🏦',
  file: '📄',
  lock: '🔒',
  // Practice Management specific icons
  patients: '👥',
  appointments: '📅',
  billing: '💳',
  staff: '👨‍⚕️',
  reports: '📊',
  settings: '⚙️',
  medical: '🏥',
} as const;

// ----------------------------------------------------------------------

export const navData: NavSection[] = [
  /**
   * Practice Overview
   */
  {
    subheader: 'Overview',
    items: [
      { title: 'Dashboard', path: paths.dashboard.root, icon: ICONS.dashboard },
      { title: 'Analytics', path: paths.dashboard.reports, icon: ICONS.analytics },
      { title: 'Reports', path: paths.dashboard.reports, icon: ICONS.reports },
    ],
  },
  /**
   * Patient Management
   */
  {
    subheader: 'Patient Management',
    items: [
      {
        title: 'Patients',
        path: paths.dashboard.patients.root,
        icon: ICONS.patients,
        children: [
          { title: 'Patient List', path: paths.dashboard.patients.list, icon: '' },
          { title: 'Add New Patient', path: paths.dashboard.patients.new, icon: '' },
          { title: 'Patient Details', path: paths.dashboard.patients.demo.details, icon: '' },
          { title: 'Medical Records', path: paths.dashboard.patients.demo.details + '/medical-records', icon: '' },
        ],
      },
    ],
  },
  /**
   * Appointment Management
   */
  {
    subheader: 'Appointments',
    items: [
      {
        title: 'Appointments',
        path: paths.dashboard.appointments.root,
        icon: ICONS.appointments,
        children: [
          { title: 'Calendar View', path: paths.dashboard.appointments.calendar, icon: '' },
          { title: 'Appointment List', path: paths.dashboard.appointments.list, icon: '' },
          { title: 'Schedule Appointment', path: paths.dashboard.appointments.new, icon: '' },
        ],
      },
      { title: 'Calendar', path: paths.dashboard.calendar, icon: ICONS.calendar },
    ],
  },
  /**
   * Billing Management
   */
  {
    subheader: 'Billing & Finance',
    items: [
      {
        title: 'Billing',
        path: paths.dashboard.billing.root,
        icon: ICONS.billing,
        children: [
          { title: 'Invoices', path: paths.dashboard.billing.invoices, icon: '' },
          { title: 'Create Invoice', path: paths.dashboard.billing.new_invoice, icon: '' },
          { title: 'Payments', path: paths.dashboard.billing.payments, icon: '' },
          { title: 'Insurance Claims', path: paths.dashboard.billing.insurance, icon: '' },
        ],
      },
    ],
  },
  /**
   * Healthcare Claims Processing
   */
  {
    subheader: 'Claims Management',
    items: [
      {
        title: 'Healthcare Claims',
        path: '/claims',
        icon: ICONS.medical,
        children: [
          { title: 'Claims Overview', path: '/claims', icon: '' },
          { title: 'Submit Claims', path: '/claims/submit', icon: '' },
          { title: 'Claim Status', path: '/claims/status', icon: '' },
          { title: 'Remittance', path: '/claims/remittance', icon: '' },
        ],
      },
      {
        title: 'Medical Codes',
        path: '/medical-codes',
        icon: ICONS.file,
        children: [
          { title: 'CPT Codes', path: '/medical-codes?type=cpt', icon: '' },
          { title: 'ICD-10 Codes', path: '/medical-codes?type=icd10', icon: '' },
          { title: 'HCPCS Codes', path: '/medical-codes?type=hcpcs', icon: '' },
        ],
      },
      {
        title: 'Insurance Payers',
        path: '/insurance-payers',
        icon: ICONS.banking,
        children: [
          { title: 'Payers Directory', path: '/insurance-payers', icon: '' },
          { title: 'EDI Configuration', path: '/insurance-payers/edi', icon: '' },
          { title: 'Payer Performance', path: '/insurance-payers/performance', icon: '' },
        ],
      },
      {
        title: 'Claims Analytics',
        path: '/analytics/claims',
        icon: ICONS.analytics,
        children: [
          { title: 'Performance Dashboard', path: '/analytics/claims', icon: '' },
          { title: 'Denial Analysis', path: '/analytics/claims/denials', icon: '' },
          { title: 'Revenue Cycle', path: '/analytics/claims/revenue', icon: '' },
        ],
      },
    ],
  },
  /**
   * Staff Management
   */
  {
    subheader: 'Staff Management',
    items: [
      {
        title: 'Staff',
        path: paths.dashboard.staff.root,
        icon: ICONS.staff,
        children: [
          { title: 'Staff List', path: paths.dashboard.staff.list, icon: '' },
          { title: 'Add Staff Member', path: paths.dashboard.staff.new, icon: '' },
          { title: 'Staff Schedule', path: paths.dashboard.staff.schedule, icon: '' },
        ],
      },
    ],
  },
  /**
   * System Settings
   */
  {
    subheader: 'Settings',
    items: [
      {
        title: 'Settings',
        path: paths.dashboard.settings,
        icon: ICONS.settings,
        roles: ['admin', 'manager'],
        caption: 'Practice configuration and preferences',
      },
    ],
  },
];

export type { NavItem, NavSection };