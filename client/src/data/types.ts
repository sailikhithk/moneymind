export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type Market = 'both' | 'us' | 'india';
export type VisualizationType = 'candlestick' | 'line-chart' | 'bar-chart' | 'pie-chart' | 'flow-diagram' | 'comparison' | 'calculator' | 'mindmap' | 'payoff' | 'tree' | 'timeline' | 'infographic';
export type RelationType = 'prerequisite' | 'related' | 'comparison' | 'child' | 'opposite';

export interface Concept {
  id: string;
  title: string;
  module: string;
  section: string;
  oneLiner: string;
  content: string;
  keyTakeaways: string[];
  market: Market;
  difficulty: Difficulty;
  icon: string;
  visualType: VisualizationType;
  relatedConcepts: string[];
  tags: string[];
}

export interface Module {
  id: string;
  title: string;
  icon: string;
  color: string;
  description: string;
  sections: Section[];
}

export interface Section {
  id: string;
  title: string;
  concepts: string[];
}

export interface ConceptRelation {
  source: string;
  target: string;
  type: RelationType;
  label?: string;
}
