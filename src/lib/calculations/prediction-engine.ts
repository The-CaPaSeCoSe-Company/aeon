// ============================================
// PREDICTIVE ESTIMATION ENGINE
// Based on scaffolding industry best practices
// ============================================

import type {
    Estimate,
    SiteAnalysis,
    SystemSelection,
    BillOfQuantities,
    ProductivityBenchmark
} from '@/types';

/**
 * RULE-BASED ESTIMATION ENGINE
 * Harnesses experienced scaffolder knowledge to predict requirements
 */

// ============================================
// 1. GEOMETRIC PREDICTION RULES
// ============================================

/**
 * Calculate required scaffold bay quantity from building dimensions
 * Rule: Perimeter ÷ Bay Width = Bays per lift
 */
export function calculateBayQuantity(
    perimeter: number, // meters
    bayWidth: number, // meters (2.57m for Layher, 1.0-1.5m for steel tube)
    height: number, // meters
    liftHeight: number = 2 // standard 2m lifts
): number {
    const baysPerLift = Math.ceil(perimeter / bayWidth);
    const numberOfLifts = Math.ceil(height / liftHeight);
    return baysPerLift * numberOfLifts;
}

/**
 * Predict standards (vertical posts) quantity
 * Rule: 2 standards per bay (front and back)
 */
export function calculateStandards(bays: number): number {
    return bays * 2;
}

/**
 * Predict ledgers (horizontal beams) quantity
 * Rule: Typically 2-3 ledgers per bay depending on loading class
 */
export function calculateLedgers(
    bays: number,
    loadingClass: 'light' | 'medium' | 'heavy'
): number {
    const ledgersPerBay = loadingClass === 'heavy' ? 3 : 2;
    return bays * ledgersPerBay;
}

/**
 * Predict diagonal bracing quantity
 * Rule: 1 diagonal per 2 bays (typical X-bracing pattern)
 */
export function calculateDiagonals(bays: number): number {
    return Math.ceil(bays / 2);
}

/**
 * Calculate tie requirements based on AS/NZS 1576
 * Standard: 4m horizontal × 4m vertical spacing
 * High-wind: 3m × 3m spacing
 */
export function calculateTies(
    perimeter: number,
    height: number,
    windExposure: 'low' | 'medium' | 'high'
): { quantity: number; spacing: { horizontal: number; vertical: number } } {
    const spacing = windExposure === 'high'
        ? { horizontal: 3, vertical: 3 }
        : { horizontal: 4, vertical: 4 };

    const tiesHorizontal = Math.ceil(perimeter / spacing.horizontal);
    const tiesVertical = Math.ceil(height / spacing.vertical);
    const quantity = tiesHorizontal * tiesVertical;

    return { quantity, spacing };
}

// ============================================
// 2. SYSTEM SELECTION PREDICTION
// ============================================

/**
 * Predict optimal scaffold system based on project parameters
 * Harnesses experienced estimator decision-making
 */
export function predictOptimalSystem(params: {
    duration: number; // months
    perimeter: number; // meters
    height: number; // meters
    buildingType: string;
    siteComplexity: 'simple' | 'moderate' | 'complex' | 'very-complex';
    facadeComplexity: number; // 0-100 scale (step-ins, balconies, etc.)
}): {
    system: 'layher' | 'steel-tube';
    confidence: number; // 0-100%
    reasoning: string[];
} {
    const reasons: string[] = [];
    let layherScore = 0;
    let steelScore = 0;

    // Duration factor
    if (params.duration >= 6) {
        layherScore += 30;
        reasons.push('Long duration (≥6 months) favors modular Layher for reconfigurability');
    } else if (params.duration < 3) {
        steelScore += 20;
        reasons.push('Short duration (<3 months) - steel tube more cost-effective');
    }

    // Height factor
    if (params.height > 24) {
        layherScore += 25;
        reasons.push('Height >24m - Layher modular provides better stability and compliance');
    }

    // Facade complexity
    if (params.facadeComplexity > 40) {
        layherScore += 20;
        reasons.push('High facade complexity - Layher offers flexible bay configurations');
    } else if (params.facadeComplexity < 20) {
        steelScore += 15;
        reasons.push('Low facade complexity - steel tube fitting is adequate');
    }

    // Site complexity
    if (params.siteComplexity === 'complex' || params.siteComplexity === 'very-complex') {
        layherScore += 15;
        reasons.push('Complex site - modular system easier to adapt on-site');
    }

    // Perimeter size
    const areaApprox = params.perimeter * params.height;
    if (areaApprox > 5000) {
        layherScore += 20;
        reasons.push('Large scaffold area (>5000m²) - Layher speed advantage significant');
    } else if (areaApprox < 2000) {
        steelScore += 15;
        reasons.push('Small scaffold area (<2000m²) - steel tube cost-competitive');
    }

    const totalScore = layherScore + steelScore;
    const system = layherScore > steelScore ? 'layher' : 'steel-tube';
    const confidence = Math.round((Math.max(layherScore, steelScore) / totalScore) * 100);

    return { system, confidence, reasoning: reasons };
}

