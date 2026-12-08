export function FloatingBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden -z-10"
    >
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-tint dark:bg-brand-yellow/10 opacity-90 blur-3xl animate-float-slow" />
      <div
        className="absolute top-1/3 -left-24 w-80 h-80 rounded-full bg-brand-yellow/15 dark:bg-brand-yellow/8 blur-3xl animate-float-slow"
        style={{ animationDelay: '2s' }}
      />
      <div
        className="absolute bottom-10 right-1/4 w-64 h-64 rounded-full bg-brand-tint dark:bg-brand-yellow/10 opacity-75 blur-2xl animate-float-slow"
        style={{ animationDelay: '3.5s' }}
      />
    </div>
  );
}
