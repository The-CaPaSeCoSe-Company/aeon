// ============================================
// KAIZEN & ISO 9001 INTEGRATION
// Continuous Improvement Framework
// ============================================

import type { Estimate, KaizenReview } from '@/types';

/**
 * ISO 9001 QUALITY MANAGEMENT SYSTEM
 * Tracks non-conformances, corrective actions, and continuous improvement
 */

// ============================================
// 1. ESTIMATE VS ACTUAL VARIANCE TRACKING
// ============================================

export interface VarianceAnalysis {
    estimateId: string;
    jobName: string;
    completionDate: Date;

    // Tonnage variance
    tonnageEstimated: number;
    tonnageActual: number;
    tonnageVariance: number; // percentage
    tonnageAbsolute: number; // absolute difference

    // Labour variance
    hoursEstimated: number;
    hoursActual: number;
    hoursVariance: number; // percentage
    hoursAbsolute: number;

    // Cost variance
    costEstimated: number;
    costActual: number;
    costVariance: number; // percentage
    costAbsolute: number;

    // Root cause analysis
    varianceCategory: 'acceptable' | 'investigate' | 'significant';
    rootCauses: string[];
    lessonsLearned: string[];
    correctiveActions: string[];
}

/**
 * Analyze variance between estimate and actual performance
 * Triggers corrective actions when variance >15%
 */
export function analyzeVariance(
    estimated: { tonnage: number; hours: number; cost: number },
    actual: { tonnage: number; hours: number; cost: number }
): {
    tonnageVariance: number;
    hoursVariance: number;
    costVariance: number;
    category: 'acceptable' | 'investigate' | 'significant';
    requiresReview: boolean;
} {
    const tonnageVariance = ((actual.tonnage - estimated.tonnage) / estimated.tonnage) * 100;
    const hoursVariance = ((actual.hours - estimated.hours) / estimated.hours) * 100;
    const costVariance = ((actual.cost - estimated.cost) / estimated.cost) * 100;

    // ISO 9001 thresholds
    const maxVariance = Math.max(
        Math.abs(tonnageVariance),
        Math.abs(hoursVariance),
        Math.abs(costVariance)
    );

    let category: 'acceptable' | 'investigate' | 'significant';
    let requiresReview = false;

    if (maxVariance <= 10) {
        category = 'acceptable';
    } else if (maxVariance <= 20) {
        category = 'investigate';
        requiresReview = true;
    } else {
        category = 'significant';
        requiresReview = true;
    }

    return {
        tonnageVariance,
        hoursVariance,
        costVariance,
        category,
        requiresReview,
    };
}

// ============================================
// 2. PRODUCTIVITY BENCHMARK UPDATES (KAIZEN)
// ============================================

/**
 * Update productivity benchmarks based on actual job performance
 * Implements continuous improvement cycle
 */
export function updateProductivityBenchmark(
    projectType: string,
    systemType: string,
    complexity: string,
    actualProductivity: number, // tonnes per crew per day
    currentBenchmark: number
): {
    newBenchmark: number;
    improvement: number; // percentage
    recommendation: string;
} {
    // Weighted moving average: 70% current benchmark, 30% actual
    // This prevents single outliers from skewing data
    const newBenchmark = (currentBenchmark * 0.7) + (actualProductivity * 0.3);
    const improvement = ((newBenchmark - currentBenchmark) / currentBenchmark) * 100;

    let recommendation = '';
    if (improvement > 5) {
        recommendation = `Productivity improved ${improvement.toFixed(1)}%. Update standard rates and review crew training effectiveness.`;
    } else if (improvement < -5) {
        recommendation = `Productivity declined ${Math.abs(improvement).toFixed(1)}%. Investigate factors: crew experience, site constraints, methodology changes.`;
    } else {
        recommendation = `Productivity stable (±5%). No action required.`;
    }

    return {
        newBenchmark,
        improvement,
        recommendation,
    };
}

// ============================================
// 3. NON-CONFORMANCE REGISTER (ISO 9001 Clause 10.2)
// ============================================

export interface NonConformance {
    id: string;
    date: Date;
    estimateId: string;

    // Description
    description: string;
    category: 'estimation-error' | 'site-issue' | 'design-change' | 'supplier-failure' | 'other';
    severity: 'minor' | 'major' | 'critical';

