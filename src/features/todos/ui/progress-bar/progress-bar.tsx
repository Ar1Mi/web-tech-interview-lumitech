import { FC } from 'react';

interface ProgressBarProps {
  completed: number;
  total: number;
}

export const ProgressBar: FC<ProgressBarProps> = ({ completed, total }) => {
  // eslint-disable-next-line no-magic-numbers
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="w-full">
      <div className="relative h-[6px] w-full overflow-hidden rounded-full bg-[rgba(255,255,255,0.06)]">
        <div
          className="absolute left-0 top-0 h-full rounded-full transition-all duration-700 ease-out"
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
