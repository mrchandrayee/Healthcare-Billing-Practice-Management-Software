'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { 
  Activity, 
  Bell, 
  Calendar, 
  CreditCard, 
  Home, 
  LogOut, 
  Menu, 
  Settings, 
  User, 
  Users, 
  X 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useRoleAccess } from '@/hooks/useRoleAccess';
import { cn } from '@/lib/utils';

const allNavigation = [
  { name: 'Dashboard', href: '/dashboard', icon: Home, resource: 'dashboard' },
  { name: 'Patients', href: '/patients', icon: Users, resource: 'patients' },
  { name: 'Appointments', href: '/appointments', icon: Calendar, resource: 'appointments' },
  { name: 'Billing', href: '/billing', icon: CreditCard, resource: 'billing' },
  { name: 'Claims', href: '/claims', icon: Activity, resource: 'claims' },
  { name: 'Medical Codes', href: '/medical-codes', icon: Activity, resource: 'medical-codes' },
  { name: 'Insurance Payers', href: '/insurance-payers', icon: Activity, resource: 'insurance-payers' },
  { name: 'Claims Analytics', href: '/analytics/claims', icon: Activity, resource: 'claims-analytics' },
  { name: 'Staff', href: '/staff', icon: User, resource: 'staff' },
  { name: 'Settings', href: '/settings', icon: Settings, resource: 'settings' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const { canAccess } = useRoleAccess();
  const pathname = usePathname();
  const router = useRouter();

  // Filter navigation based on user permissions
  const navigation = allNavigation.filter(item => canAccess(item.resource));

  const handleLogin = () => {
    router.push('/login');
  };

  if (!isAuthenticated) {
    return (
      <header className="bg-white shadow-sm border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Activity className="h-8 w-8 text-primary mr-2" />
              <span className="text-xl font-bold text-gray-900">
                Practice Management System
              </span>
            </div>
            <Button onClick={handleLogin}>
              Sign In
            </Button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Activity className="h-8 w-8 text-primary mr-2" />
            <Link href="/dashboard" className="text-xl font-bold text-gray-900">
              Practice Management System
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    pathname === item.href
                      ? "bg-primary text-primary-foreground"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  )}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            
            <div className="flex items-center space-x-2">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-gray-900">
                  {user?.first_name} {user?.last_name}
                </p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={logout}
                className="text-gray-600 hover:text-gray-900"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <Card className="mt-2 mb-4">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={cn(
                        "flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors",
                        pathname === item.href
                          ? "bg-primary text-primary-foreground"
                          : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                      )}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Icon className="h-5 w-5 mr-3" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </Card>
          </div>
        )}
      </div>
    </header>
  );
}