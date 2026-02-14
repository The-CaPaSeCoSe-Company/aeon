'use client';

import { exampleEstimates } from '@/lib/data/examples';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Save, DollarSign, TrendingUp, AlertCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

export default function Stage5Page({ params }: { params: { id: string } }) {
    const estimate = exampleEstimates.find(e => e.id === params.id);
    if (!estimate) notFound();
    const costData = estimate.stage5;

    const costBreakdown = [
        { name: 'Components', value: costData?.componentPricing.reduce((sum, c) => sum + c.total, 0) || 0, color: '#3b82f6' },
        { name: 'Labour', value: costData?.labourCosts.total || 0, color: '#f97316' },
        { name: 'Plant & Transport', value: costData?.plantAndTransport.total || 0, color: '#10b981' },
    ];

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
                        5
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                            Stage 5: Cost & Risk Analysis
                        </h1>
                        <p className="text-slate-600 dark:text-slate-400">
                            Apply unit rates, calculate total cost, and document risks
                        </p>
                    </div>
                </div>

                {/* Financial Summary */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="glass-card p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border-2 border-green-200 dark:border-green-800">
                        <DollarSign className="text-green-600 dark:text-green-400 mb-2" size={32} />
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Final Price (inc GST)</p>
                        <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                            ${costData?.totalIncGST.toLocaleString()}
                        </p>
                    </div>
                    <div className="glass-card p-6">
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Subtotal</p>
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">
                            ${costData?.subtotal.toLocaleString()}
                        </p>
                    </div>
                    <div className="glass-card p-6">
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Profit Margin</p>
                        <p className="text-2xl font-bold text-gradient">
                            {costData?.profit.percentage}%
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            ${costData?.profit.amount.toLocaleString()}
                        </p>
                    </div>
                    <div className="glass-card p-6">
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Contingency</p>
                        <p className="text-2xl font-bold text-construction-500">
                            {costData?.contingency.percentage}%
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            ${costData?.contingency.amount.toLocaleString()}
                        </p>
                    </div>
                </div>

                {/* Cost Breakdown Chart */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <div className="glass-card p-6">
                        <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
                            Cost Distribution
                        </h2>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={costBreakdown}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={(entry) => `${entry.name}: $${(entry.value / 1000).toFixed(0)}k`}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {costBreakdown.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="glass-card p-6">
                        <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
                            Cost Build-up
                        </h2>
                        <div className="space-y-3">
                            <CostRow label="Direct Costs" value={costData?.subtotal} />
                            <CostRow label="Contingency" value={costData?.contingency.amount} percentage={costData?.contingency.percentage} />
                            <CostRow label="Overhead" value={costData?.overhead.amount} percentage={costData?.overhead.percentage} />
                            <div className="border-t-2 border-slate-300 dark:border-slate-700 pt-3">
                                <CostRow label="Cost Base" value={costData?.costBase} bold />
                            </div>
                            <CostRow label="Profit" value={costData?.profit.amount} percentage={costData?.profit.percentage} highlight />
                            <div className="border-t-2 border-slate-300 dark:border-slate-700 pt-3">
                                <CostRow label="Total (exc GST)" value={costData?.totalExcGST} bold />
                            </div>
                            <CostRow label="GST" value={costData?.gst} />
                            <div className="border-t-2 border-green-500 pt-3">
                                <CostRow label="Total (inc GST)" value={costData?.totalIncGST} bold highlight />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Component Pricing Table */}
                <div className="glass-card p-6 mb-8">
                    <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="text-2xl">💰</span>
                        Component Pricing
                    </h2>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b-2 border-slate-300 dark:border-slate-700">
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Description</th>
                                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Qty</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Unit</th>
                                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Rate</th>
                                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Total</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Supplier</th>
                                </tr>
                            </thead>
                            <tbody>
                                {costData?.componentPricing.map((item, i) => (
                                    <tr key={i} className="border-b border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                        <td className="py-3 px-4 text-slate-900 dark:text-white">{item.description}</td>
                                        <td className="py-3 px-4 text-right font-mono text-slate-900 dark:text-white">
                                            {item.quantity.toLocaleString()}
                                        </td>
                                        <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{item.unit}</td>
                                        <td className="py-3 px-4 text-right font-mono text-slate-900 dark:text-white">
                                            ${item.unitRate}
                                        </td>
                                        <td className="py-3 px-4 text-right font-mono text-slate-900 dark:text-white font-semibold">
                                            ${item.total.toLocaleString()}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400">
                                            {item.supplier || '-'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Risk Register */}
                <div className="glass-card p-6 mb-8">
                    <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="text-2xl">🎯</span>
                        Risk Register
                    </h2>

                    <div className="space-y-4">
                        {costData?.riskRegister.map((risk) => {
                            const riskColor = {
                                high: 'red',
                                medium: 'yellow',
                                low: 'green'
                            }[risk.likelihood] || 'slate';

                            return (
                                <div key={risk.id} className="p-4 rounded-lg border-2 border-slate-200 dark:border-slate-700 hover:border-primary-500 dark:hover:border-primary-500 transition-colors">
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{risk.risk}</h3>
                                            <p className="text-sm text-slate-600 dark:text-slate-400">{risk.mitigation}</p>
                                        </div>
                                        <div className="flex gap-2 ml-4">
                                            <span className={`badge ${risk.likelihood === 'high' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' :
                                                    risk.likelihood === 'medium' ? 'badge-status-review' :
                                                        'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                                                }`}>
                                                {risk.likelihood}
                                            </span>
                                            <span className={`badge ${risk.impact === 'high' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' :
                                                    risk.impact === 'medium' ? 'badge-status-review' :
                                                        'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                                                }`}>
                                                {risk.impact} impact
                                            </span>
                                        </div>
                                    </div>
                                    {risk.costImpact && (
                                        <div className="flex items-center gap-4 text-sm">
                                            <span className="text-slate-600 dark:text-slate-400">Cost Impact:</span>
                                            <span className="font-mono font-semibold text-red-600 dark:text-red-400">
                                                ${risk.costImpact.toLocaleString()}
                                            </span>
                                            {risk.timeImpact && (
                                                <>
                                                    <span className="text-slate-600 dark:text-slate-400">Time Impact:</span>
                                                    <span className="font-semibold text-slate-900 dark:text-white">{risk.timeImpact}</span>
                                                </>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <Link href={`/estimates/${estimate.id}/stage-4`} className="btn-secondary flex items-center gap-2">
                        <ArrowLeft size={18} />
                        Previous Stage
                    </Link>

                    <div className="flex gap-3">
                        <button className="btn-secondary flex items-center gap-2">
                            <Save size={18} />
                            Save Draft
                        </button>
                        <Link href={`/estimates/${estimate.id}/stage-6`} className="btn-primary flex items-center gap-2">
                            Complete & Continue
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

function CostRow({ label, value, percentage, bold, highlight }: {
    label: string;
    value?: number;
    percentage?: number;
    bold?: boolean;
    highlight?: boolean;
}) {
    return (
        <div className={`flex items-center justify-between py-2 ${highlight ? 'text-green-600 dark:text-green-400' : ''}`}>
            <span className={`${bold ? 'font-bold text-lg' : ''} text-slate-700 dark:text-slate-300`}>
                {label}
                {percentage && <span className="text-sm ml-2 text-slate-500">({percentage}%)</span>}
            </span>
            <span className={`${bold ? 'font-bold text-xl' : 'font-semibold'} ${highlight ? '' : 'text-slate-900 dark:text-white'} font-mono`}>
                ${value?.toLocaleString() || 0}
            </span>
        </div>
    );
}
