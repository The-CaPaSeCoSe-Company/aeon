'use client';

import { useState } from 'react';
import { CheckCircle2, Circle, ArrowRight } from 'lucide-react';

export interface QualityGateProps {
    stage: number;
    items: string[];
    onComplete?: () => void;
    nextStageUrl?: string;
}

export default function QualityGate({ stage, items, onComplete, nextStageUrl }: QualityGateProps) {
    const [checkedItems, setCheckedItems] = useState<boolean[]>(
        new Array(items.length).fill(false)
    );

    const handleToggle = (index: number) => {
        const newCheckedItems = [...checkedItems];
        newCheckedItems[index] = !newCheckedItems[index];
        setCheckedItems(newCheckedItems);

        // Call onComplete when all items are checked
        if (newCheckedItems.every(item => item) && onComplete) {
            onComplete();
        }
    };

    const allChecked = checkedItems.every(item => item);
    const progressPercentage = (checkedItems.filter(Boolean).length / items.length) * 100;

    return (
        <div className={`glass-card p-6 border-2 transition-all duration-300 ${allChecked
                ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                : 'border-blue-500/30'
            }`}>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    Quality Gate - Stage {stage}
                </h3>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                        {checkedItems.filter(Boolean).length} / {items.length} Complete
                    </span>
                    {allChecked && (
                        <CheckCircle2 className="text-green-500" size={24} />
                    )}
                </div>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mb-6">
                <div
                    className={`h-2 rounded-full transition-all duration-500 ${allChecked ? 'bg-green-500' : 'bg-blue-500'
                        }`}
                    style={{ width: `${progressPercentage}%` }}
                />
            </div>

            {/* Checklist */}
            <div className="space-y-3 mb-6">
                {items.map((item, index) => (
                    <button
                        key={index}
                        onClick={() => handleToggle(index)}
                        className={`w-full flex items-start gap-3 p-3 rounded-lg border-2 transition-all duration-200 text-left ${checkedItems[index]
                                ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                                : 'border-slate-300 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500'
                            }`}
                    >
                        <div className="flex-shrink-0 mt-0.5">
                            {checkedItems[index] ? (
                                <CheckCircle2 className="text-green-500" size={20} />
                            ) : (
                                <Circle className="text-slate-400" size={20} />
                            )}
                        </div>
                        <span className={`text-sm ${checkedItems[index]
                                ? 'text-green-700 dark:text-green-300 line-through'
                                : 'text-slate-700 dark:text-slate-300'
                            }`}>
                            {item}
                        </span>
                    </button>
                ))}
            </div>

            {/* Proceed button */}
            {nextStageUrl && (
                <div className="flex justify-end">
                    <a
                        href={nextStageUrl}
                        className={`btn-primary flex items-center gap-2 ${!allChecked ? 'opacity-50 pointer-events-none' : ''
                            }`}
                    >
                        Proceed to Stage {stage + 1}
                        <ArrowRight size={18} />
                    </a>
                </div>
            )}

            {allChecked && (
                <div className="mt-4 p-3 bg-green-100 dark:bg-green-900/30 border border-green-500 rounded-lg">
                    <p className="text-sm text-green-700 dark:text-green-300 font-medium">
                        ✓ All quality gate items completed. Ready to proceed!
                    </p>
                </div>
            )}
        </div>
    );
}
