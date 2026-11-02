export type ModelType = 'logistic' | 'exponential';

export interface PopulationModelData {
  initialPopulation: number;
  growthRate: number;
  carryingCapacity: number;
  iterations: number;
  modelType: ModelType;
}

export class PopulationModel {
  public readonly initialPopulation: number;
  public readonly growthRate: number;
  public readonly carryingCapacity: number;
  public readonly iterations: number;
  public readonly modelType: ModelType;

  /** @internal Вызывать только из PopulationModelBuilder. */
  private constructor(data: PopulationModelData) {
    this.initialPopulation = data.initialPopulation;
    this.growthRate = data.growthRate;
    this.carryingCapacity = data.carryingCapacity;
    this.iterations = data.iterations;
    this.modelType = data.modelType;
  }

  /** @internal Фабрика для строителя. */
  public static create(data: PopulationModelData): PopulationModel {
    return new PopulationModel(data);
  }
}