import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

type ContentSectionProps = {
  id: string;
  title: string;
  content: string;
  className?: string;
};

export default function ContentSection({ id, title, content, className }: ContentSectionProps) {
  return (
    <section id={id} className={cn('py-16 sm:py-24 relative z-10', className)}>
      <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">{title}</h2>
            <p className="mt-6 text-lg leading-8 text-foreground/80">{content}</p>
          </div>
      </div>
    </section>
  );
}

export function ContentSectionSkeleton() {
  return (
    <div className="container mx-auto px-4 py-16 sm:py-24">
       <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
            <Skeleton className="h-10 w-3/4" />
            <div className="mt-6 space-y-3 w-full">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-5/6" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-3/4" />
            </div>
        </div>
    </div>
  );
}
