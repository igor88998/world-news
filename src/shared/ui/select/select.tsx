import { clsx } from 'clsx';

import { forwardRef, useEffect, useRef, useState } from 'react';

import type { SelectProps } from './types';

const Select = forwardRef<HTMLDivElement, SelectProps>(
  (
    {
      label,
      placeholder = 'Оберіть опцію',
      options,
      value,
      onChange,
      error,
      disabled,
      className,
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState(value || '');
    const dropdownRef = useRef<HTMLDivElement>(null);
    const selectRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find(
      (option) => option.value === selectedValue
    );

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          dropdownRef.current &&
          selectRef.current &&
          !dropdownRef.current.contains(event.target as Node) &&
          !selectRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside);
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [isOpen]);

    const handleSelect = (optionValue: string) => {
      setSelectedValue(optionValue);
      onChange?.(optionValue);
      setIsOpen(false);
    };

    const toggleDropdown = () => {
      if (!disabled) {
        setIsOpen(!isOpen);
      }
    };

    const inputClasses = clsx(
      'w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50 disabled:text-gray-500 cursor-pointer',
      error && 'border-red-300 focus:ring-red-500 focus:border-red-500',
      className
    );

    return (
      <div ref={ref} className="relative">
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {label}
          </label>
        )}

        <div className="relative">
          <div
            ref={selectRef}
            onClick={toggleDropdown}
            className={inputClasses}
          >
            <div className="flex justify-between items-center">
              <span
                className={selectedOption ? 'text-gray-900' : 'text-gray-400'}
              >
                {selectedOption ? selectedOption.label : placeholder}
              </span>
              <svg
                className={clsx(
                  'w-4 h-4 text-gray-400 transition-transform duration-200',
                  isOpen && 'rotate-180'
                )}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>

          {isOpen && (
            <div
              ref={dropdownRef}
              className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto"
            >
              {options.map((option) => (
                <div
                  key={option.value}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelect(option.value);
                  }}
                  className={clsx(
                    'px-3 py-2 cursor-pointer hover:bg-gray-100 transition-colors',
                    selectedValue === option.value && 'bg-blue-50 text-blue-600'
                  )}
                >
                  {option.label}
                </div>
              ))}
            </div>
          )}
        </div>

        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;
