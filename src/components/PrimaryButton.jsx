import React from 'react';

export function PrimaryButton({ 
  children, 
  variant = 'default', 
  size = 'default',
  disabled = false,
  loading = false,
  onClick,
  className = '',
  ...props 
}) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'destructive':
        return 'bg-red-500 hover:bg-red-600 text-white';
      case 'outline':
        return 'border border-accent text-accent hover:bg-accent hover:text-bg';
      case 'ghost':
        return 'text-accent hover:bg-accent hover:bg-opacity-10';
      default:
        return 'bg-accent hover:bg-orange-400 text-bg';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1.5 text-sm';
      case 'lg':
        return 'px-8 py-4 text-lg';
      default:
        return 'px-6 py-3 text-base';
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        font-medium rounded-md transition-all duration-250 
        disabled:opacity-50 disabled:cursor-not-allowed
        ${getVariantClasses()}
        ${getSizeClasses()}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          <span>Loading...</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
}