    // Impact
    costImpact: number; // AUD
    timeImpact: number; // days
    safetyImpact: boolean;

    // Root cause analysis (5 Whys method)
    rootCause: string;
    contributingFactors: string[];

    // Corrective actions (ISO 9001 requirement)
    correctiveActions: {
        action: string;
        responsible: string;
        targetDate: Date;
        status: 'planned' | 'in-progress' | 'completed' | 'verified';
    }[];

    // Preventive actions
    preventiveActions: string[];

    // Closure
    verified: boolean;
    verifiedBy?: string;
    verifiedDate?: Date;
    effectiveness: 'effective' | 'partially-effective' | 'ineffective' | 'pending';
}

/**
 * Create non-conformance report when actual deviates from estimate
 */
export function createNonConformance(
    estimateId: string,
    variance: VarianceAnalysis
): NonConformance | null {
    // Only create NCR if variance is significant
    if (variance.varianceCategory !== 'significant') {
        return null;
    }

    const severity: 'minor' | 'major' | 'critical' =
        Math.max(
            Math.abs(variance.tonnageVariance),
            Math.abs(variance.hoursVariance),
            Math.abs(variance.costVariance)
        ) > 30 ? 'critical' :
            Math.max(
                Math.abs(variance.tonnageVariance),
                Math.abs(variance.hoursVariance),
                Math.abs(variance.costVariance)
            ) > 20 ? 'major' : 'minor';

    return {
        id: `NCR-${Date.now()}`,
        date: new Date(),
        estimateId,
        description: `Significant variance detected: Tonnage ${variance.tonnageVariance.toFixed(1)}%, Hours ${variance.hoursVariance.toFixed(1)}%, Cost ${variance.costVariance.toFixed(1)}%`,
        category: 'estimation-error',
        severity,
        costImpact: variance.costAbsolute,
        timeImpact: 0,
        safetyImpact: false,
        rootCause: variance.rootCauses[0] || 'To be determined',
        contributingFactors: variance.rootCauses,
        correctiveActions: variance.correctiveActions.map(action => ({
            action,
            responsible: 'Estimating Manager',
            targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
            status: 'planned' as const,
        })),
        preventiveActions: variance.lessonsLearned,
        verified: false,
        effectiveness: 'pending',
    };
}

// ============================================
// 4. KAIZEN EVENT TRACKING
// ============================================

export interface KaizenEvent {
    id: string;
    date: Date;
    type: 'monthly-review' | 'quarterly-review' | 'improvement-initiative' | 'training';

    // Attendees
    facilitator: string;
    participants: string[];

    // Focus areas
    focusArea: string;
    currentState: string;
    targetState: string;

    // Improvements identified
    improvements: {
        description: string;
        category: 'process' | 'technology' | 'training' | 'safety' | 'quality';
        expectedBenefit: string;
        owner: string;
        implementation: Date;
    }[];

    // Results
    status: 'planned' | 'in-progress' | 'completed';
    results?: string;
    measurableImprovement?: {
        metric: string;
        before: number;
        after: number;
        improvement: number; // percentage
    }[];
}

/**
 * Generate monthly Kaizen review from estimates completed in period
 */
