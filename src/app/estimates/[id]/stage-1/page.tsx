'use client';

import { exampleEstimates } from '@/lib/data/examples';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Save } from 'lucide-react';
import { useState } from 'react';
import QualityGate from '@/components/QualityGate';

export default function Stage1Page({ params }: { params: { id: string } }) {
    const estimate = exampleEstimates.find(e => e.id === params.id);

    if (!estimate) {
        notFound();
    }

    const [formData, setFormData] = useState(estimate.stage1 || {} as any);

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        href={`/estimates/${estimate.id}`}
                        className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors mb-4"
                    >
                        <ArrowLeft size={20} />
                        Back to Estimate
                    </Link>

                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-construction-500 flex items-center justify-center text-white font-bold text-xl">
                            1
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                                Stage 1: Project Intake & Scope Capture
                            </h1>
                            <p className="text-slate-600 dark:text-slate-400">
                                Establish clear project boundaries, tier classification, and estimating scope
                            </p>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="glass-card p-8 mb-8">
                    {/* Client/Builder Information */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white">
                            Client/Builder Information
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Builder Name
                                </label>
                                <input
                                    type="text"
                                    className="input-glass"
                                    value={formData.clientBuilder?.name || ''}
                                    placeholder="Enter builder name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Tier Classification
                                </label>
                                <select className="input-glass">
                                    <option value="1">Tier 1 - Major Builder</option>
                                    <option value="2">Tier 2 - Mid-size Builder</option>
                                    <option value="3">Tier 3 - Small Builder</option>
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Contact Email
                                </label>
                                <input
                                    type="email"
                                    className="input-glass"
                                    value={formData.clientBuilder?.contact || ''}
                                    placeholder="pm@builder.com.au"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Project Location */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white">
                            Project Location
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    State
                                </label>
                                <select className="input-glass">
                                    <option>NSW</option>
                                    <option>VIC</option>
                                    <option>QLD</option>
                                    <option>SA</option>
                                    <option>WA</option>
                                    <option>TAS</option>
                                    <option>NT</option>
                                    <option>ACT</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    City
                                </label>
                                <input
                                    type="text"
                                    className="input-glass"
                                    value={formData.project?.location.city || ''}
                                    placeholder="e.g., Sydney"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Building Type
                                </label>
                                <select className="input-glass">
                                    <option value="commercial-new">Commercial - New Build</option>
                                    <option value="residential">Residential</option>
                                    <option value="retrofit">Retrofit</option>
                                    <option value="brownfield">Brownfield</option>
                                </select>
                            </div>

                            <div className="md:col-span-3">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Address
                                </label>
                                <input
                                    type="text"
                                    className="input-glass"
                                    value={formData.project?.location.address || ''}
                                    placeholder="Full project address"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Programme & Timeline */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white">
                            Programme & Timeline
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Programme Start Date
                                </label>
                                <input
                                    type="date"
                                    className="input-glass"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Programme Pressure Indicator
                                </label>
                                <select className="input-glass">
                                    <option value="green">🟢 Green - Normal timeline</option>
                                    <option value="amber">🟡 Amber - Tight timeline</option>
                                    <option value="red">🔴 Red - Compressed timeline</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                Key Milestones
                            </label>
                            <div className="space-y-3">
                                {formData.programme?.keyMilestones?.map((milestone, i) => (
                                    <div key={i} className="flex gap-3 items-center">
                                        <input
                                            type="text"
                                            className="input-glass flex-1"
                                            value={milestone.name}
                                            placeholder="Milestone name"
                                            readOnly
                                        />
                                        <input
                                            type="date"
                                            className="input-glass"
                                            value={milestone.date.toISOString().split('T')[0]}
                                            readOnly
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Facade Trades */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white">
                            Façade Trades Scope
                        </h2>

                        <div className="grid grid-cols-2 gap-3">
                            {['Glazing', 'Facade fixing', 'Concrete finishing', 'Painting', 'Cladding', 'External services'].map(trade => (
                                <label key={trade} className="flex items-center gap-3 p-3 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                    <input type="checkbox" className="w-5 h-5" defaultChecked={formData.facadeTrades?.includes(trade)} />
                                    <span className="text-slate-900 dark:text-white">{trade}</span>
                                </label>
                            ))}
                        </div>
                    </section>

                    {/* Special Conditions */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white">
                            Special Conditions
                        </h2>

                        <div className="space-y-6">
                            {/* Security Profile */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Security Profile
                                </label>
                                <select className="input-glass">
                                    <option value="standard">Standard - Normal site security</option>
                                    <option value="elevated">Elevated - Enhanced security required</option>
                                    <option value="high">High - Security clearances required</option>
                                </select>
                            </div>

                            {/* Cultural Considerations */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Cultural Considerations
                                </label>
                                <textarea
                                    className="input-glass min-h-[80px]"
                                    placeholder="e.g., Indigenous heritage site, multicultural workforce requirements, etc."
                                />
                            </div>

                            {/* Site Access Constraints */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Site Access Constraints
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['Limited hours', 'Pedestrian traffic', 'Adjacent properties', 'Utilities overhead', 'Narrow access', 'Public footpath'].map(constraint => (
                                        <label key={constraint} className="flex items-center gap-3 p-3 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                            <input type="checkbox" className="w-5 h-5" />
                                            <span className="text-slate-900 dark:text-white text-sm">{constraint}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Assumptions Register */}
                    <section>
                        <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white">
                            Assumptions Register
                        </h2>

                        <div className="space-y-3">
                            {formData.assumptions?.map((assumption, i) => (
                                <div key={i} className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800">
                                    <p className="text-slate-900 dark:text-white">{assumption}</p>
                                </div>
                            ))}
                            <button className="btn-secondary w-full">
                                + Add Assumption
                            </button>
                        </div>
                    </section>
                </div>

                {/* Quality Gate */}
                <div className="mb-8">
                    <QualityGate
                        stage={1}
                        items={[
                            'RFQ scope document received and understood',
                            'Tier and building type confirmed',
                            'Key milestones and trades documented',
                            'Assumptions register initiated',
                            'Applicable standards identified (AS/NZS 1576, 4576, etc.)'
                        ]}
                        nextStageUrl={`/estimates/${estimate.id}/stage-2`}
                    />
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between">
                    <Link href={`/estimates/${estimate.id}`} className="btn-secondary flex items-center gap-2">
                        <ArrowLeft size={18} />
                        Back to Overview
                    </Link>

                    <div className="flex gap-3">
                        <button className="btn-secondary flex items-center gap-2">
                            <Save size={18} />
                            Save Draft
                        </button>
                        <Link href={`/estimates/${estimate.id}/stage-2`} className="btn-primary flex items-center gap-2">
                            Complete & Continue
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
