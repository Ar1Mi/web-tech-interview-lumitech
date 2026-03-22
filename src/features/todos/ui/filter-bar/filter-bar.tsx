'use client';

import { FC, useRef, useLayoutEffect, useState, useCallback } from 'react';
import { cn } from 'shared/lib';

export type StatusFilter = 'All' | 'Active' | 'Completed';
export type CategoryFilter = 'All' | 'WORK' | 'PERSONAL' | 'IDEAS' | 'HEALTH';

interface FilterBarProps {
    status: StatusFilter;
    category: CategoryFilter;
    onStatusChange: (status: StatusFilter) => void;
    onCategoryChange: (category: CategoryFilter) => void;
}

/** Geometry of the sliding indicator relative to its container */
interface IndicatorStyle {
    left: number;
    width: number;
    height: number;
    top: number;
    ready: boolean;     // false until the first measurement is done
}

const INITIAL: IndicatorStyle = { left: 0, width: 0, height: 0, top: 0, ready: false };

/**
 * Hook that measures the active button and returns
 * the style object for the sliding indicator.
 */
function useSlider<T extends string>(
    items: T[],
    active: T,
) {
    const containerRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<Map<T, HTMLButtonElement>>(new Map());
    const [style, setStyle] = useState<IndicatorStyle>(INITIAL);

    const setRef = useCallback(
        (key: T) => (el: HTMLButtonElement | null) => {
            if (el) itemRefs.current.set(key, el);
            else itemRefs.current.delete(key);
        },
        [],
    );

    useLayoutEffect(() => {
        const container = containerRef.current;
        const btn = itemRefs.current.get(active);
        if (!container || !btn) return;

        const cr = container.getBoundingClientRect();
        const br = btn.getBoundingClientRect();

        setStyle({
            left: br.left - cr.left,
            top: br.top - cr.top,
            width: br.width,
            height: br.height,
            ready: true,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [active]);

    return { containerRef, setRef, style };
}

export const FilterBar: FC<FilterBarProps> = ({
    status,
    category,
    onStatusChange,
    onCategoryChange,
}) => {
    const statuses: StatusFilter[] = ['All', 'Active', 'Completed'];
    const categories: CategoryFilter[] = ['All', 'WORK', 'PERSONAL', 'IDEAS', 'HEALTH'];

    const statusSlider = useSlider(statuses, status);
    const categorySlider = useSlider(categories, category);

    return (
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Status Filters */}
            <div
                ref={statusSlider.containerRef}
                className="relative flex rounded-xl border border-violet-500/10 bg-white/5 p-1"
            >
                {/* Sliding indicator */}
                {statusSlider.style.ready && (
                    <div
                        className="pointer-events-none absolute rounded-lg border border-violet-600/40 bg-violet-600/40 shadow-[0_0_12px_rgba(124,58,237,0.4)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        style={{
                            left: statusSlider.style.left,
                            top: statusSlider.style.top,
                            width: statusSlider.style.width,
                            height: statusSlider.style.height,
                        }}
                    />
                )}

                {statuses.map((s) => {
                    const isActive = status === s;
                    return (
                        <button
                            key={s}
                            ref={statusSlider.setRef(s)}
                            onClick={() => onStatusChange(s)}
                            className={cn(
                                'relative z-10 rounded-lg px-4 py-1.5 text-sm font-medium transition-colors duration-300',
                                isActive
                                    ? 'text-violet-300'
                                    : 'text-white/35 hover:text-white/60',
                            )}
                        >
                            {s}
                        </button>
                    );
                })}
            </div>

            {/* Category Filters */}
            <div
                ref={categorySlider.containerRef}
                className="relative flex flex-wrap items-center gap-2"
            >
                {/* Sliding indicator */}
                {categorySlider.style.ready && (
                    <div
                        className="pointer-events-none absolute rounded-lg border border-violet-600/40 bg-violet-600/40 shadow-[0_0_12px_rgba(124,58,237,0.4)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        style={{
                            left: categorySlider.style.left,
                            top: categorySlider.style.top,
                            width: categorySlider.style.width,
                            height: categorySlider.style.height,
                        }}
                    />
                )}

                {categories.map((c) => {
                    const isActive = category === c;
                    return (
                        <button
                            key={c}
                            ref={categorySlider.setRef(c)}
                            onClick={() => onCategoryChange(c)}
                            className={cn(
                                'relative z-10 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-300',
                                isActive
                                    ? 'text-violet-300'
                                    : 'text-white/35 hover:text-white/60',
                            )}
                        >
                            {c === 'All' ? c : c.charAt(0) + c.slice(1).toLowerCase()}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
