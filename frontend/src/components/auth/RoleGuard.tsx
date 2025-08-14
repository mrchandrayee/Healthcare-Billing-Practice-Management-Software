import React from 'react';
import { useRoleAccess, UserRole } from '@/hooks/useRoleAccess';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, AlertTriangle } from 'lucide-react';

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
  resource?: string;
  fallback?: React.ReactNode;
}

export const RoleGuard: React.FC<RoleGuardProps> = ({
  children,
  allowedRoles,
  resource,
  fallback
}) => {
  const { userRole, canAccess } = useRoleAccess();

  // Check role-based access
  const hasRoleAccess = allowedRoles ? allowedRoles.includes(userRole) : true;
  
  // Check resource-based access
  const hasResourceAccess = resource ? canAccess(resource) : true;

  const hasAccess = hasRoleAccess && hasResourceAccess;

  if (!hasAccess) {
    if (fallback) {
      return <>{fallback}</>;
    }

    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Card className="max-w-md mx-auto">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-red-100 rounded-full">
                <Shield className="h-8 w-8 text-red-600" />
              </div>
            </div>
            <CardTitle className="flex items-center justify-center text-red-600">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Access Restricted
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-gray-600 mb-4">
              You don't have permission to access this resource.
            </p>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-sm text-gray-500">
                Your role: <span className="font-medium capitalize">{userRole}</span>
              </p>
              {resource && (
                <p className="text-sm text-gray-500">
                  Required access: <span className="font-medium capitalize">{resource}</span>
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
};