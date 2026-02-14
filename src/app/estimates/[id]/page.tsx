'use client';

import { exampleEstimates } from '@/lib/data/examples';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Download, Edit, Archive } from 'lucide-react';

export default function EstimateDetailPage({ params }: { params: { id: string } }) {
    const estimate = exampleEstimates.find(e => e.id === params.id);

    if (!estimate) {
        notFound();
    }

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        href="/dashboard"
                        className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors mb-4"
                    >
                        <ArrowLeft size={20} />
                        Back to Dashboard
                    </Link>

                    <div className="flex items-start justify-between">
                        <div>
                            <h1 className="text-4xl font-bold text-gradient mb-2">
                                {estimate.projectName}
                            </h1>
                            <p className="text-lg text-slate-600 dark:text-slate-400 font-mono">
                                {estimate.id}
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <button className="btn-secondary flex items-center gap-2">
                                <Edit size={18} />
                                Edit
                            </button>
                            <button className="btn-secondary flex items-center gap-2">
                                <Download size={18} />
                                Export PDF
                            </button>
                            <button className="btn-secondary flex items-center gap-2">
                                <Archive size={18} />
                                Archive
                            </button>
                        </div>
                    </div>
                </div>

                {/* Stage Navigation */}
                <div className="glass-card p-6 mb-8">
                    <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
                        Estimation Workflow
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {stages.map((stage) => {
                            const stageData = estimate.stages.find(s => s.stage === stage.number);
                            const isComplete = stageData?.status === 'complete';
                            const isActive = stageData?.status === 'in-progress';
                            const isPending = stageData?.status === 'pending';

                            return (
                                <Link
                                    key={stage.number}
                                    href={`/estimates/${estimate.id}/stage-${stage.number}`}
                                    className={`
                    p-4 rounded-lg border-2 transition-all duration-300
                    ${isComplete ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : ''}
                    ${isActive ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 animate-pulse' : ''}
                    ${isPending ? 'border-slate-300 dark:border-slate-700 opacity-60' : ''}
                    hover:scale-105 hover:shadow-lg
                  `}
                                >
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center font-bold
                      ${isComplete ? 'bg-green-500 text-white' : ''}
                      ${isActive ? 'bg-blue-500 text-white' : ''}
                      ${isPending ? 'bg-slate-300 dark:bg-slate-700 text-slate-600 dark:text-slate-400' : ''}
                    `}>
                                            {isComplete ? '✓' : stage.number}
                                        </div>
                                        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                                            Stage {stage.number}
                                        </span>
                                    </div>
                                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-1">
                                        {stage.name}
                                    </h3>
                                    {stageData?.completedAt && (
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            {formatDate(stageData.completedAt)}
                                        </p>
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Estimate Summary */}
                {estimate.stage5 && (
                    <div className="glass-card p-6 mb-8">
                        <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
                            Cost Summary
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <SummaryItem
                                label="Total Cost (exc GST)"
                                value={`$${estimate.stage5.totalExcGST.toLocaleString()}`}
                                highlight
                            />
                            <SummaryItem
                                label="Total Cost (inc GST)"
                                value={`$${estimate.stage5.totalIncGST.toLocaleString()}`}
                            />
                            <SummaryItem
                                label="Labour Cost"
                                value={`$${estimate.stage5.labourCosts.total.toLocaleString()}`}
                            />
                            <SummaryItem
                                label="Profit Margin"
                                value={`${estimate.stage5.profit.percentage}%`}
                            />
                        </div>
                    </div>
                )}

                {/* Project Details */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Left Column */}
                    <div className="glass-card p-6">
                        <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
                            Project Details
                        </h2>

                        {estimate.stage1 && (
                            <div className="space-y-3">
                                <DetailItem label="Client" value={estimate.stage1.clientBuilder.name} />
                                <DetailItem label="Tier" value={`Tier ${estimate.stage1.clientBuilder.tier}`} />
                                <DetailItem
                                    label="Location"
                                    value={`${estimate.stage1.project.location.city}, ${estimate.stage1.project.location.state}`}
                                />
                                <DetailItem
                                    label="Building Type"
                                    value={estimate.stage1.project.buildingType.replace('-', ' ')}
                                />
                                <DetailItem
                                    label="Structural Type"
                                    value={estimate.stage1.project.structuralType}
                                />
                            </div>
                        )}
                    </div>

                    {/* Right Column */}
                    <div className="glass-card p-6">
                        <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
                            System Configuration
                        </h2>

                        {estimate.stage3 && (
                            <div className="space-y-3">
                                <DetailItem
                                    label="System Type"
                                    value={estimate.stage3.systemType === 'layher' ? 'Layher Allround' : 'Steel Tube & Fitting'}
                                />
                                <DetailItem
                                    label="Loading Class"
                                    value={estimate.stage3.loadingClass}
                                />
                                <DetailItem
                                    label="Deck Type"
                                    value={estimate.stage3.deckType.replace('-', ' ')}
                                />
                                <DetailItem
                                    label="Total Lifts"
                                    value={estimate.stage3.bayConfiguration.totalLifts.toString()}
                                />
                                {estimate.stage4 && (
                                    <DetailItem
                                        label="Total Tonnage"
                                        value={`${estimate.stage4.totalTonnage.toFixed(2)} tonnes`}
                                    />
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

const stages = [
    { number: 1 as const, name: 'Scope Capture' },
    { number: 2 as const, name: 'Site Analysis' },
    { number: 3 as const, name: 'System Selection' },
    { number: 4 as const, name: 'Take-off & BOQ' },
    { number: 5 as const, name: 'Cost Analysis' },
    { number: 6 as const, name: 'Approval' },
];

function SummaryItem({
    label,
    value,
    highlight
}: {
    label: string;
    value: string;
    highlight?: boolean;
}) {
    return (
        <div className={`p-4 rounded-lg ${highlight ? 'bg-gradient-to-r from-primary-500/10 to-construction-500/10 border border-primary-500/30' : 'bg-slate-100 dark:bg-slate-800'}`}>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{label}</p>
            <p className={`text-2xl font-bold ${highlight ? 'text-gradient' : 'text-slate-900 dark:text-white'}`}>
                {value}
            </p>
        </div>
    );
}

function DetailItem({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex items-center justify-between py-2 border-b border-slate-200 dark:border-slate-700 last:border-0">
            <span className="text-slate-600 dark:text-slate-400">{label}</span>
            <span className="font-semibold text-slate-900 dark:text-white capitalize">{value}</span>
        </div>
    );
}

function formatDate(date: Date): string {
    return date.toLocaleDateString('en-AU', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}
