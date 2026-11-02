import { AppConfig } from '../config/AppConfig';
import { PopulationModel, ModelType } from './PopulationModel';
import { ValidationException } from './errors';

export class PopulationModelBuilder {
  private initialPopulation?: number;
  private growthRate?: number;
  private carryingCapacity?: number;
  private iterations?: number;
  private modelType: ModelType = 'logistic';

  public withInitialPopulation(value: number): this {
    this.initialPopulation = value;
    return this;
  }
  
  public withGrowthRate(value: number): this {
    this.growthRate = value;
    return this;
  }

  public withCarryingCapacity(value: number): this {
    this.carryingCapacity = value;
    return this;
  }

  public withIterations(value: number): this {
    this.iterations = value;
    return this;
  }

  public withModelType(value: ModelType): this {
    this.modelType = value;
    return this;
  }

  /** Сбрасывает состояние строителя (для повторного использования директором). */
  public reset(): this {
    this.initialPopulation = undefined;
    this.growthRate = undefined;
    this.carryingCapacity = undefined;
    this.iterations = undefined;
    this.modelType = 'logistic';
    return this;
  }

  /** Проверяет данные и создаёт модель. */
  public build(): PopulationModel {
    const errors: string[] = [];
    const config = AppConfig.getInstance();

    if (this.initialPopulation === undefined || this.initialPopulation < 0) {
      errors.push('Начальная численность должна быть неотрицательной');
    }
    if (this.growthRate === undefined) {
      errors.push('Не задана скорость роста');
    }
    if (this.carryingCapacity === undefined || this.carryingCapacity <= 0) {
      errors.push('Ёмкость среды должна быть положительной');
    }
    if (
      this.modelType === 'logistic' &&
      this.initialPopulation !== undefined &&
      this.carryingCapacity !== undefined &&
      this.initialPopulation > this.carryingCapacity
    ) {
      errors.push('Начальная численность не может превышать ёмкость среды (логистическая модель)');
    }

    const iterations = this.iterations ?? 50;
    if (iterations <= 0) {
      errors.push('Число итераций должно быть положительным');
    }
    if (iterations > config.getMaxIterations()) {
      errors.push(`Число итераций не может превышать ${config.getMaxIterations()}`);
    }

    if (errors.length > 0) {
      throw new ValidationException(errors);
    }

    return PopulationModel.create({
      initialPopulation: this.initialPopulation!,
      growthRate: this.growthRate!,
      carryingCapacity: this.carryingCapacity!,
      iterations,
      modelType: this.modelType,
    });
  }
}