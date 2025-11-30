export interface ModelResult {
  algorithmName: string;
  prediction: 'Real' | 'Fake';
  confidence: number;
  accuracy: number; // Simulated historical accuracy/reliability
  processingTime: number; // in milliseconds
  details: string;
}

export interface AnalysisResult {
  results: ModelResult[];
  summary: {
    bestAlgorithm: string;
    explanation: string;
  };
}

export enum AlgorithmType {
  CNN = 'CNN (ResNet-50)',
  EFFICIENT_NET = 'EfficientNet-B3',
  VIT = 'Vision Transformer (ViT)',
}