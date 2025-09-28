import { clsx } from 'clsx';
import { LuLoaderCircle } from 'react-icons/lu';

import { forwardRef } from 'react';

import { ButtonSize, ButtonType } from './types';
import type { ButtonProps } from './types';

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      size = ButtonSize.MEDIUM,
      btnType = ButtonType.PRIMARY,
      loading,
      disabled,
      children,
      className,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const baseClasses =
      'inline-flex items-center justify-center font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const sizeClasses = {
      [ButtonSize.SMALL]: 'px-3 py-1.5 text-sm',
      [ButtonSize.MEDIUM]: 'px-4 py-2 text-sm',
      [ButtonSize.LARGE]: 'px-6 py-3 text-base',
    };

    const typeClasses = {
      [ButtonType.PRIMARY]:
        'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
      [ButtonType.SECONDARY]:
        'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500',
      [ButtonType.OUTLINE]:
        'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-blue-500',
      [ButtonType.GHOST]: 'text-gray-700 hover:bg-gray-100 focus:ring-gray-500',
      [ButtonType.DANGER]:
        'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
    };

    const buttonClasses = clsx(
      baseClasses,
      sizeClasses[size],
      typeClasses[btnType],
      disabled && 'opacity-50 cursor-not-allowed',
      loading && 'cursor-wait',
      className
    );

    return (
      <button
        ref={ref}
        type={type}
        {...props}
        disabled={disabled || loading}
        className={buttonClasses}
      >
        {loading ? (
          <span className="flex items-center">
            <LuLoaderCircle size={20} className="animate-spin mr-2" />
            Завантаження...
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
