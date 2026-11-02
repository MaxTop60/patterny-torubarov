import { PopulationModelBuilder } from './PopulationModelBuilder';
import { PopulationModel } from './PopulationModel';

export enum SimulationPreset {
  STABLE_ENV = 'STABLE_ENV',
  OVERCROWDED = 'OVERCROWDED',
  FAST_GROWTH = 'FAST_GROWTH',
}

export class SimulationDirector {
  private readonly builder: PopulationModelBuilder;

  constructor(builder: PopulationModelBuilder) {
    this.builder = builder;
  }

  /** Собирает модель по выбранному шаблону. */
  public construct(preset: SimulationPreset): PopulationModel {
    this.builder.reset();
    switch (preset) {
      case SimulationPreset.STABLE_ENV:
        this.stableEnv();
        break;
      case SimulationPreset.OVERCROWDED:
        this.overcrowded();
        break;
      case SimulationPreset.FAST_GROWTH:
        this.fastGrowth();
        break;
    }
    return this.builder.build();
  }

  private stableEnv(): void {
    this.builder
      .withInitialPopulation(50)
      .withGrowthRate(0.3)
      .withCarryingCapacity(500)
      .withIterations(100)
      .withModelType('logistic');
  }

  private overcrowded(): void {
    this.builder
      .withInitialPopulation(480)
      .withGrowthRate(0.4)
      .withCarryingCapacity(500)
      .withIterations(100)
      .withModelType('logistic');
  }

  private fastGrowth(): void {
    this.builder
      .withInitialPopulation(10)
      .withGrowthRate(1.2)
      .withCarryingCapacity(1000)
      .withIterations(60)
      .withModelType('exponential');
  }
}