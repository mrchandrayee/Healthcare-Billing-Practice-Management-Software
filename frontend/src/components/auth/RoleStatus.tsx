import React from 'react';
import { useRoleAccess } from '@/hooks/useRoleAccess';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, User, CheckCircle, XCircle } from 'lucide-react';

export const RoleStatus: React.FC = () => {
  const { user } = useAuth();
  const { userRole, permissions } = useRoleAccess();

  const roleColors = {
    admin: 'bg-red-100 text-red-800 border-red-200',
    doctor: 'bg-blue-100 text-blue-800 border-blue-200',
    nurse: 'bg-green-100 text-green-800 border-green-200',
    receptionist: 'bg-purple-100 text-purple-800 border-purple-200',
    billing: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  };

  const roleIcons = {
    admin: '👑',
    doctor: '👨‍⚕️',
    nurse: '👩‍⚕️',
    receptionist: '📞',
    billing: '💰',
  };

  const permissionLabels = {
    canViewPatients: 'View Patients',
    canEditPatients: 'Edit Patients',
    canViewAppointments: 'View Appointments',
    canEditAppointments: 'Edit Appointments',
    canViewBilling: 'View Billing',
    canEditBilling: 'Edit Billing',
    canViewStaff: 'View Staff',
    canEditStaff: 'Edit Staff',
    canViewSettings: 'View Settings',
    canEditSettings: 'Edit Settings',
    canViewReports: 'View Reports',
    canViewDashboard: 'View Dashboard',
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Shield className="h-5 w-5 mr-2" />
          Role & Permissions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* User Info */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl">
              {roleIcons[userRole] || '👤'}
            </div>
            <div>
              <p className="font-medium text-gray-900">
                {user?.first_name} {user?.last_name}
              </p>
              <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${roleColors[userRole] || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
                {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
              </div>
            </div>
          </div>

          {/* Permissions */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">Permissions</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {Object.entries(permissions).map(([key, value]) => (
                <div key={key} className="flex items-center space-x-2">
                  {value ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-400" />
                  )}
                  <span className={`text-sm ${value ? 'text-gray-900' : 'text-gray-400'}`}>
                    {permissionLabels[key as keyof typeof permissionLabels]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};