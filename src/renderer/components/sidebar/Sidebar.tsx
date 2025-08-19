import React, { useState, useEffect } from 'react';
import { MenuItem } from '../../types/menu';
import { createMenuConfig } from '../../config/menuConfig';
import MenuItemComponent from './MenuItemComponent';
import { LanguageSwitcher, useTranslation } from '../../translations';

interface SidebarProps {
  username: string;
  userRole?: string;
  currentView: string;
  onNavigate: (view: string) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ username, userRole, currentView, onNavigate, onLogout }) => {
  const { t } = useTranslation();
  const menuItems = createMenuConfig();
  
  // Helper function to find all child item IDs recursively
  const getAllChildIds = (items: MenuItem[]): string[] => {
    const childIds: string[] = [];
    
    const extractIds = (menuItems: MenuItem[]) => {
      menuItems.forEach(item => {
        if (item.children) {
          item.children.forEach(child => {
            childIds.push(child.id);
            if (child.children) {
              extractIds(child.children);
            }
          });
        }
      });
    };
    
    extractIds(items);
    return childIds;
  };

  // Auto-expand sections based on current view
  const getInitialExpandedSections = (): string[] => {
    const expandedSections: string[] = [];
    
    menuItems.forEach(item => {
      if (item.children) {
        const childIds = getAllChildIds([item]);
        if (childIds.includes(currentView)) {
          expandedSections.push(item.id);
        }
      }
    });
    
    return expandedSections;
  };

  const [expandedSections, setExpandedSections] = useState<string[]>(
    getInitialExpandedSections()
  );

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  // Auto-expand sections when navigating to child items
  useEffect(() => {
    const requiredExpanded = getInitialExpandedSections();
    const currentExpanded = expandedSections;
    
    const needsUpdate = requiredExpanded.some(id => !currentExpanded.includes(id));
    
    if (needsUpdate) {
      setExpandedSections(prev => {
        const newExpanded = [...prev];
        requiredExpanded.forEach(id => {
          if (!newExpanded.includes(id)) {
            newExpanded.push(id);
          }
        });
        return newExpanded;
      });
    }
  }, [currentView]);

  return (
    <div className="bg-gray-900 text-white w-64 min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-700">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-blue-400 mb-1">{t('app.title')}</h1>
          <p className="text-sm text-gray-400">{t('app.subtitle')}</p>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium">{username.charAt(0).toUpperCase()}</span>
          </div>
          <div>
            <p className="text-sm font-medium">{username}</p>
            <p className="text-xs text-gray-400">{userRole || t('sidebar.staff')}</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <MenuItemComponent
              key={item.id}
              item={item}
              currentView={currentView}
              onNavigate={onNavigate}
              isExpanded={expandedSections.includes(item.id)}
              onToggle={toggleSection}
            />
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700 space-y-3">
        {/* Language Switcher */}
        <div>
          <p className="text-xs text-gray-400 mb-2">{t('sidebar.language')}</p>
          <LanguageSwitcher />
        </div>
        
        {/* Sign Out Button */}
        <button
          onClick={onLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-red-600 hover:text-white transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span className="font-medium">{t('sidebar.signOut')}</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;