import { FC } from 'react';
import { CheckSquare } from 'lucide-react';
import { ProgressBar } from '../progress-bar';

interface HeaderProps {
    completed: number;
    total: number;
}

export const TodoHeader: FC<HeaderProps> = ({ completed, total }) => {
    const currentDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="mb-8 w-full">
            <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600/20 text-violet-400 shadow-[0_0_15px_rgba(124,58,237,0.3)] border border-violet-500/20">
                        <CheckSquare size={20} />
                    </div>
                    <div>
                        <h1 className="text-[1.5rem] font-bold tracking-[-0.02em] text-white">
                            My Tasks
                        </h1>
                        <p className="text-[0.8rem] text-[rgba(167,139,250,0.6)]">
                            {currentDate}
                        </p>
                    </div>
                </div>
                <div className="rounded-full border border-violet-500/20 bg-[rgba(124,58,237,0.2)] px-3 py-1 text-sm font-medium text-violet-300">
                    {completed}/{total} done
                </div>
            </div>
            <ProgressBar completed={completed} total={total} />
        </div>
    );
};
