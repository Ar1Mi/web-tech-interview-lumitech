import { FC } from 'react';

interface FooterProps {
    onClearCompleted: () => void;
}

export const Footer: FC<FooterProps> = ({ onClearCompleted }) => {
    return (
        <div className="mt-6 flex justify-end">
            <button
                onClick={onClearCompleted}
                className="rounded-xl border border-violet-500/20 bg-white/5 px-4 py-2 text-sm font-medium text-white/50 transition-all duration-300 hover:bg-white/10 hover:text-white"
            >
                Clear completed
            </button>
        </div>
    );
};
