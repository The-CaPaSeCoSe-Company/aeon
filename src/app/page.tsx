import Link from 'next/link';

export default function HomePage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-8">
            {/* Hero Section */}
            <div className="max-w-6xl w-full text-center mb-16 animate-fade-in">
                {/* Logo/Title */}
                <div className="mb-8">
                    <h1 className="text-7xl font-bold mb-4 text-gradient">
                        Estimator
                    </h1>
                    <p className="text-2xl text-slate-600 dark:text-slate-400 font-light">
                        Scaffolding Estimation Management System
                    </p>
                </div>

                {/* Tagline */}
                <div className="mb-12">
                    <p className="text-lg text-slate-700 dark:text-slate-300 max-w-3xl mx-auto">
                        Professional estimation platform for Tier 1, 2, and 3 builders.
                        <br />
                        Built with DIKWP principles, ISO 9001 compliance, and AS/NZS standards.
                    </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex gap-6 justify-center mb-16">
                    <Link href="/dashboard" className="btn-primary">
                        Open Dashboard
                    </Link>
                    <Link href="/login" className="btn-secondary">
                        Sign In
                    </Link>
                </div>
            </div>

            {/* Feature Cards */}
            <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up">
                <FeatureCard
                    icon="📋"
                    title="6-Stage Workflow"
                    description="Structured estimation process from scope capture to approval"
                />
                <FeatureCard
                    icon="✓"
                    title="AS/NZS Compliance"
                    description="Automated validation against industry standards"
                />
                <FeatureCard
                    icon="📊"
                    title="Analytics & Kaizen"
                    description="Continuous improvement through estimate vs actual tracking"
                />
                <FeatureCard
                    icon="🎯"
                    title="DIKWP Framework"
                    description="Data to wisdom transformation for better decisions"
                />
            </div>

            {/* Stats Section */}
            <div className="max-w-7xl w-full mt-16 grid grid-cols-3 gap-8">
                <StatCard number="6" label="Estimation Stages" />
                <StatCard number="4" label="Compliance Standards" />
                <StatCard number="∞" label="Projects Supported" />
            </div>
        </div>
    );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
    return (
        <div className="glass-card p-6 hover:scale-105 transition-transform duration-300 group">
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{icon}</div>
            <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">{title}</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">{description}</p>
        </div>
    );
}

function StatCard({ number, label }: { number: string; label: string }) {
    return (
        <div className="glass-card p-8 text-center group hover:shadow-glow transition-all duration-300">
            <div className="text-6xl font-bold mb-2 text-gradient group-hover:scale-110 transition-transform">
                {number}
            </div>
            <div className="text-slate-600 dark:text-slate-400 font-medium">{label}</div>
        </div>
    );
}
