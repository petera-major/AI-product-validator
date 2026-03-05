export interface ValidationScores {
  viability: number;
  demand: number;
  competition: number;
  differentiation: number;
  monetization_fit: number;
  execution_difficulty: number;
  risk: number;
  confidence: string; // backend sends this
}
  
  export interface MarketDemand {
    signals: string[];
    positioning: string[];         
  }
  
  export interface Competitor {
    name: string;
    why_similar: string;
    differentiation_tip: string;
  }
  
  export interface Monetization {
    models: string[];
    suggested_pricing: string[];    
  }
  
  export interface MvpRoadmap {
    "2_weeks": string[];
    "30_days": string[];
    "90_days": string[];
  }
  
  export interface ValidationResult {
    summary: string;
    scores: ValidationScores;
    market_demand: MarketDemand;
    competitors: Competitor[];
    risks: string[];
    monetization: Monetization;
    mvp_roadmap: MvpRoadmap;
    next_actions: string[];
  }