import { cn } from '@/lib/utils';

const sizes = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
} as const;

interface AvatarProps {
  src?: string;
  name: string;
  size?: keyof typeof sizes;
  className?: string;
}

/** Extract initials from full name for fallback avatar */
function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function Avatar({ src, name, size = 'md', className }: AvatarProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={cn('rounded-full object-cover', sizes[size], className)}
      />
    );
  }

  // Fallback: initials on colored background
  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-full bg-blue-600 font-medium text-white',
        sizes[size],
        className,
      )}
      title={name}
    >
      {getInitials(name)}
    </div>
  );
}
