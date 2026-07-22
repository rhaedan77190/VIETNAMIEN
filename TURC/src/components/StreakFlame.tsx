interface StreakFlameProps {
  streakDays: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export function StreakFlame({
  streakDays,
  size = 'md',
  showLabel = true,
  className = ''
}: StreakFlameProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-10 h-10'
  }[size];

  return (
    <div
      id="streak-flame-container"
      data-testid="streak-flame-indicator"
      className={`inline-flex items-center space-x-1.5 ${className}`}
    >
      {/* Animated SVG Flame */}
      <div className="relative flex items-center justify-center">
        <svg
          className={`${sizeClasses} animate-flame transition-all`}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2C11.5 5 9.5 7 8 8.5C6 10.5 5 12.5 5 15C5 18.866 8.134 22 12 22C15.866 22 19 18.866 19 15C19 11 16 8 14 6C14 8 13 9 12 9.5C11.5 8.5 11.5 7 12 2Z"
            fill="url(#flame-outer-grad)"
          />
          <path
            d="M12 9C11.5 11 10.2 12.2 9.5 13C8.5 14 8 15 8 16.5C8 18.709 9.791 20.5 12 20.5C14.209 20.5 16 18.709 16 16.5C16 14 14.5 12.5 13.5 11.5C13 12.2 12.5 12.8 12 13C11.7 12 11.8 10.5 12 9Z"
            fill="url(#flame-inner-grad)"
          />
          <defs>
            <linearGradient id="flame-outer-grad" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="40%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#dc2626" />
            </linearGradient>
            <linearGradient id="flame-inner-grad" x1="12" y1="9" x2="12" y2="20.5" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {showLabel && (
        <span className="font-extrabold tracking-tight">
          {streakDays} {streakDays === 1 ? 'Jour' : 'Jours'}
        </span>
      )}
    </div>
  );
}