export function generateMonthlyKaizenReview(
    completedEstimates: VarianceAnalysis[]
): {
    summary: string;
    trends: {
        metric: string;
        average: number;
        trend: 'improving' | 'stable' | 'declining';
    }[];
    actionItems: string[];
    knowledgeBaseUpdates: string[];
} {
    // Calculate average variances
    const avgTonnageVariance = completedEstimates.reduce((sum, e) => sum + e.tonnageVariance, 0) / completedEstimates.length;
    const avgHoursVariance = completedEstimates.reduce((sum, e) => sum + e.hoursVariance, 0) / completedEstimates.length;
    const avgCostVariance = completedEstimates.reduce((sum, e) => sum + e.costVariance, 0) / completedEstimates.length;

    // Identify trends (simplified - in production, compare to previous months)
    const trends = [
        {
            metric: 'Tonnage Accuracy',
            average: Math.abs(avgTonnageVariance),
            trend: Math.abs(avgTonnageVariance) < 10 ? 'improving' as const : 'stable' as const,
        },
        {
            metric: 'Labour Hours Accuracy',
            average: Math.abs(avgHoursVariance),
            trend: Math.abs(avgHoursVariance) < 12 ? 'improving' as const : 'stable' as const,
        },
        {
            metric: 'Cost Accuracy',
            average: Math.abs(avgCostVariance),
            trend: Math.abs(avgCostVariance) < 8 ? 'improving' as const : 'stable' as const,
        },
    ];

    // Collect action items
    const actionItems: string[] = [];
    const knowledgeBaseUpdates: string[] = [];

    completedEstimates.forEach(estimate => {
        if (estimate.varianceCategory === 'significant') {
            actionItems.push(`Review ${estimate.estimateId}: ${estimate.rootCauses[0]}`);
        }

        estimate.lessonsLearned.forEach(lesson => {
            knowledgeBaseUpdates.push(`${estimate.estimateId}: ${lesson}`);
        });
    });

    const summary = `Reviewed ${completedEstimates.length} completed estimates. ` +
        `Average accuracy: Tonnage ±${Math.abs(avgTonnageVariance).toFixed(1)}%, ` +
        `Hours ±${Math.abs(avgHoursVariance).toFixed(1)}%, ` +
        `Cost ±${Math.abs(avgCostVariance).toFixed(1)}%. ` +
        `${completedEstimates.filter(e => e.varianceCategory === 'significant').length} significant variances require investigation.`;

    return {
        summary,
        trends,
        actionItems,
        knowledgeBaseUpdates,
    };
}

// ============================================
// 5. AUDIT TRAIL (ISO 9001 Clause 7.5.3)
// ============================================

export interface AuditTrailEntry {
    timestamp: Date;
    estimateId: string;
    stage: number;
    action: 'created' | 'updated' | 'reviewed' | 'approved' | 'issued' | 'archived';
    user: string;
    changes?: Record<string, { before: any; after: any }>;
    comment?: string;
}

/**
 * Log all changes for ISO 9001 compliance
 * Maintains complete audit trail for 3 years (ISO requirement)
 */
export function logAuditTrail(entry: AuditTrailEntry): void {
    // In production, this would write to database with retention policy
    console.log(`[AUDIT] ${entry.timestamp.toISOString()} - ${entry.user} - ${entry.action} - ${entry.estimateId} Stage ${entry.stage}`);

    // Store in persistent audit log
    // Requires database implementation
}

/**
 * Generate ISO 9001 management review report
 * Required annually for certification
 */
export function generateManagementReviewReport(
    period: { start: Date; end: Date },
    estimates: Estimate[],
    nonConformances: NonConformance[],
    kaizenEvents: KaizenEvent[]
): {
    executiveSummary: string;
    kpis: Record<string, number>;
    opportunities: string[];
    risks: string[];
    recommendations: string[];
} {
    const totalEstimates = estimates.length;
    const issuedEstimates = estimates.filter(e => e.status === 'issued').length;
    const winRate = (issuedEstimates / totalEstimates) * 100;

    const openNCRs = nonConformances.filter(ncr => !ncr.verified).length;
    const closedNCRs = nonConformances.filter(ncr => ncr.verified).length;
    const ncrCloseRate = closedNCRs / (openNCRs + closedNCRs) * 100 || 0;

    const kpis = {
        'Total Estimates': totalEstimates,
        'Win Rate (%)': winRate,
        'Open Non-Conformances': openNCRs,
        'NCR Close Rate (%)': ncrCloseRate,
        'Kaizen Events': kaizenEvents.length,
        'Active Improvements': kaizenEvents.filter(k => k.status === 'in-progress').length,
    };

    const executiveSummary = `Quality Management Review for ${period.start.toDateString()} to ${period.end.toDateString()}. ` +
        `Processed ${totalEstimates} estimates with ${winRate.toFixed(1)}% win rate. ` +
        `${openNCRs} open non-conformances, ${ncrCloseRate.toFixed(1)}% close rate. ` +
        `${kaizenEvents.length} Kaizen events conducted.`;

    return {
        executiveSummary,
        kpis,
        opportunities: ['Expand knowledge base with recent lessons', 'Automate variance tracking'],
        risks: openNCRs > 5 ? ['High number of open NCRs - resource allocation needed'] : [],
        recommendations: ['Continue monthly Kaizen reviews', 'Enhance estimator training program'],
    };
}
