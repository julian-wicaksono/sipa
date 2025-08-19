import React from 'react';
import { MenuItem } from '../../types/menu';

interface MenuItemProps {
  item: MenuItem;
  currentView: string;
  onNavigate: (view: string) => void;
  isExpanded?: boolean;
  onToggle?: (itemId: string) => void;
  level?: number;
}

const MenuItemComponent: React.FC<MenuItemProps> = ({ 
  item, 
  currentView, 
  onNavigate, 
  isExpanded = false, 
  onToggle, 
  level = 0 
}) => {
  if (item.hidden) return null;

  const hasChildren = item.children && item.children.length > 0;
  const isActive = currentView === item.id;
  const isChildActive = item.children?.some(child => 
    child.id === currentView || child.children?.some(grandChild => grandChild.id === currentView)
  );

  const handleClick = () => {
    if (item.disabled) return;

    if (hasChildren && onToggle) {
      onToggle(item.id);
    } else if (item.onClick) {
      item.onClick();
    } else {
      onNavigate(item.id);
    }
  };

  const getButtonStyles = () => {
    const baseStyles = "w-full flex items-center transition-colors rounded-lg";
    const levelPadding = level === 0 ? "px-4 py-3" : "px-3 py-2";
    const textSize = level === 0 ? "font-medium" : "text-sm font-medium";
    
    if (item.disabled) {
      return `${baseStyles} ${levelPadding} ${textSize} text-gray-500 cursor-not-allowed opacity-50`;
    }

    if (isActive) {
      return `${baseStyles} ${levelPadding} ${textSize} bg-blue-600 text-white`;
    }

    if (hasChildren && isChildActive) {
      return `${baseStyles} ${levelPadding} ${textSize} bg-gray-800 text-white`;
    }

    return `${baseStyles} ${levelPadding} ${textSize} text-gray-300 hover:bg-gray-800 hover:text-white`;
  };

  const getIconSize = () => {
    return level === 0 ? "w-5 h-5" : "w-4 h-4";
  };

  return (
    <li className={item.className}>
      {hasChildren ? (
        <div>
          <button
            onClick={handleClick}
            className={`${getButtonStyles()} justify-between`}
            disabled={item.disabled}
            title={item.disabled ? 'This option is currently disabled' : undefined}
          >
            <div className="flex items-center space-x-3">
              <span className={getIconSize()}>{item.icon}</span>
              <span>{item.label}</span>
              {item.badge && (
                <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                  {item.badge}
                </span>
              )}
            </div>
            <svg 
              className={`w-4 h-4 transition-transform ${
                isExpanded ? 'rotate-90' : ''
              }`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          {isExpanded && (
            <ul className="mt-2 ml-6 space-y-1">
              {item.children?.map((child) => (
                <MenuItemComponent
                  key={child.id}
                  item={child}
                  currentView={currentView}
                  onNavigate={onNavigate}
                  isExpanded={onToggle ? isExpanded : false}
                  onToggle={onToggle}
                  level={level + 1}
                />
              ))}
            </ul>
          )}
        </div>
      ) : (
        <button
          onClick={handleClick}
          className={getButtonStyles()}
          disabled={item.disabled}
          title={item.disabled ? 'This option is currently disabled' : undefined}
        >
          <div className="flex items-center space-x-3">
            <span className={getIconSize()}>{item.icon}</span>
            <span>{item.label}</span>
            {item.badge && (
              <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                {item.badge}
              </span>
            )}
          </div>
        </button>
      )}
    </li>
  );
};

export default MenuItemComponent;