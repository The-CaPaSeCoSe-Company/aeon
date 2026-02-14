'use client';

import { AlertCircle, CheckCircle2, FileText, AlertTriangle } from 'lucide-react';
import { identifyApplicableCodes } from '@/lib/calculations/prediction-engine';

export interface ComplianceChecklistProps {
    height: number;
    systemType: 'layher' | 'steel-tube';
    hasPublicInterface: boolean;
    hasStairs: boolean;
    loadingClass: 'light' | 'medium' | 'heavy';
    windExposure: 'low' | 'medium' | 'high';
    facadeType: string;
}

export default function ComplianceChecklist(props: ComplianceChecklistProps) {
    const applicableCodes = identifyApplicableCodes(props);

    return (
        <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
                <FileText className="text-blue-500" size={24} />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    Compliance Standards
                </h3>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                Based on project parameters, the following Australian/New Zealand standards apply:
            </p>

            <div className="space-y-4">
                {applicableCodes.map((code, index) => (
                    <div
                        key={index}
                        className={`border-2 rounded-lg p-4 ${code.requiresEngineeredDesign
                                ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                                : 'border-blue-500/30 bg-blue-50 dark:bg-blue-900/10'
                            }`}
                    >
                        {/* Header */}
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-2">
                                {code.requiresEngineeredDesign ? (
                                    <AlertTriangle className="text-orange-500 flex-shrink-0" size={20} />
                                ) : (
                                    <CheckCircle2 className="text-blue-500 flex-shrink-0" size={20} />
                                )}
                                <h4 className="font-semibold text-slate-900 dark:text-white">
                                    {code.standard}
                                </h4>
                            </div>
                            {code.requiresEngineeredDesign && (
                                <span className="px-2 py-1 text-xs font-medium bg-orange-500 text-white rounded">
                                    Engineered Design Required
                                </span>
                            )}
                        </div>

                        {/* Reasoning */}
                        <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
                            {code.reasoning}
                        </p>

                        {/* Clauses */}
                        <div className="mb-3">
                            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                                Applicable Clauses:
                            </p>
                            <ul className="space-y-1">
                                {code.clauses.map((clause, clauseIndex) => (
                                    <li
                                        key={clauseIndex}
                                        className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2"
                                    >
                                        <span className="text-blue-500 flex-shrink-0">•</span>
                                        <span>{clause}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Inspections */}
                        <div className="pt-3 border-t border-slate-300 dark:border-slate-600">
                            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                                Required Inspections:
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {code.requiresInspection.map((inspection, inspIndex) => (
                                    <span
                                        key={inspIndex}
                                        className="px-2 py-1 text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded"
                                    >
                                        {inspection}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Summary */}
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-500/30 rounded-lg">
                <div className="flex items-start gap-2">
                    <AlertCircle className="text-blue-500 flex-shrink-0 mt-0.5" size={18} />
                    <div>
                        <p className="text-sm font-semibold text-blue-700 dark:text-blue-300 mb-1">
                            Compliance Summary
                        </p>
                        <p className="text-sm text-blue-600 dark:text-blue-400">
                            {applicableCodes.length} standards apply to this project.{' '}
                            {applicableCodes.filter(c => c.requiresEngineeredDesign).length > 0 && (
                                <span className="font-semibold">
                                    {applicableCodes.filter(c => c.requiresEngineeredDesign).length} require(s)
                                    engineered design by qualified engineer.
                                </span>
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
