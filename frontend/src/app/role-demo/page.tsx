'use client';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import MainLayout from '@/components/Layout/MainLayout';
import { RoleStatus } from '@/components/auth/RoleStatus';
import { RoleGuard } from '@/components/auth/RoleGuard';
import { useRoleAccess, UserRole } from '@/hooks/useRoleAccess';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Shield, 
  Users, 
  Calendar, 
  CreditCard, 
  Settings, 
  BarChart3,
  CheckCircle,
  XCircle,
  User
} from 'lucide-react';

const roleDescriptions = {
  admin: {
    title: 'Administrator',
    description: 'Full system access with all permissions',
    color: 'bg-red-100 text-red-800 border-red-200',
    icon: '👑'
  },
  doctor: {
    title: 'Doctor',
    description: 'Patient records, appointments, and medical records access',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    icon: '👨‍⚕️'
  },
  nurse: {
    title: 'Nurse',
    description: 'Patient care and appointment assistance',
    color: 'bg-green-100 text-green-800 border-green-200',
    icon: '👩‍⚕️'
  },
  receptionist: {
    title: 'Receptionist',
    description: 'Appointment scheduling and patient registration',
    color: 'bg-purple-100 text-purple-800 border-purple-200',
    icon: '📞'
  },
  billing: {
    title: 'Billing Specialist',
    description: 'Invoice management and payment processing',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    icon: '💰'
  }
};

const testResources = [
  { name: 'Patients', resource: 'patients', icon: Users },
  { name: 'Appointments', resource: 'appointments', icon: Calendar },
  { name: 'Billing', resource: 'billing', icon: CreditCard },
  { name: 'Staff', resource: 'staff', icon: User },
  { name: 'Settings', resource: 'settings', icon: Settings },
  { name: 'Reports', resource: 'reports', icon: BarChart3 },
];

export default function RoleDemoPage() {
  const { user } = useAuth();
  const { userRole, canAccess, hasPermission } = useRoleAccess();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Role-Based Access Control Demo</h1>
          <p className="text-gray-600 mt-2">
            This page demonstrates the role-based access control system implemented in the Practice Management System.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Current User Role Status */}
          <div className="lg:col-span-1">
            <RoleStatus />
          </div>

          {/* Role Access Matrix */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  Access Control Matrix
                </CardTitle>
                <CardDescription>
                  View what resources each role can access
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2 px-3">Resource</th>
                        {Object.entries(roleDescriptions).map(([role, info]) => (
                          <th key={role} className="text-center py-2 px-2">
                            <div className="flex flex-col items-center">
                              <span className="text-lg mb-1">{info.icon}</span>
                              <span className="text-xs">{info.title}</span>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {testResources.map((resource) => {
                        const Icon = resource.icon;
                        return (
                          <tr key={resource.resource} className="border-b">
                            <td className="py-3 px-3">
                              <div className="flex items-center">
                                <Icon className="h-4 w-4 mr-2 text-gray-500" />
                                {resource.name}
                              </div>
                            </td>
                            {Object.keys(roleDescriptions).map((role) => {
                              // Simulate access check for each role
                              const hasAccess = (() => {
                                switch (role) {
                                  case 'admin':
                                    return true;
                                  case 'doctor':
                                    return ['patients', 'appointments', 'reports', 'dashboard'].includes(resource.resource);
                                  case 'nurse':
                                    return ['patients', 'appointments', 'dashboard'].includes(resource.resource);
                                  case 'receptionist':
                                    return ['patients', 'appointments', 'dashboard'].includes(resource.resource);
                                  case 'billing':
                                    return ['patients', 'appointments', 'billing', 'reports', 'dashboard'].includes(resource.resource);
                                  default:
                                    return false;
                                }
                              })();

                              return (
                                <td key={role} className="text-center py-3 px-2">
                                  {hasAccess ? (
                                    <CheckCircle className="h-5 w-5 text-green-600 mx-auto" />
                                  ) : (
                                    <XCircle className="h-5 w-5 text-red-400 mx-auto" />
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Role Descriptions */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Available Roles</CardTitle>
              <CardDescription>
                Overview of all user roles and their responsibilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(roleDescriptions).map(([role, info]) => (
                  <div key={role} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center mb-3">
                      <span className="text-2xl mr-3">{info.icon}</span>
                      <div>
                        <h3 className="font-semibold text-gray-900">{info.title}</h3>
                        <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${info.color}`}>
                          {role}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{info.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Test Role Guards */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Role Guard Testing</CardTitle>
              <CardDescription>
                These sections demonstrate role-based content visibility
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Admin Only Section */}
              <RoleGuard allowedRoles={['admin']}>
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-2">🔒 Admin Only Section</h4>
                  <p className="text-red-700 text-sm">
                    This content is only visible to administrators. It might contain sensitive system settings or user management features.
                  </p>
                </div>
              </RoleGuard>

              {/* Medical Staff Section */}
              <RoleGuard allowedRoles={['admin', 'doctor', 'nurse']}>
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">🏥 Medical Staff Section</h4>
                  <p className="text-blue-700 text-sm">
                    This content is visible to medical staff (doctors and nurses). It might contain patient medical records or treatment information.
                  </p>
                </div>
              </RoleGuard>

              {/* Billing Section */}
              <RoleGuard allowedRoles={['admin', 'billing']}>
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <h4 className="font-semibold text-yellow-800 mb-2">💰 Billing Section</h4>
                  <p className="text-yellow-700 text-sm">
                    This content is only visible to billing staff and administrators. It might contain financial reports or payment information.
                  </p>
                </div>
              </RoleGuard>

              {/* General Staff Section */}
              <RoleGuard allowedRoles={['admin', 'doctor', 'nurse', 'receptionist']}>
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">👥 General Staff Section</h4>
                  <p className="text-green-700 text-sm">
                    This content is visible to most staff members. It might contain general practice information or announcements.
                  </p>
                </div>
              </RoleGuard>
            </CardContent>
          </Card>
        </div>

        {/* Current User Testing */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Your Current Access</CardTitle>
              <CardDescription>
                Test your current role's access to different resources
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {testResources.map((resource) => {
                  const Icon = resource.icon;
                  const hasAccess = canAccess(resource.resource);
                  
                  return (
                    <div key={resource.resource} className={`p-3 border rounded-lg text-center ${
                      hasAccess ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                    }`}>
                      <Icon className={`h-6 w-6 mx-auto mb-2 ${
                        hasAccess ? 'text-green-600' : 'text-red-400'
                      }`} />
                      <p className={`text-sm font-medium ${
                        hasAccess ? 'text-green-800' : 'text-red-600'
                      }`}>
                        {resource.name}
                      </p>
                      <div className="mt-1">
                        {hasAccess ? (
                          <CheckCircle className="h-4 w-4 text-green-600 mx-auto" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-400 mx-auto" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}