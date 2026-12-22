import React, { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  helperText,
  icon,
  className = "",
  id,
  ...props
}, ref) => {
  const inputId = id || (label ? `input-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  
  const baseStyles = "w-full p-3 border rounded-lg transition-all focus:outline-none focus:ring-2";
  const stateStyles = error 
    ? "border-red-500 bg-red-50 focus:ring-red-500 text-red-900" 
    : "border-neutral-300 bg-white focus:ring-primary focus:border-transparent";

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-semibold text-neutral-700">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">
            {icon}
          </div>
        )}
        <input
          id={inputId}
          ref={ref}
          className={`${baseStyles} ${stateStyles} ${icon ? 'pl-10' : ''}`}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...props}
        />
      </div>
      {error && (
        <span id={`${inputId}-error`} className="text-xs font-medium text-red-600">
          {error}
        </span>
      )}
      {helperText && !error && (
        <span id={`${inputId}-helper`} className="text-xs text-neutral-500">
          {helperText}
        </span>
      )}
    </div>
  );
});

Input.displayName = "Input";

export default Input;
