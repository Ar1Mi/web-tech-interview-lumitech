import { FC } from 'react';

interface ProgressBarProps {
    completed: number;
    total: number;
}

export const ProgressBar: FC<ProgressBarProps> = ({ completed, total }) => {
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    return (
        <div className="w-full">
            <div className="h-[6px] w-full rounded-full bg-[rgba(255,255,255,0.06)] relative overflow-hidden">
                <div
                    className="h-full rounded-full absolute left-0 top-0 transition-all duration-700 ease-out"
                    style={{
                        width: `${percentage}%`,
                        background: 'linear-gradient(90deg, #7c3aed, #a855f7, #c084fc)',
                        boxShadow: '0 0 10px rgba(168, 85, 247, 0.6)',
                    }}
                />
            </div>
        </div>
    );
};
