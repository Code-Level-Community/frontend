export const AvatarWithProgress = ({
                              user,
                              size = 'sm',
                              showProgress = true
                            }) => {
  const sizes = {
    sm: {
      container: 'w-10 h-10',
      avatar: 'w-9 h-9',
      text: 'text-sm',
      badge: 'w-5 h-5 text-[10px]',
      badgePosition: '-bottom-0.5 -right-0.5',
      svgSize: 44,
      radius: 19,
      strokeWidth: 2.5
    },
    lg: {
      container: 'w-28 h-28',
      avatar: 'w-24 h-24',
      text: 'text-4xl',
      badge: 'w-8 h-8 text-sm',
      badgePosition: '-bottom-1 -right-1',
      svgSize: 116,
      radius: 54,
      strokeWidth: 4
    }
  };

  const config = sizes[size];
  const progress = (user.currentXP ?? 100) / (user.nextLevelXP ?? 200);
  const circumference = 2 * Math.PI * config.radius;
  const strokeDashoffset = circumference - (progress * circumference);

  return (
    <div className={`relative ${config.container}`}>
      {showProgress && (
        <svg
          className="absolute inset-0 -rotate-90"
          width={config.svgSize}
          height={config.svgSize}
          viewBox={`0 0 ${config.svgSize} ${config.svgSize}`}
        >
          <circle
            cx={config.svgSize / 2}
            cy={config.svgSize / 2}
            r={config.radius}
            stroke="hsl(var(--border))"
            strokeWidth={config.strokeWidth}
            fill="none"
            opacity="0.2"
          />
          <circle
            cx={config.svgSize / 1.85}
            cy={config.svgSize / 2.2}
            r={config.radius}
            stroke="hsl(var(--secondary))"
            strokeWidth={config.strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-500 ease-out"
          />
        </svg>
      )}

      <div className={`${config.avatar} rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold ${config.text} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`}>
        {user.avatar ? (
          <img
            src={user.avatar}
            alt={user.username}
            className="w-full h-full rounded-full object-cover"
          />
        ) : (
          user?.username?.charAt(0).toUpperCase()
        )}
      </div>

      {showProgress && (
        <div className={`absolute ${config.badgePosition} ${config.badge} rounded-full bg-secondary text-primary-foreground flex items-center justify-center font-bold border-2 border-background`}>
          {user.level ?? 1}
        </div>
      )}
    </div>
  );
};
