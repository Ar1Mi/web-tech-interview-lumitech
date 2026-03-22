import { FC } from 'react';
import { cn } from 'shared/lib';

export const BackgroundLayer: FC = () => {
    return (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[linear-gradient(135deg,#0a0a0f_0%,#0f0a1e_40%,#0d0618_70%,#0a0a14_100%)]">
            {/* Grid Overlay */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage:
                        'repeating-linear-gradient(rgba(139, 92, 246, 0.5) 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, rgba(139, 92, 246, 0.5) 1px, transparent 1px, transparent 60px)',
                    backgroundSize: '60px 60px',
                }}
            />
            {/* Abstract Blobs */}
            <div className="absolute -left-[10%] -top-[10%] h-[500px] w-[500px] rounded-full bg-[#7c3aed] opacity-20 blur-[60px]" />
            <div className="absolute -bottom-[20%] -right-[10%] h-[600px] w-[600px] rounded-full bg-[#4f46e5] opacity-15 blur-[80px]" />
            <div className="absolute right-[10%] top-[30%] h-[300px] w-[300px] rounded-full bg-[#a855f7] opacity-10 blur-[50px]" />
        </div>
    );
};
