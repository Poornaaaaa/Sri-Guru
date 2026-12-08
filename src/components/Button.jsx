import { Link } from 'react-router-dom';

const variants = {
  primary:
    'bg-yellow-gradient text-charcoal font-semibold shadow-glow hover:brightness-105 active:scale-[0.98]',
  secondary:
    'bg-white dark:bg-gray-900 text-charcoal dark:text-gray-100 border border-gray-200 dark:border-gray-700 font-semibold shadow-sm hover:border-brand-yellow hover:bg-brand-tint/60 dark:hover:bg-gray-800 active:scale-[0.98]',
  dark:
    'bg-charcoal dark:bg-white text-white dark:text-charcoal font-semibold hover:bg-gray-800 dark:hover:bg-gray-100 active:scale-[0.98]',
  ghost:
    'bg-brand-tint dark:bg-brand-yellow/15 text-charcoal dark:text-brand-yellow font-semibold hover:bg-brand-yellow/25 active:scale-[0.98]',
};

const sizes = {
  sm: 'px-4 py-2 text-sm rounded-xl',
  md: 'px-6 py-3 text-sm sm:text-base rounded-2xl',
  lg: 'px-7 py-3.5 text-base rounded-2xl',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed ${
    variants[variant] || variants.primary
  } ${sizes[size] || sizes.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
