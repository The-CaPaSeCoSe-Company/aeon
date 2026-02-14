// ============================================
// CORE DATA TYPES
// ============================================

export type TierLevel = 1 | 2 | 3;
export type EstimateStatus = 'draft' | 'in-progress' | 'under-review' | 'issued' | 'archived';
export type StageNumber = 1 | 2 | 3 | 4 | 5 | 6;
export type StageStatus = 'pending' | 'in-progress' | 'complete';
export type BuildingType = 'commercial-new' | 'residential' | 'retrofit' | 'brownfield';
export type SystemType = 'layher' | 'steel-tube';
export type LoadingClass = 'light' | 'medium' | 'heavy';
export type RiskLevel = 'low' | 'medium' | 'high';

// ============================================
// ESTIMATE
// ============================================

export interface Estimate {
    id: string; // Format: EST-YYYY-MM-XXX-###
    projectName: string;
    tier: TierLevel;
    status: EstimateStatus;
    currentStage: StageNumber;
    createdAt: Date;
    updatedAt: Date;

    // Stage data
    stage1?: ScopeCapture;
    stage2?: SiteAnalysis;
    stage3?: SystemSelection;
    stage4?: BillOfQuantities;
    stage5?: CostAnalysis;
    stage6?: Approval;

    // Progress tracking
    stages: StageProgress[];
}

export interface StageProgress {
    stage: StageNumber;
    status: StageStatus;
    completedAt?: Date;
    completedBy?: string;
}

// ============================================
// STAGE 1: SCOPE CAPTURE
// ============================================

export interface ScopeCapture {
    clientBuilder: {
        name: string;
        tier: TierLevel;
        contact: string;
    };
    project: {
        location: {
            state: string;
            city: string;
            address: string;
        };
        buildingType: BuildingType;
        structuralType: 'concrete' | 'steel' | 'masonry' | 'mixed';
    };
    programme: {
        startDate: Date;
        keyMilestones: Milestone[];
        pressureIndicator: 'green' | 'amber' | 'red';
    };
    facadeTrades: string[];
    specialConditions: {
        securityProfile: 'standard' | 'elevated' | 'high';
        culturalConsiderations: string[];
        siteAccessConstraints: string[];
    };
    assumptions: string[];
}

export interface Milestone {
    name: string;
    date: Date;
    description?: string;
}

// ============================================
// STAGE 2: SITE ANALYSIS
// ============================================

export interface SiteAnalysis {
    dimensions: {
        perimeter: number; // meters
        heightProfile: HeightProfile[];
        elevations: Elevation[];
    };
    architecturalFeatures: {
        stepIns: StepFeature[];
        stepOuts: StepFeature[];
        balconies: Balcony[];
        setbacks: Setback[];
        penetrations: Penetration[];
    };
    structuralGrid: {
        baySpacing: number; // meters
        columnPositions: string; // description
    };
    siteConditions: {
        groundTopology: string;
        utilityConflicts: string[];
        adjacentStructures: string[];
    };
    accessStrategy: {
        siteEntry: string;
        cranePositions: string[];
        hoistZones: string[];
    };
    environmental: {
        windExposure: 'low' | 'medium' | 'high';
        temperatureRange: string;
        uvRisk: 'low' | 'medium' | 'high';
        saltSpray: boolean;
    };
    labourMarket: {
        region: string;
        awardRate: number; // AUD per hour
        superannuation: number; // percentage
        levies: number; // percentage
        unionProfile: 'non-union' | 'union' | 'mixed';
    };
    sitePhotos: string[]; // URLs or file paths
    siteSketch?: string; // URL or file path
}

export interface HeightProfile {
    segment: string; // e.g., "North facade"
    height: number; // meters
}

export interface Elevation {
    name: string; // North, South, East, West
    length: number; // meters
    height: number; // meters
    notes: string;
}

export interface StepFeature {
    level: number;
    dimension: number; // meters
    location: string;
}

export interface Balcony {
    level: number;
    depth: number; // meters
    length: number; // meters
}

export interface Setback {
    level: number;
    distance: number; // meters
}

export interface Penetration {
    type: string;
    area: number; // square meters
    location: string;
}

// ============================================
// STAGE 3: SYSTEM SELECTION
// ============================================

export interface SystemSelection {
    systemType: SystemType;
    bayConfiguration: {
        width: number; // meters
        depth: number; // meters
        liftsPerElevation: number;
        totalLifts: number;
    };
    loadingClass: LoadingClass;
    tiePattern: {
        horizontalSpacing: number; // meters
        verticalSpacing: number; // meters
        totalTies: number;
    };
    stabilityCheck: {
        heightToBaseRatio: number;
        isApproved: boolean;
    };
    deckType: 'timber' | 'steel-mesh';
    complianceFlags: {
        engineeredDesignRequired: boolean;
        reason?: string;
    };
    standardsApplied: string[]; // e.g., ["AS/NZS 1576.1", "AS/NZS  1576.3"]
}

// ============================================
// STAGE 4: BILL OF QUANTITIES
// ============================================

