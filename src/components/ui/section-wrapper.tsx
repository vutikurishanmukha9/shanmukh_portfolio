import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/utils';

export const SectionWrapper = ({ children, className, ...props }: ComponentPropsWithoutRef<'section'>) => {
    return (
        <section
            tabIndex={-1}
            className={cn("py-12 sm:py-16 relative scroll-mt-20 sm:scroll-mt-24", className)}
            {...props}
        >
            {children}
        </section>
    );
};
