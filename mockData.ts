
import { Project, Emirate } from '../types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Binghatti Skyrise',
    developer: 'Binghatti',
    emirate: Emirate.DUBAI,
    area: 'Business Bay',
    lat: 25.1887,
    lng: 55.2758,
    startingPrice: 1200000,
    pricePerSqFt: 2100,
    totalUnits: 450,
    availableUnits: 120,
    handoverDate: 'Q4 2026',
    imageUrl: 'https://picsum.photos/seed/binghatti/800/600',
    units: [
      { type: 'Studio', count: 100, view: 'Burj Khalifa View' },
      { type: '1 Bedroom', count: 200, view: 'Canal View' },
      { type: '2 Bedroom', count: 150, view: 'City View' }
    ],
    investmentMetrics: {
      roi: 12.5,
      rentalYield: 7.2,
      demandLevel: 'High',
      investmentType: 'Both',
      targetAudience: ['Professionals', 'Digital Nomads']
    }
  },
  {
    id: '2',
    name: 'Yas Golf Collection',
    developer: 'Aldar Properties',
    emirate: Emirate.ABU_DHABI,
    area: 'Yas Island',
    lat: 24.4942,
    lng: 54.6074,
    startingPrice: 850000,
    pricePerSqFt: 1400,
    totalUnits: 519,
    availableUnits: 45,
    handoverDate: 'Q2 2025',
    imageUrl: 'https://picsum.photos/seed/aldar/800/600',
    units: [
      { type: 'Studio', count: 150, view: 'Golf Course' },
      { type: '1 Bedroom', count: 250, view: 'Sea View' },
      { type: '2 Bedroom + Maid', count: 119, view: 'Ferrari World View' }
    ],
    investmentMetrics: {
      roi: 8.5,
      rentalYield: 6.8,
      demandLevel: 'Medium',
      investmentType: 'Short-term',
      targetAudience: ['Families', 'Tourists']
    }
  },
  {
    id: '3',
    name: 'Nikki Beach Residences',
    developer: 'Aldar',
    emirate: Emirate.RAK,
    area: 'Al Marjan Island',
    lat: 25.6711,
    lng: 55.7482,
    startingPrice: 2300000,
    pricePerSqFt: 2800,
    totalUnits: 800,
    availableUnits: 300,
    handoverDate: 'Q1 2028',
    imageUrl: 'https://picsum.photos/seed/rak/800/600',
    units: [
      { type: '1 Bedroom', count: 300, view: 'Full Sea View' },
      { type: '2 Bedroom', count: 300, view: 'Sea View' },
      { type: '3 Bedroom', count: 200, view: 'Sunset View' }
    ],
    investmentMetrics: {
      roi: 15.0,
      rentalYield: 8.5,
      demandLevel: 'High',
      investmentType: 'Short-term',
      targetAudience: ['High Net Worth Individuals', 'Holiday Home Seekers']
    }
  },
  {
    id: '4',
    name: 'Sobha Hartland II',
    developer: 'Sobha Realty',
    emirate: Emirate.DUBAI,
    area: 'Meydan',
    lat: 25.1764,
    lng: 55.3218,
    startingPrice: 1500000,
    pricePerSqFt: 1850,
    totalUnits: 1200,
    availableUnits: 450,
    handoverDate: 'Q3 2027',
    imageUrl: 'https://picsum.photos/seed/sobha/800/600',
    units: [
      { type: '1 Bedroom', count: 400, view: 'Lagoon View' },
      { type: '2 Bedroom', count: 500, view: 'Skyline View' },
      { type: '3 Bedroom', count: 300, view: 'Garden View' }
    ],
    investmentMetrics: {
      roi: 10.2,
      rentalYield: 6.5,
      demandLevel: 'Medium',
      investmentType: 'Long-term',
      targetAudience: ['Investors', 'Families']
    }
  }
];
