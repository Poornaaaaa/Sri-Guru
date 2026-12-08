import { motion } from 'framer-motion';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const alignment =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`flex flex-col max-w-2xl mb-12 ${alignment} ${className}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-tint dark:bg-brand-yellow/15 border border-brand-yellow/40 text-xs font-semibold uppercase tracking-wider text-charcoal dark:text-brand-yellow mb-3">
          <span className="w-2 h-2 rounded-full bg-brand-yellow" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold text-charcoal dark:text-white tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-muted dark:text-gray-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
