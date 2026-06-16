import { Scenario, ScenarioType, MarketingVideo, ComparisonLink } from './types';

export const SCENARIOS: Scenario[] = [
  {
    id: 'al_malqa_ltr',
    type: ScenarioType.LONG_TERM,
    name: 'Al Malqa Project LTR Portfolio',
    color: '#4A2C5A', // Royal Purple
    description: 'Feasibility study for the Al Malqa Project featuring 64 premium 2-Bedroom (2BR) units. Structured fully under a steady Long-Term Rental (LTR) model to capture reliable yearly yields, zero occupancy friction, and high cash flow visibility.',
    
    financials: {
        worst: {
            revenue: 5383253.33, 
            mabaatShare: 5383253.33 * 0.20, // 20% Contract Fee
            netIncome: 5383253.33 * 0.80, 
            roi: 12.0
        },
        base: {
            revenue: 5788444.44,
            mabaatShare: 5788444.44 * 0.20, 
            netIncome: 5788444.44 * 0.80, 
            roi: 12.9
        },
        best: {
            revenue: 6193635.56, 
            mabaatShare: 6193635.56 * 0.20, 
            netIncome: 6193635.56 * 0.80, 
            roi: 13.8
        }
    },

    propertyValue: 45000000, 
    
    unitCount: 64,
    unitLabel: 'Units',
    occupancyDurationLabel: 'Annual LTR Projections',
    
    unitMix: [
        { 
            name: '2 Bedroom (Long-Term Rental) - 64 Units', 
            count: 64, 
            avgPrice: 7537.04,
            priceRange: { min: 7009.44, avg: 7537.04, max: 8064.63 }, 
        }
    ],
  }
];

export const MARKETING_VIDEOS: MarketingVideo[] = [
    {
        id: 'v1',
        title: 'Community Overview',
        thumbnailUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80',
        videoUrl: '#',
    },
    {
        id: 'v2',
        title: 'Apartment Interior',
        thumbnailUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
        videoUrl: '#',
    }
];

export const COMPARISON_LINKS: Record<string, ComparisonLink[]> = {
  al_malqa_ltr: [
    {
        platform: 'Bayut',
        type: '2 Bedroom Furnished',
        title: 'Premium 2BR Apartment in Al Arid',
        location: 'Al Arid',
        area: '130 sqm',
        price: 11000,
        period: '/mo',
        url: 'https://www.bayut.sa/ar/property/details-87842870.html'
    },
    {
        platform: 'Airbnb',
        type: '2 Bedroom Holiday Home',
        title: 'Luxury 2BR with Balcony',
        location: 'Hittin, Riyadh',
        area: '120 sqm',
        price: 15500,
        period: '/mo',
        url: '#'
    }
  ]
};

export const MABAAT_SHARE_PERCENTAGE = 0.20; // 20% Contract Fee for Al Malqa
export const BRANCHES: any[] = [];
