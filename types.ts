
export interface ProblemAnalysis {
  category: string;
  affectedPopulation: string;
  geographicScope: string;
  rootCauses: string[];
  constraints: string[];
}

export interface Solution {
  id: string;
  name: string;
  effectiveness: string;
  cost: string;
  evidenceQuality: 'High' | 'Medium' | 'Low';
  geographicSuccess: string;
  timeframe: string;
  summary: string;
  innovationReasoning: string;
  precursorInterventions: string[];
}

export interface ComparisonData {
  name: string;
  impact: number;
  cost: number;
  feasibility: number;
}

export interface ActionPlan {
  title: string;
  phases: {
    title: string;
    duration: string;
    tasks: string[];
  }[];
  resources: {
    item: string;
    estimatedCost: string;
  }[];
  partners: string[];
}

export enum GlobalDomain {
  HUNGER = 'Hunger & Nutrition',
  HEALTH = 'Health & Disease',
  EDUCATION = 'Education',
  CLIMATE = 'Climate & Environment',
  POVERTY = 'Poverty & Economic Opportunity',
  WASH = 'Water & Sanitation'
}
