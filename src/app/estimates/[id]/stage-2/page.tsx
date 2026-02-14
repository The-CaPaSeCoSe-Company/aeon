'use client';

import { exampleEstimates } from '@/lib/data/examples';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Save, Upload } from 'lucide-react';

export default function Stage2Page({ params }: { params: { id: string } }) {
    const estimate = exampleEstimates.find(e => e.id === params.id);
    if (!estimate) notFound();
    const formData = estimate.stage2 || ({} as any);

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
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-construction-500 flex items-center justify-center text-white font-bold text-xl">
                        2
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                            Stage 2: Site Analysis & Dimensional Survey
                        </h1>
                        <p className="text-slate-600 dark:text-slate-400">
                            Capture accurate geometric and site-specific data
                        </p>
                    </div>
                </div>

                <div className="glass-card p-8 mb-8">
                    {/* Site Dimensions */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                            <span className="text-2xl">📐</span>
                            Site Dimensions
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Perimeter (meters)
                                </label>
                                <input
                                    type="number"
                                    className="input-glass"
                                    value={formData.dimensions?.perimeter || ''}
                                    placeholder="200"
                                />
                            </div>
                        </div>

                        <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">
                            Elevations
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {formData.dimensions?.elevations.map((elev, i) => (
                                <div key={i} className="p-4 rounded-lg bg-slate-100 dark:bg-slate-800">
                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">{elev.name}</h4>
                                    <div className="grid grid-cols-2 gap-3 text-sm">
                                        <div>
                                            <span className="text-slate-600 dark:text-slate-400">Length:</span>
                                            <span className="ml-2 font-semibold text-slate-900 dark:text-white">{elev.length}m</span>
                                        </div>
                                        <div>
                                            <span className="text-slate-600 dark:text-slate-400">Height:</span>
                                            <span className="ml-2 font-semibold text-slate-900 dark:text-white">{elev.height}m</span>
                                        </div>
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">{elev.notes}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Environmental Factors */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                            <span className="text-2xl">🌤️</span>
                            Environmental Factors
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Wind Exposure
                                </label>
                                <select className="input-glass" defaultValue={formData.environmental?.windExposure}>
                                    <option value="low">🟢 Low</option>
                                    <option value="medium">🟡 Medium</option>
                                    <option value="high">🔴 High</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    UV Risk
                                </label>
                                <select className="input-glass" defaultValue={formData.environmental?.uvRisk}>
                                    <option value="low">🟢 Low</option>
                                    <option value="medium">🟡 Medium</option>
                                    <option value="high">🔴 High</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Salt Spray (Coastal)
                                </label>
                                <select className="input-glass" defaultValue={formData.environmental?.saltSpray ? 'yes' : 'no'}>
                                    <option value="no">No</option>
                                    <option value="yes">Yes - Additional protection required</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Temperature Range
                                </label>
                                <input
                                    type="text"
                                    className="input-glass"
                                    value={formData.environmental?.temperatureRange || ''}
                                    placeholder="e.g., 5-35°C"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Labour Market */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                            <span className="text-2xl">👷</span>
                            Labour Market
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Region
                                </label>
                                <input
                                    type="text"
                                    className="input-glass"
                                    value={formData.labourMarket?.region || ''}
                                    placeholder="e.g., NSW - Sydney"
                                    readOnly
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Award Rate (AUD/hour)
                                </label>
                                <input
                                    type="number"
                                    className="input-glass"
                                    value={formData.labourMarket?.awardRate || ''}
                                    placeholder="72"
                                    readOnly
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Superannuation (%)
                                </label>
                                <input
                                    type="number"
                                    className="input-glass"
                                    value={formData.labourMarket?.superannuation || ''}
                                    placeholder="11.5"
                                    readOnly
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Union Profile
                                </label>
                                <select className="input-glass" defaultValue={formData.labourMarket?.unionProfile}>
                                    <option value="non-union">Non-Union</option>
                                    <option value="mixed">Mixed</option>
                                    <option value="union">Union</option>
                                </select>
                            </div>
                        </div>
                    </section>

                    {/* Site Photos */}
                    <section>
                        <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                            <span className="text-2xl">📸</span>
                            Site Photos & Documentation
                        </h2>

                        <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-8 text-center">
                            <Upload className="mx-auto mb-4 text-slate-400" size={48} />
                            <p className="text-slate-600 dark:text-slate-400 mb-4">
                                Upload site photos, plans, and dimensional surveys
                            </p>
                            <button className="btn-primary">
                                Choose Files
                            </button>
                        </div>
                    </section>
                </div>

                <div className="flex items-center justify-between">
                    <Link href={`/estimates/${estimate.id}/stage-1`} className="btn-secondary flex items-center gap-2">
                        <ArrowLeft size={18} />
                        Previous Stage
                    </Link>

                    <div className="flex gap-3">
                        <button className="btn-secondary flex items-center gap-2">
                            <Save size={18} />
                            Save Draft
                        </button>
                        <Link href={`/estimates/${estimate.id}/stage-3`} className="btn-primary flex items-center gap-2">
                            Complete & Continue
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
