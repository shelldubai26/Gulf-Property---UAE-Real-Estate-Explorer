
export enum Emirate {
  DUBAI = 'Dubai',
  ABU_DHABI = 'Abu Dhabi',
  RAK = 'Ras Al Khaimah'
}

export interface UnitType {
  type: string;
  count: number;
  view: string;
}

export interface Project {
  id: string;
  name: string;
  developer: string;
  emirate: Emirate;
  area: string;
  lat: number;
  lng: number;
  startingPrice: number; // In AED
  pricePerSqFt: number;
  units: UnitType[];
  totalUnits: number;
  handoverDate: string;
  availableUnits: number;
  imageUrl: string;
  description?: string;
  investmentMetrics: {
    roi: number; // percentage
    rentalYield: number; // percentage
    demandLevel: 'High' | 'Medium' | 'Low';
    investmentType: 'Long-term' | 'Short-term' | 'Both';
    targetAudience: string[];
  };
}

export interface MarketData {
  avgPrice: number;
  growthRate: number;
  supplyForecast: number;
}
