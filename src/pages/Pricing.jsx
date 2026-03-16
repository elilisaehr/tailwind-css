// Pricing.jsx — Page component that assembles pricing cards with plan data.

import PricingCard from '../components/PricingCard/PricingCard';
import { useEffect, useMemo, useState } from 'react';

function Pricing() {
    const [theme, setTheme] = useState(() =>
        document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
    );

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.dataset.theme = 'dark';
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const themeLabel = useMemo(() => (theme === 'dark' ? 'Dark' : 'Light'), [theme]);

    const hobbyPlan = {
        title: 'Hobby',
        priceAmount: 'Free',
        pricePeriod: null,
        includesText: 'Includes:',
        features: ['No credit card required', 'Limited Agent requests', 'Limited Tab completions'],
        buttonText: 'Download',
        buttonVariant: 'secondary',
    };
    const proPlan = {
        title: 'Pro',
        priceAmount: '$20',
        pricePeriod: '/mo.',
        includesText: 'Everything in Hobby, plus:',
        features: [
            'Extended limits on Agent',
            'Unlimited Tab completions',
            'Background Agents',
            'Maximum context windows',
        ],
        buttonText: 'Get Pro',
        buttonVariant: 'primary',
    };

    return (
        <>
            <p className="fixed top-4 left-1/2 -translate-x-1/2 text-sm text-text-secondary bg-card px-4 py-2 rounded-lg shadow-sm z-50">
                <strong className="text-text-primary">React App</strong> — running with Vite + Tailwind Tokens
            </p>

            <button
                type="button"
                className="fixed top-4 right-4 z-50 text-sm rounded-full px-4 py-2 bg-btn-secondary text-text-primary hover:bg-btn-secondary-hover shadow-sm transition-colors duration-200"
                onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                aria-label="Toggle theme"
            >
                Theme: <span className="font-medium">{themeLabel}</span>
            </button>

            <div className="flex gap-6 justify-center items-start">
                <PricingCard {...hobbyPlan} />
                <PricingCard {...proPlan} />
            </div>
        </>
    );
}

export default Pricing;
