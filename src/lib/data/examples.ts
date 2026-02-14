import type {
    Estimate,
    Supplier,
    ProductivityBenchmark,
    AwardRate,
    KaizenReview
} from '@/types';

// ============================================
// EXAMPLE ESTIMATES
// ============================================

export const exampleEstimates: Estimate[] = [
    {
        id: 'EST-2025-01-SYD-HIGH-001',
        projectName: '30-Storey Mixed-Use Tower - Barangaroo',
        tier: 1,
        status: 'issued',
        currentStage: 6,
        createdAt: new Date('2024-12-01'),
        updatedAt: new Date('2024-12-23'),

        stages: [
            { stage: 1, status: 'complete', completedAt: new Date('2024-12-05'), completedBy: 'J. Smith' },
            { stage: 2, status: 'complete', completedAt: new Date('2024-12-08'), completedBy: 'J. Smith' },
            { stage: 3, status: 'complete', completedAt: new Date('2024-12-12'), completedBy: 'J. Smith' },
            { stage: 4, status: 'complete', completedAt: new Date('2024-12-16'), completedBy: 'J. Smith' },
            { stage: 5, status: 'complete', completedAt: new Date('2024-12-20'), completedBy: 'J. Smith' },
            { stage: 6, status: 'complete', completedAt: new Date('2024-12-23'), completedBy: 'M. Chen' },
        ],

        stage1: {
            clientBuilder: {
                name: 'Tier 1 Major Builder',
                tier: 1,
                contact: 'pm@t1builder.com.au',
            },
            project: {
                location: {
                    state: 'NSW',
                    city: 'Sydney',
                    address: 'Barangaroo, Sydney CBD',
                },
                buildingType: 'commercial-new',
                structuralType: 'concrete',
            },
            programme: {
                startDate: new Date('2025-03-01'),
                keyMilestones: [
                    { name: 'Facade Start', date: new Date('2025-03-15') },
                    { name: 'Level 15 Milestone', date: new Date('2025-09-01') },
                    { name: 'Completion', date: new Date('2026-09-01') },
                ],
                pressureIndicator: 'amber',
            },
            facadeTrades: ['Glazing', 'Facade fixing', 'Concrete finishing', 'Painting'],
            specialConditions: {
                securityProfile: 'high',
                culturalConsiderations: ['High-profile CBD site', 'Security-sensitive'],
                siteAccessConstraints: ['Waterfront interface', 'Public footpath', 'Night-time noise restrictions'],
            },
            assumptions: [
                'Full perimeter facade access scaffold to level 30',
                'Two stair towers at corners',
                'Three loading bays at podium level',
                'Protection fans over public footpath',
                'Layher Allround system selected',
            ],
        },

        stage2: {
            dimensions: {
                perimeter: 200,
                heightProfile: [
                    { segment: 'Ground to Level 10', height: 30 },
                    { segment: 'Level 10 to Level 30', height: 60 },
                ],
                elevations: [
                    { name: 'North', length: 50, height: 90, notes: 'Main facade' },
                    { name: 'South', length: 50, height: 90, notes: 'Waterfront facing' },
                    { name: 'East', length: 50, height: 90, notes: 'Adjacent building' },
                    { name: 'West', length: 50, height: 90, notes: 'Public footpath interface' },
                ],
            },
            architecturalFeatures: {
                stepIns: [{ level: 10, dimension: 5, location: 'All elevations' }],
                stepOuts: [],
                balconies: [
                    { level: 3, depth: 2.5, length: 40 },
                    { level: 6, depth: 2.5, length: 40 },
                    { level: 9, depth: 2.5, length: 40 },
                ],
                setbacks: [{ level: 10, distance: 5 }],
                penetrations: [],
            },
            structuralGrid: {
                baySpacing: 8,
                columnPositions: 'Regular grid at 8m centers',
            },
            siteConditions: {
                groundTopology: 'Level site, waterfront adjacent',
                utilityConflicts: ['Underground utilities along west elevation'],
                adjacentStructures: ['Existing tower to east', 'Public wharf to south'],
            },
            accessStrategy: {
                siteEntry: 'Northern access road',
                cranePositions: ['Central tower crane', 'Mobile crane for erection'],
                hoistZones: ['North-east corner', 'South-west corner'],
            },
            environmental: {
                windExposure: 'high',
                temperatureRange: '5-35°C',
                uvRisk: 'high',
                saltSpray: true,
            },
            labourMarket: {
                region: 'NSW - Sydney',
                awardRate: 72,
                superannuation: 11.5,
                levies: 2.5,
                unionProfile: 'union',
            },
            sitePhotos: [],
            siteSketch: undefined,
        },

        stage3: {
            systemType: 'layher',
            bayConfiguration: {
                width: 2.57,
                depth: 0.73,
                liftsPerElevation: 45,
                totalLifts: 45,
            },
            loadingClass: 'medium',
            tiePattern: {
                horizontalSpacing: 4,
                verticalSpacing: 4,
                totalTies: 1125,
            },
            stabilityCheck: {
                heightToBaseRatio: 6,
                isApproved: false, // Requires engineered design
            },
            deckType: 'timber',
            complianceFlags: {
                engineeredDesignRequired: true,
                reason: 'Height >24m and height-to-base ratio 6:1',
            },
            standardsApplied: ['AS/NZS 1576.1', 'AS/NZS 1576.3', 'NCC C3.7', 'WHS Regulations'],
        },

        stage4: {
            components: [
                {
                    id: 'c1',
                    category: 'standards',
                    description: 'Layher Standards 1.5m',
                    quantity: 2800,
                    unit: 'ea',
                    unitWeight: 15,
                    totalWeight: 42000,
                },
                {
                    id: 'c2',
                    category: 'ledgers',
                    description: 'Layher Ledgers 2.57m',
                    quantity: 2800,
                    unit: 'ea',
                    unitWeight: 8,
                    totalWeight: 22400,
                },
                {
                    id: 'c3',
                    category: 'braces',
                    description: 'Layher Diagonal Braces',
                    quantity: 1400,
                    unit: 'ea',
                    unitWeight: 6,
                    totalWeight: 8400,
                },
                {
                    id: 'c4',
                    category: 'decks',
                    description: 'Timber Decks 2m x 1m',
                    quantity: 1400,
                    unit: 'ea',
                    unitWeight: 12,
                    totalWeight: 16800,
                },
                {
                    id: 'c5',
                    category: 'ties',
                    description: 'Tie assemblies',
                    quantity: 1125,
                    unit: 'ea',
                    unitWeight: 2,
                    totalWeight: 2250,
                },
                {
                    id: 'c6',
                    category: 'stairs',
                    description: 'Stair tower complete',
                    quantity: 2,
                    unit: 'set',
                    unitWeight: 5000,
                    totalWeight: 10000,
                },
            ],
            labour: {
                erection: {
                    hours: 1120,
                    crewSize: 3,
                    productivity: 2.5,
                },
                modification: {
                    hours: 600,
                },
                dismantle: {
                    hours: 784,
                },
                supervision: {
                    hours: 288,
                },
                total: 2792,
                complexityMultipliers: {
                    highRise: 1.1,
                    brownfield: 1.0,
                    highRiskCulture: 1.15,
                },
            },
            complianceOverhead: [
                { description: 'Engineering design', hours: 60 },
                { description: 'Initial inspection', hours: 12 },
                { description: 'Weekly inspections (18 months)', hours: 216 },
            ],
            riskAllowances: [
                {
                    type: 're-work',
                    description: 'Scope changes and modifications',
                    percentage: 15,
                    value: 418, // hours
                },
                {
                    type: 'cultural',
                    description: 'Site culture and behavioral risk',
                    percentage: 20,
                    value: 144, // hours
                },
            ],
            totalTonnage: 101.85,
            wasteFactor: 7.5,
        },

        stage5: {
            componentPricing: [
                { componentId: 'c1', description: 'Layher Standards', quantity: 2800, unit: 'ea', unitRate: 110, total: 308000, supplier: 'Layher Australia' },
                { componentId: 'c2', description: 'Layher Ledgers', quantity: 2800, unit: 'ea', unitRate: 65, total: 182000, supplier: 'Layher Australia' },
                { componentId: 'c3', description: 'Layher Braces', quantity: 1400, unit: 'ea', unitRate: 75, total: 105000, supplier: 'Layher Australia' },
                { componentId: 'c4', description: 'Timber Decks', quantity: 1400, unit: 'ea', unitRate: 85, total: 119000 },
                { componentId: 'c5', description: 'Ties', quantity: 1125, unit: 'ea', unitRate: 45, total: 50625 },
                { componentId: 'c6', description: 'Stair Towers', quantity: 2, unit: 'set', unitRate: 12000, total: 24000 },
            ],
            labourCosts: {
                erection: 80640,
                modification: 43200,
                dismantle: 56448,
                supervision: 27360,
                hourlyRate: 72,
                total: 207648,
            },
            plantAndTransport: {
                craneHire: 15000,
                hoistHire: 25000,
                transport: 147000,
                inspections: 5000,
                total: 192000,
            },
            subtotal: 1287273,
            contingency: {
                percentage: 6,
                amount: 77236,
            },
            overhead: {
                percentage: 10,
                amount: 136451,
            },
            costBase: 1500960,
            profit: {
                percentage: 12,
                amount: 180115,
            },
            totalExcGST: 1681075,
            gst: 168108,
            totalIncGST: 1849183,
            riskRegister: [
                {
                    id: 'r1',
                    risk: 'Programme compression',
                    likelihood: 'medium',
                    impact: 'high',
                    mitigation: 'Early crew mobilization, pre-fab stair towers',
                    costImpact: 4800,
                    timeImpact: '+8 weeks labour',
                },
                {
                    id: 'r2',
                    risk: 'Salt-spray corrosion',
                    likelihood: 'high',
                    impact: 'medium',
                    mitigation: 'Hot-dip galvanized ties, stainless fasteners, monthly rinse',
                    costImpact: 18000,
                },
                {
                    id: 'r3',
                    risk: 'Crew behavioural risk',
                    likelihood: 'medium',
                    impact: 'high',
                    mitigation: 'Behavioural safety induction, conflict mediator on-call',
                    costImpact: 23000,
                    timeImpact: '+20% supervision',
                },
            ],
        },

        stage6: {
            qaReview: {
                reviewedBy: 'M. Chen (GM)',
                reviewDate: new Date('2024-12-22'),
                comments: [
                    'Supplier lead times confirmed',
                    'Labour rates verified against award',
                    'Risk contingency appropriate for site profile',
                ],
                approved: true,
            },
            estimateNarrative: {
                executiveSummary: 'Full perimeter facade access scaffold for 30-storey mixed-use tower using Layher Allround modular system. 18-month programme with flexibility for scope changes.',
                scopeInclusions: [
                    'Full perimeter coverage (200m × 90m)',
                    'Two stair towers and three loading bays',
                    'Engineered tie design',
                    'Public footpath protection',
                    'Initial and ongoing inspections',
                ],
                scopeExclusions: [
                    'Internal platforms (by others)',
                    'Temporary roof protection',
                    'Builder hoarding and fencing',
                ],
                methodology: 'Layher Allround modular system @ 2.57m bays, 2m lifts. Productivity: 2.5 tonnes/crew/day (medium complexity, CBD constrained access).',
                complianceStatement: 'AS/NZS 1576.3, NCC fall prevention, engineered design required (height >24m).',
                riskSummary: 'Amber site: CBD location, security, union presence. +20% supervision allowance.',
                specialConditions: ['Waterfront environment - corrosion protection', 'Night work restrictions 7pm-7am'],
            },
            builderApproval: {
                approvedBy: 'P. Johnson (PM)',
                approvalDate: new Date('2024-12-23'),
                approvalEmail: 'pm@t1builder.com.au',
                comments: 'Price accepted for tender submission',
            },
            issueDetails: {
                issuedDate: new Date('2024-12-23'),
                estimateId: 'EST-2025-01-SYD-HIGH-001',
                validUntil: new Date('2025-01-20'),
                supportingDocs: ['boq.pdf', 'site-plans.pdf', 'compliance-cert.pdf'],
            },
        },
    },

    // Additional example estimates (abbreviated)
    {
        id: 'EST-2025-02-MEL-RES-045',
        projectName: 'Residential Complex - South Yarra',
        tier: 2,
        status: 'archived',
        currentStage: 6,
        createdAt: new Date('2025-01-05'),
        updatedAt: new Date('2025-01-28'),
        stages: [
            { stage: 1, status: 'complete', completedAt: new Date('2025-01-07') },
            { stage: 2, status: 'complete', completedAt: new Date('2025-01-10') },
            { stage: 3, status: 'complete', completedAt: new Date('2025-01-14') },
            { stage: 4, status: 'complete', completedAt: new Date('2025-01-18') },
            { stage: 5, status: 'complete', completedAt: new Date('2025-01-24') },
            { stage: 6, status: 'complete', completedAt: new Date('2025-01-28') },
        ],
    },

    {
        id: 'EST-2025-03-BNE-COM-012',
        projectName: 'Commercial Building Retrofit - Brisbane CBD',
        tier: 2,
        status: 'in-progress',
        currentStage: 4,
        createdAt: new Date('2025-01-20'),
        updatedAt: new Date('2025-02-10'),
        stages: [
            { stage: 1, status: 'complete', completedAt: new Date('2025-01-22') },
            { stage: 2, status: 'complete', completedAt: new Date('2025-01-28') },
            { stage: 3, status: 'complete', completedAt: new Date('2025-02-05') },
            { stage: 4, status: 'in-progress' },
            { stage: 5, status: 'pending' },
            { stage: 6, status: 'pending' },
        ],
    },
];

