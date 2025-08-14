'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { cn } from '../../lib/utils';
import { CONFIG } from '../../config-global';
import { ChevronDown, ChevronRight, X } from 'lucide-react';
import { NavSection, NavItem } from './config-nav-dashboard';

// ----------------------------------------------------------------------

interface SidebarProps {
  navData: NavSection[];
  open: boolean;
  onClose: () => void;
}

interface SidebarContentProps {
  navData: NavSection[];
  pathname: string;
  expandedItems: Record<string, boolean>;
  toggleExpanded: (title: string) => void;
  isActive: (path: string) => boolean;
  isChildActive: (children?: NavItem[]) => boolean;
  onItemClick?: () => void;
}

interface NavItemProps {
  item: NavItem;
  pathname: string;
  expandedItems: Record<string, boolean>;
  toggleExpanded: (title: string) => void;
  isActive: (path: string) => boolean;
  isChildActive: (children?: NavItem[]) => boolean;
  onItemClick?: () => void;
}

export function Sidebar({ navData, open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleExpanded = (title: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  const isActive = (path: string) => {
    return pathname === path || pathname.startsWith(path + '/');
  };

  const isChildActive = (children?: NavItem[]): boolean => {
    return children?.some(child => isActive(child.path)) ?? false;
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-grey-300 shadow-hms-1">
        <SidebarContent 
          navData={navData}
          pathname={pathname}
          expandedItems={expandedItems}
          toggleExpanded={toggleExpanded}
          isActive={isActive}
          isChildActive={isChildActive}
        />
      </div>

      {/* Mobile Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-grey-300 shadow-hms-2 transform transition-transform duration-300 ease-in-out lg:hidden",
        open ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between p-4 border-b border-grey-200">
          <h2 className="text-h6 text-grey-800">{CONFIG.site.name}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-md hover:bg-grey-100 transition-colors"
          >
            <X className="w-5 h-5 text-grey-600" />
          </button>
        </div>
        
        <SidebarContent 
          navData={navData}
          pathname={pathname}
          expandedItems={expandedItems}
          toggleExpanded={toggleExpanded}
          isActive={isActive}
          isChildActive={isChildActive}
          onItemClick={onClose}
        />
      </div>
    </>
  );
}

// ----------------------------------------------------------------------

function SidebarContent({ 
  navData, 
  pathname, 
  expandedItems, 
  toggleExpanded, 
  isActive, 
  isChildActive,
  onItemClick 
}: SidebarContentProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="hidden lg:flex items-center px-6 py-4 border-b border-grey-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary-main rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">HMS</span>
          </div>
          <span className="text-h6 text-grey-800 font-semibold">
            {CONFIG.site.name.split(' ').slice(0, 2).join(' ')}
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-8 overflow-y-auto">
        {navData.map((section) => (
          <div key={section.subheader}>
            <h3 className="text-overline text-grey-600 mb-4 px-2">
              {section.subheader}
            </h3>
            <ul className="space-y-1">
              {section.items.map((item) => (
                <NavItemComponent
                  key={item.title}
                  item={item}
                  pathname={pathname}
                  expandedItems={expandedItems}
                  toggleExpanded={toggleExpanded}
                  isActive={isActive}
                  isChildActive={isChildActive}
                  onItemClick={onItemClick}
                />
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-grey-200">
        <div className="text-caption text-grey-500 text-center">
          Version {CONFIG.site.version}
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------

function NavItemComponent({ 
  item, 
  pathname, 
  expandedItems, 
  toggleExpanded, 
  isActive, 
  isChildActive,
  onItemClick 
}: NavItemProps) {
  const hasChildren = item.children && item.children.length > 0;
  const isExpanded = expandedItems[item.title];
  const isItemActive = isActive(item.path);
  const hasActiveChild = hasChildren && isChildActive(item.children);

  const handleClick = () => {
    if (hasChildren) {
      toggleExpanded(item.title);
    } else if (onItemClick) {
      onItemClick();
    }
  };

  return (
    <li>
      {hasChildren ? (
        <button
          onClick={handleClick}
          className={cn(
            "w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors",
            (isItemActive || hasActiveChild)
              ? "bg-primary-lighter text-primary-dark"
              : "text-grey-700 hover:bg-grey-100"
          )}
        >
          <div className="flex items-center space-x-3">
            <span className="text-lg">{item.icon}</span>
            <span className="text-body2 font-medium">{item.title}</span>
          </div>
          {isExpanded ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>
      ) : (
        <Link
          href={item.path}
          onClick={onItemClick}
          className={cn(
            "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors",
            isItemActive
              ? "bg-primary-lighter text-primary-dark"
              : "text-grey-700 hover:bg-grey-100"
          )}
        >
          <span className="text-lg">{item.icon}</span>
          <span className="text-body2 font-medium">{item.title}</span>
        </Link>
      )}

      {/* Children */}
      {hasChildren && isExpanded && (
        <ul className="mt-2 ml-6 space-y-1">
          {item.children!.map((child) => (
            <li key={child.title}>
              <Link
                href={child.path}
                onClick={onItemClick}
                className={cn(
                  "block px-3 py-2 rounded-md text-body2 transition-colors",
                  isActive(child.path)
                    ? "bg-primary-lighter text-primary-dark font-medium"
                    : "text-grey-600 hover:bg-grey-100 hover:text-grey-800"
                )}
              >
                {child.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}