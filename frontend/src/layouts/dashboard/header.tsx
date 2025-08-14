'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Menu,
  Search,
  Bell,
  Settings,
  User,
  LogOut,
  Moon,
  Sun
} from 'lucide-react';
import { cn } from '../../lib/utils';

// ----------------------------------------------------------------------

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleLogout = () => {
    // Add logout logic here
    router.push('/login');
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header className="bg-white border-b border-grey-200 shadow-hms-1 z-30">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left side */}
        <div className="flex items-center space-x-4">
          {/* Mobile menu button */}
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-md hover:bg-grey-100 transition-colors"
          >
            <Menu className="w-5 h-5 text-grey-600" />
          </button>

          {/* Search */}
          <div className="hidden md:flex items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-grey-400" />
              <input
                type="text"
                placeholder="Search patients, appointments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-80 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-main focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md hover:bg-grey-100 transition-colors"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-grey-600" />
            ) : (
              <Moon className="w-5 h-5 text-grey-600" />
            )}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-md hover:bg-grey-100 transition-colors relative"
            >
              <Bell className="w-5 h-5 text-grey-600" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-error-main rounded-full"></span>
            </button>

            {/* Notifications dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-hms-3 border border-grey-200 z-50">
                <div className="p-4 border-b border-grey-200">
                  <h3 className="text-h6 text-grey-800">Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  <div className="p-4 hover:bg-grey-50 border-b border-grey-100">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary-main rounded-full mt-2"></div>
                      <div>
                        <p className="text-body2 text-grey-800">New appointment scheduled</p>
                        <p className="text-caption text-grey-600">John Doe - 2:00 PM today</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 hover:bg-grey-50 border-b border-grey-100">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-warning-main rounded-full mt-2"></div>
                      <div>
                        <p className="text-body2 text-grey-800">Payment overdue</p>
                        <p className="text-caption text-grey-600">Invoice #INV-001 - $250.00</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4 border-t border-grey-200">
                  <button className="text-primary-main text-body2 font-medium hover:text-primary-dark">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-3 p-2 rounded-md hover:bg-grey-100 transition-colors"
            >
              <div className="w-8 h-8 bg-primary-main rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="hidden md:block text-left">
                <p className="text-body2 font-medium text-grey-800">Dr. Smith</p>
                <p className="text-caption text-grey-600">Administrator</p>
              </div>
            </button>

            {/* User dropdown */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-hms-3 border border-grey-200 z-50">
                <div className="py-2">
                  <button className="flex items-center space-x-3 w-full px-4 py-2 text-left hover:bg-grey-50 transition-colors">
                    <User className="w-4 h-4 text-grey-600" />
                    <span className="text-body2 text-grey-800">Profile</span>
                  </button>
                  <button className="flex items-center space-x-3 w-full px-4 py-2 text-left hover:bg-grey-50 transition-colors">
                    <Settings className="w-4 h-4 text-grey-600" />
                    <span className="text-body2 text-grey-800">Settings</span>
                  </button>
                  <hr className="my-2 border-grey-200" />
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-3 w-full px-4 py-2 text-left hover:bg-grey-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4 text-grey-600" />
                    <span className="text-body2 text-grey-800">Sign out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}