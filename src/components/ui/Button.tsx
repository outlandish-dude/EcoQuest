import { ButtonHTMLAttributes, forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {

    // Using the classes defined in index.css
    const baseClass = {
      primary: 'btn-primary',
      secondary: 'btn-secondary',
      ghost: 'btn-ghost',
      outline: 'border border-surface-border bg-transparent hover:bg-surface-hover text-white rounded-xl px-4 py-2 flex items-center justify-center gap-2 transition-colors',
    }[variant];

    const sizeClass = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2',
      lg: 'px-6 py-3 text-lg',
    }[size];

    return (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <motion.button
        ref={ref}
        whileTap={{ scale: props.disabled || isLoading ? 1 : 0.97 }}
        whileHover={{ scale: props.disabled || isLoading ? 1 : 1.01 }}
        className={cn(baseClass, sizeClass, className, isLoading && "opacity-70 cursor-wait")}
        disabled={isLoading || props.disabled}
        {...(props as any)}
      >
        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
