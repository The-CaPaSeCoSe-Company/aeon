'use client';

import { exampleEstimates } from '@/lib/data/examples';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Save, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function Stage4Page({ params }: { params: { id: string } }) {
    const estimate = exampleEstimates.find(e => e.id === params.id);
    if (!estimate) notFound();
    const boq = estimate.stage4;

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-7xl mx-auto">
                <Link
                    href={`/estimates/${estimate.id}`}
                    className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors mb-4"
                >
                    <ArrowLeft size={20} />
                    Back to Estimate
                </Link>

                <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-construction-500 flex items-center justify-center text-white font-bold text-xl">
                        4
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                            Stage 4: Take-off & Quantification
                        </h1>
                        <p className="text-slate-600 dark:text-slate-400">
                            Generate detailed bill of quantities for materials and labour
                        </p>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="glass-card p-6">
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Total Tonnage</p>
                        <p className="text-3xl font-bold text-gradient">{boq?.totalTonnage.toFixed(2)}</p>
                        <p className="text-xs text-slate-500 mt-1">tonnes</p>
                    </div>
                    <div className="glass-card p-6">
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Total Labour</p>
                        <p className="text-3xl font-bold text-gradient">{boq?.labour.total.toLocaleString()}</p>
                        <p className="text-xs text-slate-500 mt-1">hours</p>
                    </div>
                    <div className="glass-card p-6">
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Components</p>
                        <p className="text-3xl font-bold text-gradient">{boq?.components.length}</p>
                        <p className="text-xs text-slate-500 mt-1">line items</p>
                    </div>
                    <div className="glass-card p-6">
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Waste Factor</p>
                        <p className="text-3xl font-bold text-gradient">{boq?.wasteFactor}%</p>
                        <p className="text-xs text-slate-500 mt-1">applied</p>
                    </div>
                </div>

                {/* Component BOQ */}
                <div className="glass-card p-6 mb-8">
                    <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="text-2xl">📦</span>
                        Component Bill of Quantities
                    </h2>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b-2 border-slate-300 dark:border-slate-700">
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Category</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Description</th>
                                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Quantity</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Unit</th>
                                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Unit Wt (kg)</th>
                                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Total Wt (kg)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {boq?.components.map((item, i) => (
                                    <tr key={item.id} className="border-b border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                        <td className="py-3 px-4">
                                            <span className="badge badge-status-progress capitalize">{item.category}</span>
                                        </td>
                                        <td className="py-3 px-4 text-slate-900 dark:text-white">{item.description}</td>
                                        <td className="py-3 px-4 text-right font-mono text-slate-900 dark:text-white font-semibold">
                                            {item.quantity.toLocaleString()}
                                        </td>
                                        <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{item.unit}</td>
                                        <td className="py-3 px-4 text-right font-mono text-slate-600 dark:text-slate-400">
                                            {item.unitWeight || '-'}
                                        </td>
                                        <td className="py-3 px-4 text-right font-mono text-slate-900 dark:text-white font-semibold">
                                            {item.totalWeight?.toLocaleString() || '-'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot>
                                <tr className="bg-slate-100 dark:bg-slate-800 font-bold">
                                    <td colSpan={5} className="py-3 px-4 text-slate-900 dark:text-white">Total</td>
                                    <td className="py-3 px-4 text-right font-mono text-gradient">
                                        {boq?.components.reduce((sum, item) => sum + (item.totalWeight || 0), 0).toLocaleString()} kg
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>

                {/* Labour Estimate */}
                <div className="glass-card p-6 mb-8">
                    <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="text-2xl">👷</span>
                        Labour Estimate
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Task Breakdown</h3>
                            <div className="space-y-3">
                                <LabourRow label="Erection" hours={boq?.labour.erection.hours} />
                                <LabourRow label="Modification" hours={boq?.labour.modification.hours} />
                                <LabourRow label="Dismantle" hours={boq?.labour.dismantle.hours} />
                                <LabourRow label="Supervision" hours={boq?.labour.supervision.hours} />
                                <div className="pt-3 border-t-2 border-slate-300 dark:border-slate-700">
                                    <LabourRow label="Total Hours" hours={boq?.labour.total} bold />
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Complexity Multipliers</h3>
                            <div className="space-y-3">
                                {boq?.labour.complexityMultipliers.highRise && (
                                    <MultiplierRow label="High-Rise (>30m)" multiplier={boq.labour.complexityMultipliers.highRise} />
                                )}
                                {boq?.labour.complexityMultipliers.highRiskCulture && (
                                    <MultiplierRow label="High-Risk Culture" multiplier={boq.labour.complexityMultipliers.highRiskCulture} />
                                )}
                                <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                                    <p className="text-sm text-blue-900 dark:text-blue-100">
                                        <CheckCircle2 className="inline mr-2" size={16} />
                                        Productivity: {boq?.labour.erection.productivity} tonnes/crew/day
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Risk Allowances */}
                <div className="glass-card p-6 mb-8">
                    <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="text-2xl">⚠️</span>
                        Risk Allowances
                    </h2>

                    <div className="space-y-4">
                        {boq?.riskAllowances.map((risk, i) => (
                            <div key={i} className="p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
                                <div className="flex items-start justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <AlertTriangle className="text-yellow-600 dark:text-yellow-400" size={20} />
                                        <h3 className="font-semibold text-slate-900 dark:text-white capitalize">{risk.type}</h3>
                                    </div>
                                    <span className="badge badge-status-review">{risk.percentage}%</span>
                                </div>
                                <p className="text-sm text-slate-700 dark:text-slate-300 mb-2">{risk.description}</p>
                                <p className="text-sm font-mono text-slate-600 dark:text-slate-400">
                                    Allowance: {risk.value} hours
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <Link href={`/estimates/${estimate.id}/stage-3`} className="btn-secondary flex items-center gap-2">
                        <ArrowLeft size={18} />
                        Previous Stage
                    </Link>

                    <div className="flex gap-3">
                        <button className="btn-secondary flex items-center gap-2">
                            <Save size={18} />
                            Save Draft
                        </button>
                        <Link href={`/estimates/${estimate.id}/stage-5`} className="btn-primary flex items-center gap-2">
                            Complete & Continue
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

function LabourRow({ label, hours, bold }: { label: string; hours?: number; bold?: boolean }) {
    return (
        <div className="flex items-center justify-between py-2">
            <span className={`${bold ? 'font-bold' : ''} text-slate-700 dark:text-slate-300`}>{label}</span>
            <span className={`${bold ? 'font-bold text-lg' : ''} font-mono text-slate-900 dark:text-white`}>
                {hours?.toLocaleString() || 0} hrs
            </span>
        </div>
    );
}

function MultiplierRow({ label, multiplier }: { label: string; multiplier: number }) {
    return (
        <div className="flex items-center justify-between p-3 rounded-lg bg-slate-100 dark:bg-slate-800">
            <span className="text-sm text-slate-700 dark:text-slate-300">{label}</span>
            <span className="font-mono font-semibold text-construction-500">×{multiplier}</span>
        </div>
    );
}