// ============================================
// 3. LABOUR PRODUCTIVITY PREDICTION
// ============================================

/**
 * Predict labour hours based on experienced productivity rates
 * Accounts for all complexity multipliers
 */
export function predictLabourHours(params: {
    tonnage: number;
    systemType: 'layher' | 'steel-tube';
    siteComplexity: 'simple' | 'moderate' | 'complex' | 'very-complex';
    height: number;
    isBrownfield: boolean;
    culturalRisk: 'low' | 'medium' | 'high';
    isNightShift: boolean;
    isProgrammeCompressed: boolean;
}): {
    erectionHours: number;
    modificationHours: number;
    dismantleHours: number;
    supervisionHours: number;
    totalHours: number;
    productivity: number; // tonnes per crew per day
    multipliers: Record<string, number>;
} {
    // Base productivity (tonnes per crew per day)
    const baseProductivity = {
        'layher-simple': 4.0,
        'layher-moderate': 3.0,
        'layher-complex': 2.0,
        'layher-very-complex': 1.5,
        'steel-tube-simple': 3.5,
        'steel-tube-moderate': 2.5,
        'steel-tube-complex': 1.8,
        'steel-tube-very-complex': 1.2,
    };

    const key = `${params.systemType}-${params.siteComplexity}` as keyof typeof baseProductivity;
    let productivity = baseProductivity[key] || 2.5;

    // Apply multipliers
    const multipliers: Record<string, number> = {};

    if (params.height > 30) {
        multipliers.highRise = 1.1;
        productivity *= 0.91; // Inverse of 1.1
    }

    if (params.isBrownfield) {
        multipliers.brownfield = 1.25;
        productivity *= 0.8;
    }

    if (params.culturalRisk === 'high') {
        multipliers.highRiskCulture = 1.15;
        productivity *= 0.87;
    } else if (params.culturalRisk === 'medium') {
        multipliers.mediumRiskCulture = 1.08;
        productivity *= 0.93;
    }

    if (params.isNightShift) {
        multipliers.nightShift = 1.3;
        productivity *= 0.77;
    }

    if (params.isProgrammeCompressed) {
        multipliers.programmeCompressed = 1.2;
        productivity *= 0.83;
    }

    // Calculate hours (8 hours per crew day)
    const crewDays = params.tonnage / productivity;
    const baseHours = crewDays * 8;

    // Task breakdown
    const erectionHours = Math.round(baseHours);
    const modificationHours = Math.round(baseHours * 0.3); // Typically 30% of erection
    const dismantleHours = Math.round(baseHours * 0.7); // 70% of erection hours
    const supervisionHours = Math.round((erectionHours + modificationHours + dismantleHours) * 0.15); // 15% supervision

    const totalHours = erectionHours + modificationHours + dismantleHours + supervisionHours;

    return {
        erectionHours,
        modificationHours,
        dismantleHours,
        supervisionHours,
        totalHours,
        productivity,
        multipliers,
    };
}

// ============================================
// 4. BUILDING CODE COMPLIANCE PREDICTOR
// ============================================

/**
 * Proactively identify applicable building codes and standards
 * Based on project characteristics
 */
