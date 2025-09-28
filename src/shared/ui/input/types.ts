import type { InputHTMLAttributes } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string | React.ReactNode;
  labelBottom?: string | React.ReactNode;
  error?: string;
  errorRelative?: boolean;
  addOnStart?: React.ReactNode;
  addOnEnd?: React.ReactNode;
  mask?: string;
}
