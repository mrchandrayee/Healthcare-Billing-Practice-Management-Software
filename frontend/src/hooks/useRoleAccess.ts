import { useAuth } from '@/contexts/AuthContext';

export type UserRole = 'admin' | 'doctor' | 'nurse' | 'receptionist' | 'billing';

export interface RolePermissions {
  canViewPatients: boolean;
  canEditPatients: boolean;
  canViewAppointments: boolean;
  canEditAppointments: boolean;
  canViewBilling: boolean;
  canEditBilling: boolean;
  canViewStaff: boolean;
  canEditStaff: boolean;
  canViewSettings: boolean;
  canEditSettings: boolean;
  canViewReports: boolean;
  canViewDashboard: boolean;
  canViewClaims: boolean;
  canEditClaims: boolean;
  canSubmitClaims: boolean;
  canViewMedicalCodes: boolean;
  canEditMedicalCodes: boolean;
  canViewInsurancePayers: boolean;
  canEditInsurancePayers: boolean;
  canViewClaimsAnalytics: boolean;
}

const rolePermissions: Record<UserRole, RolePermissions> = {
  admin: {
    canViewPatients: true,
    canEditPatients: true,
    canViewAppointments: true,
    canEditAppointments: true,
    canViewBilling: true,
    canEditBilling: true,
    canViewStaff: true,
    canEditStaff: true,
    canViewSettings: true,
    canEditSettings: true,
    canViewReports: true,
    canViewDashboard: true,
    canViewClaims: true,
    canEditClaims: true,
    canSubmitClaims: true,
    canViewMedicalCodes: true,
    canEditMedicalCodes: true,
    canViewInsurancePayers: true,
    canEditInsurancePayers: true,
    canViewClaimsAnalytics: true,
  },
  doctor: {
    canViewPatients: true,
    canEditPatients: true,
    canViewAppointments: true,
    canEditAppointments: true,
    canViewBilling: false,
    canEditBilling: false,
    canViewStaff: false,
    canEditStaff: false,
    canViewSettings: false,
    canEditSettings: false,
    canViewReports: true,
    canViewDashboard: true,
    canViewClaims: true,
    canEditClaims: true,
    canSubmitClaims: false,
    canViewMedicalCodes: true,
    canEditMedicalCodes: false,
    canViewInsurancePayers: true,
    canEditInsurancePayers: false,
    canViewClaimsAnalytics: true,
  },
  nurse: {
    canViewPatients: true,
    canEditPatients: true,
    canViewAppointments: true,
    canEditAppointments: true,
    canViewBilling: false,
    canEditBilling: false,
    canViewStaff: false,
    canEditStaff: false,
    canViewSettings: false,
    canEditSettings: false,
    canViewReports: false,
    canViewDashboard: true,
    canViewClaims: false,
    canEditClaims: false,
    canSubmitClaims: false,
    canViewMedicalCodes: true,
    canEditMedicalCodes: false,
    canViewInsurancePayers: false,
    canEditInsurancePayers: false,
    canViewClaimsAnalytics: false,
  },
  receptionist: {
    canViewPatients: true,
    canEditPatients: true,
    canViewAppointments: true,
    canEditAppointments: true,
    canViewBilling: false,
    canEditBilling: false,
    canViewStaff: false,
    canEditStaff: false,
    canViewSettings: false,
    canEditSettings: false,
    canViewReports: false,
    canViewDashboard: true,
    canViewClaims: false,
    canEditClaims: false,
    canSubmitClaims: false,
    canViewMedicalCodes: true,
    canEditMedicalCodes: false,
    canViewInsurancePayers: false,
    canEditInsurancePayers: false,
    canViewClaimsAnalytics: false,
  },
  billing: {
    canViewPatients: true,
    canEditPatients: false,
    canViewAppointments: true,
    canEditAppointments: false,
    canViewBilling: true,
    canEditBilling: true,
    canViewStaff: false,
    canEditStaff: false,
    canViewSettings: false,
    canEditSettings: false,
    canViewReports: true,
    canViewDashboard: true,
    canViewClaims: true,
    canEditClaims: true,
    canSubmitClaims: true,
    canViewMedicalCodes: true,
    canEditMedicalCodes: true,
    canViewInsurancePayers: true,
    canEditInsurancePayers: true,
    canViewClaimsAnalytics: true,
  },
};

export const useRoleAccess = () => {
  const { user } = useAuth();
  
  const getUserRole = (): UserRole => {
    return (user?.role as UserRole) || 'receptionist';
  };

  const getPermissions = (): RolePermissions => {
    const role = getUserRole();
    return rolePermissions[role];
  };

  const hasPermission = (permission: keyof RolePermissions): boolean => {
    const permissions = getPermissions();
    return permissions[permission];
  };

  const canAccess = (resource: string): boolean => {
    const permissions = getPermissions();
    
    switch (resource) {
      case 'patients':
        return permissions.canViewPatients;
      case 'appointments':
        return permissions.canViewAppointments;
      case 'billing':
        return permissions.canViewBilling;
      case 'staff':
        return permissions.canViewStaff;
      case 'settings':
        return permissions.canViewSettings;
      case 'reports':
        return permissions.canViewReports;
      case 'dashboard':
        return permissions.canViewDashboard;
      case 'claims':
        return permissions.canViewClaims;
      case 'medical-codes':
        return permissions.canViewMedicalCodes;
      case 'insurance-payers':
        return permissions.canViewInsurancePayers;
      case 'claims-analytics':
        return permissions.canViewClaimsAnalytics;
      default:
        return false;
    }
  };

  return {
    userRole: getUserRole(),
    permissions: getPermissions(),
    hasPermission,
    canAccess,
  };
};