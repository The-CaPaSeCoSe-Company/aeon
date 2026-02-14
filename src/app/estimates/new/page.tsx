'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Plus } from 'lucide-react';

export default function NewEstimatePage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        projectName: '',
        builderName: '',
        tier: '1' as '1' | '2' | '3',
        state: 'NSW',
        city: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Generate estimate ID
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const stateCode = formData.state.substring(0, 3).toUpperCase();
        const randomNum = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
        const estimateId = `EST-${year}-${month}-${stateCode}-${randomNum}`;

        // In a real app, this would save to database
        // For now, redirect to the new estimate's Stage 1
        router.push(`/estimates/${estimateId}/stage-1`);
    };

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        href="/dashboard"
                        className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors mb-4"
                    >
                        <ArrowLeft size={20} />
                        Back to Dashboard
                    </Link>

                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary-500 to-construction-500 flex items-center justify-center text-white">
                            <Plus size={32} />
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold text-gradient mb-2">
                                Create New Estimate
                            </h1>
                            <p className="text-slate-600 dark:text-slate-400">
                                Enter basic project information to get started
                            </p>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                    <div className="glass-card p-8 mb-8">
                        <div className="space-y-6">
                            {/* Project Name */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Project Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    className="input-glass"
                                    value={formData.projectName}
                                    onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                                    placeholder="e.g., 30-Storey Mixed-Use Tower - Barangaroo"
                                />
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                    Enter a descriptive project name for easy identification
                                </p>
                            </div>

                            {/* Builder Name */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Builder/Client Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    className="input-glass"
                                    value={formData.builderName}
                                    onChange={(e) => setFormData({ ...formData, builderName: e.target.value })}
                                    placeholder="e.g., Tier 1 Major Builder"
                                />
                            </div>

                            {/* Tier Selection */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                                    Builder Tier Classification *
                                </label>
                                <div className="grid grid-cols-3 gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, tier: '1' })}
                                        className={`p-4 rounded-lg border-2 transition-all ${formData.tier === '1'
                                                ? 'border-yellow-500 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950 dark:to-orange-950'
                                                : 'border-slate-300 dark:border-slate-700 hover:border-primary-500'
                                            }`}
                                    >
                                        <div className="badge-tier-1 mb-2">Tier 1</div>
                                        <p className="text-xs text-slate-600 dark:text-slate-400">
                                            Major Builder
                                        </p>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, tier: '2' })}
                                        className={`p-4 rounded-lg border-2 transition-all ${formData.tier === '2'
                                                ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950'
                                                : 'border-slate-300 dark:border-slate-700 hover:border-primary-500'
                                            }`}
                                    >
                                        <div className="badge-tier-2 mb-2">Tier 2</div>
                                        <p className="text-xs text-slate-600 dark:text-slate-400">
                                            Mid-size Builder
                                        </p>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, tier: '3' })}
                                        className={`p-4 rounded-lg border-2 transition-all ${formData.tier === '3'
                                                ? 'border-slate-500 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800'
                                                : 'border-slate-300 dark:border-slate-700 hover:border-primary-500'
                                            }`}
                                    >
                                        <div className="badge-tier-3 mb-2">Tier 3</div>
                                        <p className="text-xs text-slate-600 dark:text-slate-400">
                                            Small Builder
                                        </p>
                                    </button>
                                </div>
                            </div>

                            {/* Location */}
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        State *
                                    </label>
                                    <select
                                        required
                                        className="input-glass"
                                        value={formData.state}
                                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                    >
                                        <option value="NSW">NSW</option>
                                        <option value="VIC">VIC</option>
                                        <option value="QLD">QLD</option>
                                        <option value="SA">SA</option>
                                        <option value="WA">WA</option>
                                        <option value="TAS">TAS</option>
                                        <option value="NT">NT</option>
                                        <option value="ACT">ACT</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        City *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        className="input-glass"
                                        value={formData.city}
                                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                        placeholder="e.g., Sydney"
                                    />
                                </div>
                            </div>

                            {/* Info Box */}
                            <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                                <p className="text-sm text-blue-900 dark:text-blue-100">
                                    <strong>Next Steps:</strong> After creating this estimate, you'll be taken to Stage 1
                                    where you can complete the full scope capture including programme details, facade trades,
                                    and special conditions.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between">
                        <Link href="/dashboard" className="btn-secondary">
                            Cancel
                        </Link>

                        <button type="submit" className="btn-primary flex items-center gap-2">
                            <Plus size={20} />
                            Create Estimate & Start Stage 1
                        </button>
                    </div>
                </form>

                {/* Quick Tips */}
                <div className="mt-12 glass-card p-6">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                        💡 Quick Tips
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                        <li className="flex items-start gap-2">
                            <span className="text-primary-500 font-bold">•</span>
                            <span>The estimate ID will be auto-generated based on the current date and location</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary-500 font-bold">•</span>
                            <span>You can save your progress at any stage and return later</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary-500 font-bold">•</span>
                            <span>All 6 stages must be completed before issuing the estimate to the builder</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary-500 font-bold">•</span>
                            <span>Tier classification affects default risk profiles and supervision allowances</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