export function identifyApplicableCodes(params: {
    height: number;
    systemType: 'layher' | 'steel-tube';
    hasPublicInterface: boolean;
    hasStairs: boolean;
    loadingClass: 'light' | 'medium' | 'heavy';
    windExposure: 'low' | 'medium' | 'high';
    facadeType: string;
}): {
    standard: string;
    clauses: string[];
    requiresEngineeredDesign: boolean;
    requiresInspection: string[];
    reasoning: string;
}[] {
    const applicableCodes: ReturnType<typeof identifyApplicableCodes> = [];

    // AS/NZS 1576.1 - General Requirements (ALWAYS applies)
    applicableCodes.push({
        standard: 'AS/NZS 1576.1',
        clauses: ['4.1 Materials', '4.2 Stability', '4.3 Foundations', '5.1 Inspection'],
        requiresEngineeredDesign: false,
        requiresInspection: ['Initial', 'Weekly', 'After modification'],
        reasoning: 'General scaffolding requirements - applies to all scaffold installations',
    });

    // AS/NZS 1576.3 - Prefabricated and Tube-and-Coupler Scaffolding
    if (params.systemType === 'layher' || params.facadeType.includes('facade')) {
        applicableCodes.push({
            standard: 'AS/NZS 1576.3',
            clauses: [
                '3.2 Design loads',
                '3.3 Tie spacing',
                '3.4 Height-to-base ratio',
                '4.1 Platform requirements',
            ],
            requiresEngineeredDesign: params.height > 24 || params.windExposure === 'high',
            requiresInspection: ['Initial', 'Weekly'],
            reasoning: params.height > 24
                ? 'Facade scaffold >24m height - engineered design mandatory'
                : 'Standard facade access scaffold requirements',
        });
    }

    // AS/NZS 4576 - Stair Requirements
    if (params.hasStairs) {
        applicableCodes.push({
            standard: 'AS/NZS 4576',
            clauses: [
                '3.1 Rise and tread dimensions (rise ≤300mm, tread ≥250mm)',
                '3.2 Handrails both sides (900-1000mm height)',
                '3.3 Landings (≤3.6m vertical travel)',
            ],
            requiresEngineeredDesign: false,
            requiresInspection: ['Initial', 'Monthly'],
            reasoning: 'Stairs provided for scaffold access - AS/NZS 4576 compliance required',
        });
    }

    // NCC Volume 1 - Building Code of Australia (for public interface)
    if (params.hasPublicInterface) {
        applicableCodes.push({
            standard: 'NCC Volume 1 - C3.7',
            clauses: [
                'C3.7.1 Fall prevention (edge protection)',
                'C3.7.2 Guardrails (1.0-1.2m height)',
                'C3.7.3 Toe boards (≥100mm height)',
                'C3.7.4 Debris netting',
            ],
            requiresEngineeredDesign: params.height > 10,
            requiresInspection: ['Daily visual', 'Weekly formal'],
            reasoning: 'Public footpath/interface - enhanced fall prevention requirements',
        });
    }

    // WHS Regulations - High Risk Construction Work
    applicableCodes.push({
        standard: 'WHS Regulations 2011 - Part 6.3',
        clauses: [
            'Reg 306 Safe Work Method Statement (SWMS)',
            'Reg 309 Competent person inspections',
            'Reg 310 Stability requirements',
            'Reg 319 Loading limits displayed',
        ],
        requiresEngineeredDesign: false,
        requiresInspection: ['Before first use', 'After incidents', 'Regular intervals'],
        reasoning: 'Scaffolding is High Risk Construction Work under WHS Regulations',
    });

    // Wind Loading (AS/NZS 1170.2)
    if (params.windExposure === 'high') {
        applicableCodes.push({
            standard: 'AS/NZS 1170.2',
            clauses: [
                '2.3 Wind region classification',
                '3.2 Site exposure category',
                '5.3 Dynamic response factor',
            ],
            requiresEngineeredDesign: true,
            requiresInspection: ['Post-storm (>50km/h winds)'],
            reasoning: 'High wind exposure site - wind loading calculations required',
        });
    }

    return applicableCodes;
}

// ============================================
// 5. RISK PREDICTION ENGINE
// ============================================

/**
 * Predict risks based on project characteristics and workforce culture
 * Honest assessment of scaffolding industry realities
 */