// ============================================
// SUPPLIERS
// ============================================

export const exampleSuppliers: Supplier[] = [
    {
        id: 's1',
        name: 'Layher Australia',
        contact: {
            email: 'sales@layher.com.au',
            phone: '1300 LAYHER',
            address: 'Sydney, NSW',
        },
        componentPricing: [
            { componentType: 'Standards 1.5m', unitRate: 110, effectiveDate: new Date('2024-07-01') },
            { componentType: 'Ledgers 2.57m', unitRate: 65, effectiveDate: new Date('2024-07-01') },
            { componentType: 'Diagonal Braces', unitRate: 75, effectiveDate: new Date('2024-07-01') },
        ],
        leadTimeDays: 2,
        rating: 5,
        notes: 'Premium modular system supplier, excellent service',
    },
    {
        id: 's2',
        name: 'Scaffold Solutions Pty Ltd',
        contact: {
            email: 'info@scaffoldsolutions.com.au',
            phone: '02 9999 8888',
            address: 'Melbourne, VIC',
        },
        componentPricing: [
            { componentType: 'Steel Tube 48mm', unitRate: 12, effectiveDate: new Date('2024-06-01') },
            { componentType: 'Couplers', unitRate: 8, effectiveDate: new Date('2024-06-01') },
            { componentType: 'Timber Decks', unitRate: 85, effectiveDate: new Date('2024-06-01') },
        ],
        leadTimeDays: 5,
        rating: 4,
        notes: 'Competitive pricing, good for steel tube projects',
    },
    {
        id: 's3',
        name: 'Premium Scaffold Hire',
        contact: {
            email: 'quotes@premiumscaffold.com.au',
            phone: '07 3333 4444',
            address: 'Brisbane, QLD',
        },
        componentPricing: [
            { componentType: 'Stair Tower Complete', unitRate: 12000, effectiveDate: new Date('2024-08-01') },
            { componentType: 'Loading Bay', unitRate: 8500, effectiveDate: new Date('2024-08-01') },
            { componentType: 'Protection Fan', unitRate: 18000, effectiveDate: new Date('2024-08-01') },
        ],
        leadTimeDays: 7,
        rating: 4,
        notes: 'Specializes in stair towers and special items',
    },
];

