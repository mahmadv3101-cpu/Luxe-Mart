import { cn, getInitials } from '@/lib/utils';
import Image from 'next/image';

interface AvatarProps {
  src?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizes = { sm: 'h-8 w-8 text-xs', md: 'h-10 w-10 text-sm', lg: 'h-12 w-12 text-base', xl: 'h-16 w-16 text-lg' };

export function Avatar({ src, name, size = 'md', className }: AvatarProps) {
  return (
    <div className={cn('relative rounded-full overflow-hidden bg-muted flex-shrink-0', sizes[size], className)}>
      {src ? (
        <Image src={src} alt={name} fill className="object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center font-medium">{getInitials(name)}</div>
      )}
    </div>
  );
}