export function predictProjectRisks(params: {
    tier: 1 | 2 | 3;
    siteLocation: string;
    unionProfile: 'non-union' | 'mixed' | 'union';
    remoteness: 'urban' | 'suburban' | 'rural' | 'remote';
    duration: number; // months
    isBrownfield: boolean;
    hasSecurityConcerns: boolean;
}): {
    culturalRisk: 'low' | 'medium' | 'high';
    behaviouralAllowance: number; // % of base labour
    recommendedControls: string[];
    supervisionMultiplier: number;
}[] {
    const risks: ReturnType<typeof predictProjectRisks> = [];

    // Workforce cultural risk profiling
    let culturalRisk: 'low' | 'medium' | 'high' = 'low';
    let behaviouralAllowance = 0;
    const controls: string[] = [];
    let supervisionMultiplier = 1.0;

    // Tier 1 sites generally have stronger safety culture
    if (params.tier === 1) {
        culturalRisk = 'low';
        behaviouralAllowance = 5;
        controls.push('Standard site induction');
        controls.push('Weekly toolbox talks');
    } else if (params.tier === 2) {
        culturalRisk = 'medium';
        behaviouralAllowance = 15;
        supervisionMultiplier = 1.15;
        controls.push('Enhanced induction with behavioral safety module');
        controls.push('Daily pre-starts');
        controls.push('Bi-weekly site audits');
    } else {
        culturalRisk = 'high';
        behaviouralAllowance = 25;
        supervisionMultiplier = 1.4;
        controls.push('Comprehensive behavioral safety program');
        controls.push('Daily pre-starts with conflict de-escalation training');
        controls.push('Weekly site audits');
        controls.push('On-call conflict mediator');
    }

    // Union/non-union dynamics
    if (params.unionProfile === 'mixed') {
        behaviouralAllowance += 10;
        controls.push('Union delegate engagement protocol');
        controls.push('Clear demarcation of work boundaries');
    }

    // Remote sites increase risk
    if (params.remoteness === 'remote' || params.remoteness === 'rural') {
        behaviouralAllowance += 15;
        supervisionMultiplier *= 1.2;
        controls.push('Increased supervision due to isolation');
        controls.push('Substance screening protocols');
        controls.push('Mental health support access');
    }

    // Long-duration projects
    if (params.duration > 12) {
        behaviouralAllowance += 10;
        controls.push('Crew rotation to prevent burnout');
        controls.push('Quarterly behavioral reviews');
    }

    // Brownfield/live sites
    if (params.isBrownfield) {
        behaviouralAllowance += 10;
        controls.push('Increased vigilance in live environments');
        controls.push('Clear separation from public/tenants');
    }

    // Security concerns (high-profile sites, cultural sensitivities)
    if (params.hasSecurityConcerns) {
        behaviouralAllowance += 15;
        controls.push('Security clearance for all crew');
        controls.push('Lock-out procedures for incomplete areas');
        controls.push('Daily security briefings');
    }

    risks.push({
        culturalRisk,
        behaviouralAllowance: Math.min(behaviouralAllowance, 50), // Cap at 50%
        recommendedControls: controls,
        supervisionMultiplier: Math.min(supervisionMultiplier, 2.0), // Cap at 2x
    });

    return risks;
}

// ============================================
// 6. COST PREDICTION ENGINE
// ============================================

/**
 * Predict total project cost from limited early inputs
 * Uses industry benchmarks and heuristics
 */
export function predictProjectCost(params: {
    perimeter: number;
    height: number;
    duration: number; // months
    systemType: 'layher' | 'steel-tube';
    region: string;
    complexity: 'simple' | 'moderate' | 'complex' | 'very-complex';
}): {
    estimatedCost: number;
    confidenceRange: { min: number; max: number };
    breakdown: {
        materials: number;
        labour: number;
        plant: number;
        overhead: number;
        profit: number;
    };
    reasoning: string;
} {
    // Industry benchmark: Scaffold cost per m² of facade
    const costPerSqm = {
        'layher-simple': 180,
        'layher-moderate': 220,
        'layher-complex': 280,
        'layher-very-complex': 350,
        'steel-tube-simple': 150,
        'steel-tube-moderate': 190,
        'steel-tube-complex': 240,
        'steel-tube-very-complex': 300,
    };

    const key = `${params.systemType}-${params.complexity}` as keyof typeof costPerSqm;
    const baseCostPerSqm = costPerSqm[key] || 220;

    // Calculate area
    const area = params.perimeter * params.height;

    // Base cost
    const baseCost = area * baseCostPerSqm;

    // Regional multiplier (NSW/VIC typically 10% higher than QLD)
    let regionalMultiplier = 1.0;
    if (params.region.includes('NSW') || params.region.includes('Sydney')) {
        regionalMultiplier = 1.1;
    } else if (params.region.includes('VIC') || params.region.includes('Melbourne')) {
        regionalMultiplier = 1.08;
    }

    const adjustedCost = baseCost * regionalMultiplier;

    // Breakdown (typical percentages)
    const breakdown = {
        materials: adjustedCost * 0.45,
        labour: adjustedCost * 0.30,
        plant: adjustedCost * 0.10,
        overhead: adjustedCost * 0.08,
        profit: adjustedCost * 0.07,
    };

    // Confidence range (±15% for early estimate)
    const confidenceRange = {
        min: Math.round(adjustedCost * 0.85),
        max: Math.round(adjustedCost * 1.15),
    };

    const reasoning = `Estimated at $${baseCostPerSqm}/m² for ${params.systemType} ${params.complexity} scaffold. ` +
        `Total area: ${area.toFixed(0)}m². Regional multiplier: ${regionalMultiplier}x for ${params.region}. ` +
        `Confidence range ±15% due to limited project details at this stage.`;

    return {
        estimatedCost: Math.round(adjustedCost),
        confidenceRange,
        breakdown,
        reasoning,
    };
}
