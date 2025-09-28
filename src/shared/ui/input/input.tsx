import { clsx } from 'clsx';

import { forwardRef } from 'react';

import type { InputProps } from './types';

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      labelBottom,
      error,
      errorRelative = false,
      addOnStart,
      addOnEnd,
      className,
      ...props
    },
    ref
  ) => {
    const inputClasses = clsx(
      'block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50 disabled:text-gray-500',
      error && 'border-red-300 focus:ring-red-500 focus:border-red-500',
      className
    );

    const containerClasses = clsx(
      'relative',
      addOnStart && 'pl-10',
      addOnEnd && 'pr-10'
    );

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {label}
          </label>
        )}

        <div className={containerClasses}>
          {addOnStart && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              {addOnStart}
            </div>
          )}

          <input ref={ref} className={inputClasses} {...props} />

          {addOnEnd && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              {addOnEnd}
            </div>
          )}
        </div>

        {labelBottom && (
          <p className="mt-1 text-sm text-gray-500">{labelBottom}</p>
        )}

        {error && (
          <p
            className={clsx(
              'mt-1 text-sm text-red-600',
              errorRelative && 'absolute'
            )}
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
