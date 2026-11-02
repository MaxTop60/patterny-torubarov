import 'dotenv/config';

export class AppConfig {
  private static instance: AppConfig | null = null;

  private readonly port: number;
  private readonly databaseUrl: string;
  private readonly defaultStep: number;
  private readonly maxIterations: number;

  /** Закрытый конструктор: создать объект извне класса нельзя. */
  private constructor() {
    this.port = Number(process.env.PORT ?? 3000);
    this.databaseUrl = process.env.DATABASE_URL ?? '';
    this.defaultStep = Number(process.env.DEFAULT_STEP ?? 1);
    this.maxIterations = Number(process.env.MAX_ITERATIONS ?? 1000);

    if (!this.databaseUrl) {
      throw new Error('DATABASE_URL не задан в .env');
    }
  }

  /** Единственная точка доступа к экземпляру. */
  public static getInstance(): AppConfig {
    if (AppConfig.instance === null) {
      AppConfig.instance = new AppConfig();
    }
    return AppConfig.instance;
  }

  public getPort(): number {
    return this.port;
  }

  public getDatabaseUrl(): string {
    return this.databaseUrl;
  }

  public getDefaultStep(): number {
    return this.defaultStep;
  }

  public getMaxIterations(): number {
    return this.maxIterations;
  }
}