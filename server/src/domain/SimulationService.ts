import { AppConfig } from '../config/AppConfig';
import { PopulationModel } from './PopulationModel';

export interface SimulationStep {
  step: number;
  population: number;
}

export interface SimulationResult {
  modelType: string;
  steps: SimulationStep[];
  finalPopulation: number;
}

export class SimulationService {
  public simulate(model: PopulationModel): SimulationResult {
    const config = AppConfig.getInstance();
    const stepSize = config.getDefaultStep();
    const steps: SimulationStep[] = [];
    let population = model.initialPopulation;

    for (let i = 0; i <= model.iterations; i++) {
      steps.push({ step: i * stepSize, population: Math.round(population * 100) / 100 });

      if (model.modelType === 'logistic') {
        population =
          population +
          model.growthRate * population * (1 - population / model.carryingCapacity);
      } else {
        population = population * (1 + model.growthRate);
      }

      if (population < 0) {
        population = 0;
      }
    }

    return {
      modelType: model.modelType,
      steps,
      finalPopulation: steps[steps.length - 1]?.population ?? 0,
    };
  }
}