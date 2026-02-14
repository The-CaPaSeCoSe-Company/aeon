'use client';

import { exampleEstimates } from '@/lib/data/examples';
import Link from 'next/link';
import { Calendar, TrendingUp, FileText, Plus } from 'lucide-react';

export default function DashboardPage() {
    const activeEstimates = exampleEstimates.filter(e => e.status !== 'archived');
    const issuedThisMonth = exampleEstimates.filter(e =>
        e.status === 'issued' &&
        e.updatedAt.getMonth() === new Date().getMonth()
    ).length;

    return (
        <div className="min-h-screen p-8">
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-4xl font-bold text-gradient mb-2">Dashboard</h1>
                        <p className="text-slate-600 dark:text-slate-400">
                            Scaffolding Estimation Management System
                        </p>
                    </div>
                    <Link href="/estimates/new" className="btn-primary flex items-center gap-2">
                        <Plus size={20} />
                        New Estimate
                    </Link>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        icon={<FileText className="text-primary-500" size={28} />}
                        label="Active Estimates"
                        value={activeEstimates.length}
                        trend="+2 this week"
                    />
                    <StatCard
                        icon={<Calendar className="text-construction-500" size={28} />}
                        label="Issued This Month"
                        value={issuedThisMonth}
                        trend="On track"
                    />
                    <StatCard
                        icon={<TrendingUp className="text-success-500" size={28} />}
                        label="Avg. Accuracy"
                        value="94%"
                        trend="+3% vs last quarter"
                    />
                    <StatCard
                        icon={<FileText className="text-blue-500" size={28} />}
                        label="In Review"
                        value="1"
                        trend="GM approval pending"
                    />
                </div>
            </div>

            {/* Active Estimates */}
            <div className="max-w-7xl mx-auto">
                <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">
                    Active Estimates
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {activeEstimates.map((estimate) => (
                        <EstimateCard key={estimate.id} estimate={estimate} />
                    ))}
                </div>

                {activeEstimates.length === 0 && (
                    <div className="glass-card p-12 text-center">
                        <p className="text-slate-500 dark:text-slate-400 mb-4">
                            No active estimates. Create your first estimate to get started.
                        </p>
                        <Link href="/estimates/new" className="btn-primary inline-flex items-center gap-2">
                            <Plus size={20} />
                            Create Estimate
                        </Link>
                    </div>
                )}
            </div>

            {/* Recent Activity */}
            <div className="max-w-7xl mx-auto mt-12">
                <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">
                    Recent Activity
                </h2>
                <div className="glass-card p-6">
                    <div className="space-y-4">
                        <ActivityItem
                            action="Estimate issued"
                            estimate="EST-2025-01-SYD-HIGH-001"
                            time="2 days ago"
                            user="M. Chen"
                        />
                        <ActivityItem
                            action="Stage 4 completed"
                            estimate="EST-2025-03-BNE-COM-012"
                            time="1 week ago"
                            user="J. Smith"
                        />
                        <ActivityItem
                            action="New estimate created"
                            estimate="EST-2025-03-BNE-COM-012"
                            time="2 weeks ago"
                            user="J. Smith"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({
    icon,
    label,
    value,
    trend
}: {
    icon: React.ReactNode;
    label: string;
    value: number | string;
    trend: string;
}) {
    return (
        <div className="glass-card p-6 hover:shadow-glow transition-all duration-300 group">
            <div className="flex items-start justify-between mb-3">
                <div className="p-3 rounded-lg bg-white/50 dark:bg-slate-800/50 group-hover:scale-110 transition-transform">
                    {icon}
                </div>
            </div>
            <div className="text-3xl font-bold mb-1 text-slate-900 dark:text-white">
                {value}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                {label}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-500">
                {trend}
            </div>
        </div>
    );
}

function EstimateCard({ estimate }: { estimate: typeof exampleEstimates[0] }) {
    const statusColors = {
        'draft': 'badge-status-progress',
        'in-progress': 'badge-status-progress',
        'under-review': 'badge-status-review',
        'issued': 'badge-status-issued',
        'archived': 'badge bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-300',
    };

    const tierColors = {
        1: 'badge-tier-1',
        2: 'badge-tier-2',
        3: 'badge-tier-3',
    };

    return (
        <Link href={`/estimates/${estimate.id}`}>
            <div className="glass-card p-6 hover:scale-105 hover:shadow-glow transition-all duration-300 group cursor-pointer">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                            <span className={tierColors[estimate.tier]}>
                                Tier {estimate.tier}
                            </span>
                            <span className={statusColors[estimate.status]}>
                                {estimate.status.replace('-', ' ')}
                            </span>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1 group-hover:text-gradient transition-all">
                            {estimate.projectName}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-mono">
                            {estimate.id}
                        </p>
                    </div>
                </div>

                {/* Progress */}
                <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                            Stage {estimate.currentStage} of 6
                        </span>
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">
                            {Math.round((estimate.currentStage / 6) * 100)}%
                        </span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-primary-500 to-construction-500 transition-all duration-500"
                            style={{ width: `${(estimate.currentStage / 6) * 100}%` }}
                        />
                    </div>
                </div>

                {/* Stage Indicators */}
                <div className="flex items-center gap-2 mb-4">
                    {[1, 2, 3, 4, 5, 6].map((stage) => {
                        const stageData = estimate.stages.find(s => s.stage === stage);
                        const isComplete = stageData?.status === 'complete';
                        const isActive = stageData?.status === 'in-progress';

                        return (
                            <div
                                key={stage}
                                className={`
                  flex-1 h-1 rounded-full transition-all duration-300
                  ${isComplete ? 'bg-gradient-to-r from-green-400 to-emerald-500' : ''}
                  ${isActive ? 'bg-gradient-to-r from-blue-400 to-cyan-500 animate-pulse' : ''}
                  ${!isComplete && !isActive ? 'bg-slate-300 dark:bg-slate-700' : ''}
                `}
                            />
                        );
                    })}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Updated {formatDate(estimate.updatedAt)}</span>
                    <span className="group-hover:text-primary-500 transition-colors">
                        View details →
                    </span>
                </div>
            </div>
        </Link>
    );
}

function ActivityItem({
    action,
    estimate,
    time,
    user
}: {
    action: string;
    estimate: string;
    time: string;
    user: string;
}) {
    return (
        <div className="flex items-start gap-4 pb-4 border-b border-slate-200 dark:border-slate-700 last:border-0 last:pb-0">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-construction-500 mt-2" />
            <div className="flex-1">
                <p className="text-slate-900 dark:text-white font-medium">
                    {action}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                    {estimate} • by {user}
                </p>
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">
                {time}
            </span>
        </div>
    );
}

function formatDate(date: Date): string {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'today';
    if (diffDays === 1) return 'yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString();
}