// ============================================
// PRODUCTIVITY BENCHMARKS
// ============================================

export const productivityBenchmarks: ProductivityBenchmark[] = [
    {
        projectType: 'commercial-new',
        systemType: 'layher',
        complexity: 'simple',
        tonnesPerCrewPerDay: 4.0,
        updatedDate: new Date('2024-12-01'),
    },
    {
        projectType: 'commercial-new',
        systemType: 'layher',
        complexity: 'moderate',
        tonnesPerCrewPerDay: 3.0,
        updatedDate: new Date('2024-12-01'),
    },
    {
        projectType: 'commercial-new',
        systemType: 'layher',
        complexity: 'complex',
        tonnesPerCrewPerDay: 2.0,
        updatedDate: new Date('2024-12-01'),
    },
    {
        projectType: 'residential',
        systemType: 'layher',
        complexity: 'simple',
        tonnesPerCrewPerDay: 3.5,
        updatedDate: new Date('2024-11-15'),
    },
    {
        projectType: 'retrofit',
        systemType: 'steel-tube',
        complexity: 'very-complex',
        tonnesPerCrewPerDay: 1.2,
        updatedDate: new Date('2024-10-20'),
    },
];

// ============================================
// AWARD RATES
// ============================================

export const awardRates: AwardRate[] = [
    {
        region: 'NSW',
        role: 'Scaffold Erector',
        hourlyRate: 72,
        superannuation: 11.5,
        levies: 2.5,
        effectiveDate: new Date('2024-07-01'),
    },
    {
        region: 'VIC',
        role: 'Scaffold Erector',
        hourlyRate: 70,
        superannuation: 11.5,
        levies: 2.5,
        effectiveDate: new Date('2024-07-01'),
    },
    {
        region: 'QLD',
        role: 'Scaffold Erector',
        hourlyRate: 68,
        superannuation: 11.5,
        levies: 2.5,
        effectiveDate: new Date('2024-07-01'),
    },
    {
        region: 'NSW',
        role: 'Site Supervisor',
        hourlyRate: 95,
        superannuation: 11.5,
        levies: 2.5,
        effectiveDate: new Date('2024-07-01'),
    },
];
