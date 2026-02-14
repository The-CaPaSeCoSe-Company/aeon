# Estimator - Scaffolding Estimation Management System

A comprehensive SAAS application for scaffolding estimation management designed for Tier 1, 2, and 3 builders in the construction industry.

## Features

- **6-Stage Estimation Workflow**: Structured process from scope capture to approval
- **AS/NZS Compliance**: Automated validation against AS/NZS 1576, 4576, NCC, and WHS standards
- **DIKWP Framework**: Data-to-Wisdom transformation for better decision-making
- **Knowledge Base**: Supplier management, award rates, productivity benchmarks
- **Kaizen Continuous Improvement**: Estimate vs actual tracking
- **ISO 9001 Integration**: Quality management and audit trails
- **Premium UI**: Modern glassmorphism design with construction-themed gradients

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React

## Getting Started

### Install dependencies:

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
Estimator/
├── src/
│   ├── app/               # Next.js app directory
│   │   ├── dashboard/     # Main dashboard
│   │   ├── estimates/     # Estimation workflow
│   │   └── globals.css    # Global styles
│   ├── components/        # React components
│   ├── lib/              # Utilities and data
│   │   └── data/         # Example data
│   └── types/            # TypeScript definitions
├── public/               # Static assets
└── package.json
```

## Six-Stage Workflow

1. **Stage 1**: Project Intake & Scope Capture
2. **Stage 2**: Site Analysis & Dimensional Survey
3. **Stage 3**: System Selection & Engineering
4. **Stage 4**: Take-off & Quantification (BOQ)
5. **Stage 5**: Cost & Risk Analysis
6. **Stage 6**: Approval & Issue to Tender

## Example Data

The application includes comprehensive example data:

- 30-storey CBD tower estimate (complete)
- Residential complex estimate (archived)
- Commercial retrofit (in progress)
- Supplier database
- Productivity benchmarks
- Regional award rates

## License

Proprietary - All rights reserved

## Support

For support and inquiries, please contact your system administrator.