export interface BillOfQuantities {
    components: ComponentItem[];
    labour: LabourEstimate;
    complianceOverhead: ComplianceItem[];
    riskAllowances: RiskAllowance[];
    totalTonnage: number;
    wasteFactor: number; // percentage
}

export interface ComponentItem {
    id: string;
    category: 'standards' | 'ledgers' | 'decks' | 'braces' | 'ties' | 'stairs' | 'other';
    description: string;
    quantity: number;
    unit: string;
    unitWeight?: number; // kg
    totalWeight?: number; // kg
}

export interface LabourEstimate {
    erection: {
        hours: number;
        crewSize: number;
        productivity: number; // tonnes per day
    };
    modification: {
        hours: number;
    };
    dismantle: {
        hours: number;
    };
    supervision: {
        hours: number;
    };
    total: number; // total hours
    complexityMultipliers: {
        highRise?: number;
        brownfield?: number;
        highRiskCulture?: number;
        nightShift?: number;
        compressed?: number;
    };
}

export interface ComplianceItem {
    description: string;
    hours: number;
}

export interface RiskAllowance {
    type: string;
    description: string;
    percentage: number;
    value: number; // hours or cost
}

// ============================================
// STAGE 5: COST ANALYSIS
// ============================================

export interface CostAnalysis {
    componentPricing: ComponentPricing[];
    labourCosts: LabourCosts;
    plantAndTransport: PlantTransportCosts;
    subtotal: number;
    contingency: {
        percentage: number;
        amount: number;
    };
    overhead: {
        percentage: number;
        amount: number;
    };
    costBase: number;
    profit: {
        percentage: number;
        amount: number;
    };
    totalExcGST: number;
    gst: number;
    totalIncGST: number;
    riskRegister: RiskRegisterItem[];
}

export interface ComponentPricing {
    componentId: string;
    description: string;
    quantity: number;
    unit: string;
    unitRate: number; // AUD
    total: number; // AUD
    supplier?: string;
}

export interface LabourCosts {
    erection: number;
    modification: number;
    dismantle: number;
    supervision: number;
    hourlyRate: number;
    total: number;
}

export interface PlantTransportCosts {
    craneHire: number;
    hoistHire: number;
    transport: number;
    inspections: number;
    total: number;
}

export interface RiskRegisterItem {
    id: string;
    risk: string;
    likelihood: RiskLevel;
    impact: RiskLevel;
    mitigation: string;
    costImpact?: number;
    timeImpact?: string;
}

// ============================================
// STAGE 6: APPROVAL
// ============================================

export interface Approval {
    qaReview: {
        reviewedBy: string;
        reviewDate: Date;
        comments: string[];
        approved: boolean;
    };
    estimateNarrative: {
        executiveSummary: string;
        scopeInclusions: string[];
        scopeExclusions: string[];
        methodology: string;
        complianceStatement: string;
        riskSummary: string;
        specialConditions: string[];
    };
    builderApproval: {
        approvedBy?: string;
        approvalDate?: Date;
        approvalEmail?: string;
        comments?: string;
    };
    issueDetails: {
        issuedDate?: Date;
        estimateId: string;
        validUntil?: Date;
        supportingDocs: string[]; // file paths
    };
}

// ============================================
// KNOWLEDGE BASE
// ============================================

export interface Supplier {
    id: string;
    name: string;
    contact: {
        email: string;
        phone: string;
        address: string;
    };
    componentPricing: SupplierPricing[];
    leadTimeDays: number;
    rating: number; // 1-5
    notes: string;
}

export interface SupplierPricing {
    componentType: string;
    unitRate: number;
    effectiveDate: Date;
    expiryDate?: Date;
}

export interface ProductivityBenchmark {
    projectType: BuildingType;
    systemType: SystemType;
    complexity: 'simple' | 'moderate' | 'complex' | 'very-complex';
    tonnesPerCrewPerDay: number;
    updatedDate: Date;
}

export interface AwardRate {
    region: string; // e.g., "NSW", "VIC"
    role: string; // e.g., "Scaffold Erector"
    hourlyRate: number;
    superannuation: number; // percentage
    levies: number; // percentage
    effectiveDate: Date;
}

// ============================================
// KAIZEN & CONTINUOUS IMPROVEMENT
// ============================================

export interface KaizenReview {
    estimateId: string;
    projectName: string;
    completionDate: Date;

    variance: {
        tonnage: {
            estimated: number;
            actual: number;
            variance: number; // percentage
        };
        hours: {
            estimated: number;
            actual: number;
            variance: number; // percentage
        };
        cost: {
            estimated: number;
            actual: number;
            variance: number; // percentage
        };
    };

    issues: {
        description: string;
        impact: string;
        rootCause: string;
    }[];

    lessonsLearned: string[];
    correctiveActions: string[];

    reviewedBy: string;
    reviewDate: Date;
}

// ============================================
// COMPLIANCE
// ============================================

export interface ComplianceCheck {
    standard: string; // e.g., "AS/NZS 1576.3"
    clause: string;
    requirement: string;
    status: 'pass' | 'fail' | 'warning' | 'n/a';
    notes: string;
    validatedBy?: string;
    validatedDate?: Date;
}
