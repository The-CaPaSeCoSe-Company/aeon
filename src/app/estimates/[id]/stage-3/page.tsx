'use client';

import { exampleEstimates } from '@/lib/data/examples';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Save } from 'lucide-react';
import QualityGate from '@/components/QualityGate';
import ComplianceChecklist from '@/components/ComplianceChecklist';
import { predictOptimalSystem, calculateTies } from '@/lib/calculations/prediction-engine';

export default function Stage3Page({ params }: { params: { id: string } }) {
    const estimate = exampleEstimates.find(e => e.id === params.id);
    if (!estimate) notFound();

    const formData = estimate.stage3 || ({} as any);
    const stage2Data = estimate.stage2;

    // Get prediction from engine if we have stage 2 data
    const systemPrediction = stage2Data ? predictOptimalSystem({
        duration: 12, // Could come from stage 1
        perimeter: stage2Data.dimensions.perimeter,
        height: Math.max(...stage2Data.dimensions.heightProfile.map(h => h.height)),
        buildingType: estimate.stage1?.project.buildingType || 'commercial-new',
        siteComplexity: 'moderate',
        facadeComplexity: 30
    }) : null;

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-6xl mx-auto">
                <Link
                    href={`/estimates/${estimate.id}`}
                    className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors mb-4"
                >
                    <ArrowLeft size={20} />
                    Back to Estimate
                </Link>

                <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-construction-500 flex items-center justify-center text-white font-bold text-xl">
                        3
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                            Stage 3: System Selection and Engineering
                        </h1>
                        <p className="text-slate-600 dark:text-slate-400">
                            Select optimal scaffold system and validate compliance
                        </p>
                    </div>
                </div>

                {/* System Recommendation (if available) */}
                {systemPrediction && (
                    <div className="glass-card p-6 mb-8 border-2 border-blue-500">
                        <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
                            AI Recommendation
                        </h2>
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-lg font-bold text-blue-600 dark:text-blue-400 mb-2">
                                    Recommended: {systemPrediction.system === 'layher' ? 'Layher Allround' : 'Steel Tube & Fitting'}
                                </p>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                                    Confidence: {systemPrediction.confidence}%
                                </p>
                            </div>
                            <div className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                                {systemPrediction.confidence >= 70 ? 'High Confidence' : 'Moderate Confidence'}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Reasoning:</p>
                            <ul className="space-y-1">
                                {systemPrediction.reasoning.map((reason, i) => (
                                    <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2">
                                        <span className="text-blue-500">•</span>
                                        <span>{reason}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}

                <div className="glass-card p-8 mb-8">
                    <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white">
                        System Selection
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                System Type
                            </label>
                            <select
                                className="input-glass"
                                defaultValue={formData.systemType || systemPrediction?.system || 'layher'}
                            >
                                <option value="layher">Layher Allround (Modular)</option>
                                <option value="steel-tube">Steel Tube & Fitting</option>
                            </select>
                        </div>

                        <div className="p-6 rounded-lg bg-slate-100 dark:bg-slate-800">
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Bay Width</p>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">
                                {formData.bayConfiguration?.width || 2.57}m
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                Standard Layher dimension
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                Loading Class
                            </label>
                            <select className="input-glass" defaultValue={formData.loadingClass || 'medium'}>
                                <option value="light">Light - Facade access only</option>
                                <option value="medium">Medium - Mixed trades</option>
                                <option value="heavy">Heavy - Trades + materials</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                Deck Type
                            </label>
                            <select className="input-glass" defaultValue={formData.deckType || 'timber'}>
                                <option value="timber">Timber (cost-effective)</option>
                                <option value="steel-mesh">Steel Mesh (faster, safer)</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                Lift Height (m)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                className="input-glass"
                                defaultValue={2.0}
                            />
                        </div>
                    </div>
                </div>

                {/* Bay Configuration Calculator */}
                {stage2Data && (
                    <div className="glass-card p-6 mb-8">
                        <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
                            Bay Configuration (Auto-calculated)
                        </h2>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Bays per Lift</p>
                                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                    {Math.ceil(stage2Data.dimensions.perimeter / 2.57)}
                                </p>
                            </div>
                            <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20">
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Number of Lifts</p>
                                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                                    {Math.ceil(Math.max(...stage2Data.dimensions.heightProfile.map(h => h.height)) / 2)}
                                </p>
                            </div>
                            <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Total Bays</p>
                                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                    {Math.ceil(stage2Data.dimensions.perimeter / 2.57) * Math.ceil(Math.max(...stage2Data.dimensions.heightProfile.map(h => h.height)) / 2)}
                                </p>
                            </div>
                            <div className="p-4 rounded-lg bg-orange-50 dark:bg-orange-900/20">
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Max Height</p>
                                <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                                    {Math.max(...stage2Data.dimensions.heightProfile.map(h => h.height))}m
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 p-3 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
                            <p><strong>Calculation:</strong> Perimeter ({stage2Data.dimensions.perimeter}m) ÷ Bay Width (2.57m) = {Math.ceil(stage2Data.dimensions.perimeter / 2.57)} bays per lift</p>
                            <p className="mt-1"><strong>Lifts:</strong> Max Height ({Math.max(...stage2Data.dimensions.heightProfile.map(h => h.height))}m) ÷ Lift Height (2m) = {Math.ceil(Math.max(...stage2Data.dimensions.heightProfile.map(h => h.height)) / 2)} lifts</p>
                        </div>
                    </div>
                )}

                {/* Tie Pattern */}
                {stage2Data && (
                    <div className="glass-card p-6 mb-8">
                        <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
                            Tie Pattern
                        </h2>

                        {(() => {
                            const windExposure = stage2Data.environmental?.windExposure || 'medium';
                            const tieCalc = calculateTies(
                                stage2Data.dimensions.perimeter,
                                Math.max(...stage2Data.dimensions.heightProfile.map(h => h.height)),
                                windExposure
                            );

                            return (
                                <>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                        <div className="p-4 rounded-lg border-2 border-slate-300 dark:border-slate-700">
                                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Horizontal Spacing</p>
                                            <p className="text-xl font-bold text-slate-900 dark:text-white">{tieCalc.spacing.horizontal}m</p>
                                        </div>
                                        <div className="p-4 rounded-lg border-2 border-slate-300 dark:border-slate-700">
                                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Vertical Spacing</p>
                                            <p className="text-xl font-bold text-slate-900 dark:text-white">{tieCalc.spacing.vertical}m</p>
                                        </div>
                                        <div className="p-4 rounded-lg border-2 border-green-500 bg-green-50 dark:bg-green-900/20">
                                            <p className="text-sm text-green-600 dark:text-green-400 mb-1">Total Ties Required</p>
                                            <p className="text-xl font-bold text-green-700 dark:text-green-300">{tieCalc.quantity}</p>
                                        </div>
                                    </div>

                                    {windExposure === 'high' && (
                                        <div className="p-3 bg-orange-50 dark:bg-orange-900/20 border border-orange-500 rounded-lg text-sm">
                                            <p className="text-orange-700 dark:text-orange-300">
                                                <strong>⚠️ High Wind Exposure:</strong> Reduced tie spacing (3m × 3m) applied for enhanced stability
                                            </p>
                                        </div>
                                    )}
                                </>
                            );
                        })()}
                    </div>
                )}

                {/* Compliance Checklist */}
                {stage2Data && (
                    <div className="mb-8">
                        <ComplianceChecklist
                            height={Math.max(...stage2Data.dimensions.heightProfile.map(h => h.height))}
                            systemType={formData.systemType || 'layher'}
                            hasPublicInterface={false}
                            hasStairs={true}
                            loadingClass={formData.loadingClass || 'medium'}
                            windExposure={stage2Data.environmental?.windExposure || 'medium'}
                            facadeType="facade"
                        />
                    </div>
                )}

                {formData.complianceFlags?.engineeredDesignRequired && (
                    <div className="glass-card p-6 mb-8 border-2 border-yellow-500">
                        <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-2">
                            ⚠️ Engineered Design Required
                        </h3>
                        <p className="text-sm text-yellow-800 dark:text-yellow-200">
                            {formData.complianceFlags.reason}
                        </p>
                    </div>
                )}

                {/* Quality Gate */}
                <div className="mb-8">
                    <QualityGate
                        stage={3}
                        items={[
                            'System type selected and justified',
                            'Bay configuration documented',
                            'Tie pattern and stability checks completed',
                            'Engineered design flag raised (if required)',
                            'NCC and WHS checklist reviewed'
                        ]}
                        nextStageUrl={`/estimates/${estimate.id}/stage-4`}
                    />
                </div>

                <div className="flex items-center justify-between">
                    <Link href={`/estimates/${estimate.id}/stage-2`} className="btn-secondary flex items-center gap-2">
                        <ArrowLeft size={18} />
                        Previous Stage
                    </Link>

                    <div className="flex gap-3">
                        <button className="btn-secondary flex items-center gap-2">
                            <Save size={18} />
                            Save Draft
                        </button>
                        <Link href={`/estimates/${estimate.id}/stage-4`} className="btn-primary flex items-center gap-2">
                            Complete and Continue
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
