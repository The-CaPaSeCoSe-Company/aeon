'use client';

import { exampleEstimates } from '@/lib/data/examples';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Download, CheckCircle2, FileCheck } from 'lucide-react';

export default function Stage6Page({ params }: { params: { id: string } }) {
    const estimate = exampleEstimates.find(e => e.id === params.id);
    if (!estimate) notFound();
    const approval = estimate.stage6;

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-5xl mx-auto">
                <Link
                    href={`/estimates/${estimate.id}`}
                    className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors mb-4"
                >
                    <ArrowLeft size={20} />
                    Back to Estimate
                </Link>

                <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-white font-bold text-xl">
                        6
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                            Stage 6: Approval & Issue to Tender
                        </h1>
                        <p className="text-slate-600 dark:text-slate-400">
                            Internal QA review, builder sign-off, and formal estimate release
                        </p>
                    </div>
                </div>

                {/* QA Review */}
                <div className="glass-card p-8 mb-8">
                    <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="text-2xl">✅</span>
                        QA Review (ISO 9001 Clause 9.1)
                    </h2>

                    {approval && approval.qaReview.approved ? (
                        <div className="p-6 rounded-lg bg-green-50 dark:bg-green-900/20 border-2 border-green-500 mb-6">
                            <div className="flex items-center gap-3 mb-3">
                                <CheckCircle2 className="text-green-600 dark:text-green-400" size={32} />
                                <div>
                                    <p className="text-lg font-semibold text-green-900 dark:text-green-100">
                                        QA Review Approved
                                    </p>
                                    <p className="text-sm text-green-700 dark:text-green-300">
                                        Reviewed by {approval.qaReview.reviewedBy} on {new Date(approval.qaReview.reviewDate).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <p className="text-sm font-semibold text-green-900 dark:text-green-100 mb-2">Review Comments:</p>
                                <ul className="space-y-1">
                                    {approval.qaReview.comments.map((comment, i) => (
                                        <li key={i} className="text-sm text-green-800 dark:text-green-200 flex items-start gap-2">
                                            <span>•</span>
                                            <span>{comment}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ) : (
                        <div className="p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 mb-6">
                            <p className="text-sm text-yellow-900 dark:text-yellow-100">
                                ⏳ Pending peer review by GM or Senior Estimator
                            </p>
                        </div>
                    )}

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <QACheckItem label="Geometric Accuracy" status="pass" />
                        <QACheckItem label="System Selection" status="pass" />
                        <QACheckItem label="Code Compliance" status="pass" />
                        <QACheckItem label="Cost Reasonableness" status="pass" />
                        <QACheckItem label="Labour Model" status="pass" />
                        <QACheckItem label="Risk Register" status="pass" />
                        <QACheckItem label="Calculations" status="pass" />
                        <QACheckItem label="Documentation" status="pass" />
                    </div>
                </div>

                {/* Estimate Narrative */}
                <div className="glass-card p-8 mb-8">
                    <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="text-2xl">📄</span>
                        Estimate Narrative
                    </h2>

                    {approval && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Executive Summary</h3>
                                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                                    {approval.estimateNarrative.executiveSummary}
                                </p>
                            </div>

                            <div>
                                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Scope Inclusions</h3>
                                <ul className="space-y-1">
                                    {approval.estimateNarrative.scopeInclusions.map((item, i) => (
                                        <li key={i} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                                            <CheckCircle2 className="text-green-500 flex-shrink-0 mt-0.5" size={16} />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Scope Exclusions</h3>
                                <ul className="space-y-1">
                                    {approval.estimateNarrative.scopeExclusions.map((item, i) => (
                                        <li key={i} className="flex items-start gap-2 text-slate-500 dark:text-slate-400">
                                            <span className="text-red-500">✗</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-4 rounded-lg bg-slate-100 dark:bg-slate-800">
                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Methodology</h4>
                                    <p className="text-sm text-slate-700 dark:text-slate-300">
                                        {approval.estimateNarrative.methodology}
                                    </p>
                                </div>

                                <div className="p-4 rounded-lg bg-slate-100 dark:bg-slate-800">
                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Compliance Statement</h4>
                                    <p className="text-sm text-slate-700 dark:text-slate-300">
                                        {approval.estimateNarrative.complianceStatement}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Builder Approval */}
                <div className="glass-card p-8 mb-8">
                    <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="text-2xl">🤝</span>
                        Builder Approval
                    </h2>

                    {approval?.builderApproval.approvedBy ? (
                        <div className="p-6 rounded-lg bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-500">
                            <div className="flex items-center gap-3 mb-3">
                                <FileCheck className="text-blue-600 dark:text-blue-400" size={32} />
                                <div>
                                    <p className="text-lg font-semibold text-blue-900 dark:text-blue-100">
                                        Approved by Builder
                                    </p>
                                    <p className="text-sm text-blue-700 dark:text-blue-300">
                                        {approval.builderApproval.approvedBy} on {new Date(approval.builderApproval.approvalDate!).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                            <p className="text-sm text-blue-800 dark:text-blue-200">
                                {approval.builderApproval.comments}
                            </p>
                        </div>
                    ) : (
                        <div className="p-4 rounded-lg bg-slate-100 dark:bg-slate-800">
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                Awaiting builder review and approval
                            </p>
                        </div>
                    )}
                </div>

                {/* Issue Details */}
                <div className="glass-card p-8 mb-8">
                    <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="text-2xl">📬</span>
                        Issue Details
                    </h2>

                    {approval && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Estimate ID</p>
                                <p className="text-lg font-mono font-semibold text-slate-900 dark:text-white">
                                    {approval.issueDetails.estimateId}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Issue Date</p>
                                <p className="text-lg font-semibold text-slate-900 dark:text-white">
                                    {approval.issueDetails.issuedDate && new Date(approval.issueDetails.issuedDate).toLocaleDateString()}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Valid Until</p>
                                <p className="text-lg font-semibold text-slate-900 dark:text-white">
                                    {approval.issueDetails.validUntil && new Date(approval.issueDetails.validUntil).toLocaleDateString()}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Status</p>
                                <span className="badge badge-status-issued text-base">
                                    ✓ Issued
                                </span>
                            </div>
                        </div>
                    )}

                    <div className="mt-6">
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">Supporting Documents:</p>
                        <div className="flex flex-wrap gap-3">
                            <button className="btn-secondary text-sm">
                                <Download size={16} className="inline mr-2" />
                                BOQ.pdf
                            </button>
                            <button className="btn-secondary text-sm">
                                <Download size={16} className="inline mr-2" />
                                Site Plans.pdf
                            </button>
                            <button className="btn-secondary text-sm">
                                <Download size={16} className="inline mr-2" />
                                Compliance Certificate.pdf
                            </button>
                            <button className="btn-secondary text-sm">
                                <Download size={16} className="inline mr-2" />
                                Full Estimate Package.pdf
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <Link href={`/estimates/${estimate.id}/stage-5`} className="btn-secondary flex items-center gap-2">
                        <ArrowLeft size={18} />
                        Previous Stage
                    </Link>

                    <div className="flex gap-3">
                        <Link href="/dashboard" className="btn-secondary">
                            Return to Dashboard
                        </Link>
                        <button className="btn-primary flex items-center gap-2">
                            <Download size={18} />
                            Export Complete Estimate
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function QACheckItem({ label, status }: { label: string; status: 'pass' | 'warning' | 'fail' }) {
    const colors = {
        pass: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300',
        warning: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 text-yellow-700 dark:text-yellow-300',
        fail: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300',
    };

    const icons = {
        pass: <CheckCircle2 size={20} className="text-green-500" />,
        warning: <span className="text-yellow-500 text-xl">⚠</span>,
        fail: <span className="text-red-500 text-xl">✗</span>,
    };

    return (
        <div className={`p-3 rounded-lg border ${colors[status]} flex items-center gap-2`}>
            {icons[status]}
            <span className="text-sm font-medium">{label}</span>
        </div>
    );
}
